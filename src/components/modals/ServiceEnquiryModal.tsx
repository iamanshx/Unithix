import React, { useState, useEffect, useRef } from 'react';
import { X, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../../firebase';
import { SERVICES_DATA } from '../../data/servicesData';

export type EnquiryIntent = 'discuss' | 'proposal';

interface ServiceEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  intent?: EnquiryIntent;
}

const BUDGET_OPTIONS = [
  '',
  'Under ₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  '₹1,00,000–₹5,00,000',
  '₹5,00,000+',
  'Need guidance',
];

export const ServiceEnquiryModal: React.FC<ServiceEnquiryModalProps> = ({
  isOpen,
  onClose,
  initialService = 'Integrated Campaigns',
  intent = 'discuss',
}) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    serviceOfInterest: initialService,
    location: '',
    budget: '',
    projectDetails: '',
  });

  const [honeypot, setHoneypot] = useState('');
  const lastSubmitTimeRef = useRef<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedRecordId, setSubmittedRecordId] = useState<string | null>(null);
  const [emailDispatched, setEmailDispatched] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && initialService) {
      // Match against service titles or campaignTypes
      const matched = SERVICES_DATA.find(
        (s) =>
          s.title.toLowerCase() === initialService.toLowerCase() ||
          s.campaignType.toLowerCase() === initialService.toLowerCase()
      );
      setFormData((prev) => ({
        ...prev,
        serviceOfInterest: matched ? matched.title : initialService,
      }));
    }
  }, [isOpen, initialService]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    if (isSubmitted) {
      setIsSubmitted(false);
      setSubmittedRecordId(null);
      setEmailDispatched(false);
      setFormData({
        name: '',
        company: '',
        email: '',
        serviceOfInterest: initialService,
        location: '',
        budget: '',
        projectDetails: '',
      });
    }
    setErrorMsg(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg(null);

    if (honeypot.trim()) {
      setErrorMsg('Unable to process submission. Please refresh and try again.');
      return;
    }

    const now = Date.now();
    if (now - lastSubmitTimeRef.current < 15000) {
      setErrorMsg('An enquiry was recently submitted. Please wait a few moments before submitting again.');
      return;
    }

    const trimmedName = formData.name.trim().slice(0, 100);
    const trimmedCompany = formData.company.trim().slice(0, 100);
    const trimmedEmail = formData.email.trim().slice(0, 120);
    const trimmedService = formData.serviceOfInterest.trim().slice(0, 100);
    const trimmedLocation = formData.location.trim().slice(0, 200);
    const trimmedBudget = formData.budget.trim().slice(0, 100);
    const trimmedDetails = formData.projectDetails.trim().slice(0, 4000);

    if (!trimmedName) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!trimmedCompany) {
      setErrorMsg('Please enter your company or organisation.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid work email address.');
      return;
    }
    if (!trimmedService) {
      setErrorMsg('Please select a service of interest.');
      return;
    }
    if (!trimmedLocation) {
      setErrorMsg('Please enter the target campaign location (city, region, or campuses).');
      return;
    }
    if (!trimmedDetails) {
      setErrorMsg('Please share brief project details or campaign requirements.');
      return;
    }

    setIsSubmitting(true);

    const requestTypeLabel =
      intent === 'proposal' ? 'Proposal Request' : 'Campaign Discussion';

    const structuredBrief = [
      `Enquiry Type: ${requestTypeLabel}`,
      `Service of Interest: ${trimmedService}`,
      `Campaign Location: ${trimmedLocation}`,
      `Estimated Budget: ${trimmedBudget || 'Not specified (Optional)'}`,
      `Project Details: ${trimmedDetails}`,
    ]
      .join('\n')
      .slice(0, 4800);

    // Payload strictly validated against firestore.rules isValidInquiry
    const submissionPayload: Record<string, string> = {
      name: trimmedName,
      company: trimmedCompany,
      email: trimmedEmail,
      campaignType: trimmedService,
      targetCity: trimmedLocation,
      targetRegion: trimmedLocation,
      objectives: `${requestTypeLabel} — ${trimmedService}`.slice(0, 950),
      requirements: structuredBrief,
      brief: structuredBrief,
      submittedAt: new Date().toISOString(),
      status: 'new',
    };

    if (trimmedBudget) {
      submissionPayload.budget = trimmedBudget;
    }

    let docId = '';

    try {
      const inquiriesCollection = collection(db, 'campaign_inquiries');
      const docRef = await addDoc(inquiriesCollection, submissionPayload);
      docId = docRef.id;
      lastSubmitTimeRef.current = now;
    } catch (firestoreError) {
      console.error('Failed to record enquiry in Firestore:', firestoreError);
      setErrorMsg(
        'Could not save your enquiry to the database. Please verify your internet connection or contact us directly at iamanshx9@gmail.com.'
      );
      setIsSubmitting(false);
      try {
        handleFirestoreError(
          firestoreError,
          OperationType.CREATE,
          'campaign_inquiries'
        );
      } catch (err) {
        console.error('Handled Firebase error:', err);
      }
      return;
    }

    let smtpSent = false;
    try {
      const res = await fetch('/api/notify-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...submissionPayload,
          inquiryId: docId,
          botField: honeypot,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        smtpSent = Boolean(data.emailSent);
      }
    } catch (notifyErr) {
      console.warn('Notification endpoint warning:', notifyErr);
    }

    setSubmittedRecordId(docId);
    setEmailDispatched(smtpSent);
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111111]/60 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-enquiry-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-[#FFFFFF] border border-[#111111] p-6 sm:p-10 my-auto max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 p-2 text-[#111111]/50 hover:text-[#111111] transition-colors cursor-pointer"
          aria-label="Close enquiry form"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted && submittedRecordId ? (
          <div className="py-8 space-y-6">
            <div className="w-10 h-10 bg-[#F5F5F5] border border-[#111111]/15 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-[#168BFF]" />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono text-[#168BFF]">
                DATABASE RECORD SAVED · REF #{submittedRecordId.slice(0, 8).toUpperCase()}
              </div>
              <h3
                id="service-enquiry-modal-title"
                className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight"
              >
                Enquiry Recorded in UNITHIX Database.
              </h3>
              <p className="text-sm text-[#111111]/70 leading-relaxed max-w-lg">
                Your {intent === 'proposal' ? 'proposal request' : 'campaign enquiry'} for{' '}
                <span className="font-semibold text-[#111111]">
                  {formData.serviceOfInterest}
                </span>{' '}
                ({formData.location}) has been saved to our campaign database for{' '}
                <span className="font-mono text-[#111111]">{formData.email}</span>.
              </p>
            </div>

            {!emailDispatched && (
              <div className="p-4 bg-[#F5F5F5] border-l-2 border-[#168BFF] text-xs text-[#111111]/75 space-y-1">
                <div className="font-medium text-[#111111]">
                  Note on Automated Email Dispatch
                </div>
                <p>
                  Your submission is stored in the UNITHIX Firestore database. Automated SMTP email forwarding is pending server credential configuration; for immediate priority assistance, you can also email{' '}
                  <a
                    href="mailto:iamanshx9@gmail.com"
                    className="font-mono text-[#111111] underline hover:text-[#168BFF]"
                  >
                    iamanshx9@gmail.com
                  </a>
                  .
                </p>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={handleClose}
                className="px-6 py-3 bg-[#111111] hover:bg-[#168BFF] text-[#FFFFFF] text-xs font-medium transition-colors cursor-pointer"
              >
                Return to Page
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header */}
            <div className="space-y-2 pr-8">
              <div className="text-xs font-mono text-[#168BFF] uppercase tracking-wider">
                {intent === 'proposal'
                  ? 'Request a Campaign Proposal'
                  : 'Discuss a Campaign'}
              </div>
              <h3
                id="service-enquiry-modal-title"
                className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight"
              >
                {intent === 'proposal'
                  ? 'Tell us about your proposal requirements.'
                  : 'Start a campaign conversation.'}
              </h3>
              <p className="text-sm text-[#111111]/65 font-normal leading-relaxed">
                Share your campaign parameters below. Enquiries are recorded directly in the UNITHIX campaign database for our planning team.
              </p>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-4 text-xs bg-[#F5F5F5] border-l-2 border-[#111111] text-[#111111] flex items-center gap-2.5"
              >
                <AlertCircle className="w-4 h-4 text-[#168BFF] shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  name="bot_protection_modal"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* Row 1: Name & Company/Organisation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="modal-enquiry-name"
                    className="block text-xs font-medium text-[#111111]"
                  >
                    Name <span className="text-[#168BFF]">*</span>
                  </label>
                  <input
                    id="modal-enquiry-name"
                    type="text"
                    required
                    disabled={isSubmitting}
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#168BFF] transition-colors placeholder:text-[#111111]/35"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="modal-enquiry-company"
                    className="block text-xs font-medium text-[#111111]"
                  >
                    Company / Organisation <span className="text-[#168BFF]">*</span>
                  </label>
                  <input
                    id="modal-enquiry-company"
                    type="text"
                    required
                    disabled={isSubmitting}
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    placeholder="Brand, company, or agency name"
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#168BFF] transition-colors placeholder:text-[#111111]/35"
                  />
                </div>
              </div>

              {/* Row 2: Work Email & Service of Interest */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="modal-enquiry-email"
                    className="block text-xs font-medium text-[#111111]"
                  >
                    Work email <span className="text-[#168BFF]">*</span>
                  </label>
                  <input
                    id="modal-enquiry-email"
                    type="email"
                    required
                    disabled={isSubmitting}
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#168BFF] transition-colors placeholder:text-[#111111]/35"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="modal-enquiry-service"
                    className="block text-xs font-medium text-[#111111]"
                  >
                    Service of interest <span className="text-[#168BFF]">*</span>
                  </label>
                  <select
                    id="modal-enquiry-service"
                    required
                    disabled={isSubmitting}
                    value={formData.serviceOfInterest}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        serviceOfInterest: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#168BFF] transition-colors cursor-pointer"
                  >
                    {SERVICES_DATA.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 3: Campaign Location & Estimated Budget (optional) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="modal-enquiry-location"
                    className="block text-xs font-medium text-[#111111]"
                  >
                    Campaign location <span className="text-[#168BFF]">*</span>
                  </label>
                  <input
                    id="modal-enquiry-location"
                    type="text"
                    required
                    disabled={isSubmitting}
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    placeholder="e.g. Pan-India, Delhi NCR, Mumbai, Bengaluru"
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#168BFF] transition-colors placeholder:text-[#111111]/35"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="modal-enquiry-budget"
                    className="block text-xs font-medium text-[#111111]"
                  >
                    Estimated budget{' '}
                    <span className="text-[#111111]/45 font-normal">(optional)</span>
                  </label>
                  <select
                    id="modal-enquiry-budget"
                    disabled={isSubmitting}
                    value={formData.budget}
                    onChange={(e) =>
                      setFormData({ ...formData, budget: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#168BFF] transition-colors cursor-pointer"
                  >
                    <option value="">Select budget range (optional)</option>
                    {BUDGET_OPTIONS.filter(Boolean).map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 4: Project Details */}
              <div className="space-y-1.5">
                <label
                  htmlFor="modal-enquiry-details"
                  className="block text-xs font-medium text-[#111111]"
                >
                  Project details <span className="text-[#168BFF]">*</span>
                </label>
                <textarea
                  id="modal-enquiry-details"
                  rows={4}
                  required
                  disabled={isSubmitting}
                  value={formData.projectDetails}
                  onChange={(e) =>
                    setFormData({ ...formData, projectDetails: e.target.value })
                  }
                  placeholder="Share your campaign goals, target audience, expected timeline, or specific deliverables you would like us to include..."
                  className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#168BFF] transition-colors placeholder:text-[#111111]/35 resize-none"
                />
              </div>

              {/* Submit Action Row */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-7 py-3.5 bg-[#111111] hover:bg-[#168BFF] text-[#FFFFFF] font-medium text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span>Recording Enquiry...</span>
                  ) : (
                    <>
                      <span>
                        {intent === 'proposal'
                          ? 'Submit Proposal Request'
                          : 'Submit Campaign Enquiry'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  className="text-xs text-[#111111]/60 hover:text-[#111111] transition-colors cursor-pointer py-2"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
