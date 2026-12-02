import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../../firebase';
import {
  CampaignBriefData,
  CampaignType,
  BudgetRange,
  CampaignObjectiveOption,
} from '../../types';

interface BookingSectionProps {
  onOpenScheduleCall?: () => void;
  onScrollNext?: () => void;
  selectedCampaignType?: CampaignType | string;
  selectedObjective?: CampaignObjectiveOption | string;
}

const SERVICE_CATEGORIES: CampaignType[] = [
  'Campus & Youth Marketing',
  'Social & Meme Marketing',
  'Influencer & Creator Marketing',
  'Outdoor & Transit Advertising',
  'Experiential & Event Marketing',
  'Retail & Product Marketing',
  'Digital & Performance Marketing',
  'Integrated Campaign',
];

const BUDGET_OPTIONS: BudgetRange[] = [
  'Need guidance',
  'Under ₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  '₹1,00,000–₹5,00,000',
  '₹5,00,000+',
];

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedCampaignType,
  selectedObjective,
}) => {
  const [formData, setFormData] = useState<CampaignBriefData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    campaignType: 'Integrated Campaign',
    selectedServices: ['Integrated Campaign'],
    campaignObjective: 'Build Brand Awareness',
    targetCity: '',
    budget: 'Need guidance',
    timeline: '',
    requirements: '',
  });

  useEffect(() => {
    if (selectedCampaignType) {
      const normalized = String(selectedCampaignType);
      setFormData((prev) => ({
        ...prev,
        campaignType: normalized,
        selectedServices: [normalized],
      }));
    }
  }, [selectedCampaignType]);

  useEffect(() => {
    if (selectedObjective) {
      setFormData((prev) => ({
        ...prev,
        campaignObjective: selectedObjective,
      }));
    }
  }, [selectedObjective]);

  const [honeypot, setHoneypot] = useState('');
  const lastSubmitTimeRef = useRef<number>(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedRecordId, setSubmittedRecordId] = useState<string | null>(null);
  const [emailDispatched, setEmailDispatched] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const toggleServiceCategory = (category: string) => {
    setFormData((prev) => {
      const current = prev.selectedServices || [];
      const exists = current.includes(category);
      const updated = exists
        ? current.filter((item) => item !== category)
        : [...current, category];
      const primaryType =
        updated.length === 1
          ? updated[0]
          : updated.length > 1
          ? 'Integrated Campaign'
          : '';
      return {
        ...prev,
        selectedServices: updated,
        campaignType: primaryType,
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Reject automated honeypot triggers without faking a success message
    if (honeypot.trim()) {
      setErrorMsg('Unable to process submission. Please refresh and try again.');
      return;
    }

    const now = Date.now();
    if (now - lastSubmitTimeRef.current < 15000) {
      setErrorMsg('An enquiry was recently submitted. Please wait a few moments.');
      return;
    }

    const trimmedName = formData.name.trim().slice(0, 100);
    const trimmedCompany = formData.company.trim().slice(0, 100);
    const trimmedEmail = formData.email.trim().slice(0, 120);
    const trimmedLocation = formData.targetCity.trim().slice(0, 200);
    const trimmedRequirements = formData.requirements.trim().slice(0, 4000);
    const selectedCategories = formData.selectedServices || [];
    const selectedObj = (formData.campaignObjective || '').trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid work email.');
      return;
    }
    if (!trimmedCompany) {
      setErrorMsg('Please enter your company or organisation.');
      return;
    }
    if (selectedCategories.length === 0) {
      setErrorMsg('Please select at least one service of interest.');
      return;
    }
    if (!trimmedLocation) {
      setErrorMsg('Please enter the campaign location.');
      return;
    }
    if (!trimmedRequirements) {
      setErrorMsg('Please share project details for your campaign.');
      return;
    }

    setIsSubmitting(true);

    const joinedServices = selectedCategories.join(', ');
    const safeCampaignType =
      joinedServices.length <= 100
        ? joinedServices
        : `Integrated Campaign (${selectedCategories.length} Categories)`;

    const combinedRequirements = [
      `Services Required: ${joinedServices}`,
      `Campaign Location: ${trimmedLocation}`,
      selectedObj ? `Selected Objective: ${selectedObj}` : '',
      `Project Details: ${trimmedRequirements}`,
    ]
      .filter(Boolean)
      .join('\n')
      .slice(0, 4800);

    // Construct payload matching firestore.rules isValidInquiry and server.ts /api/notify-inquiry
    const submissionPayload = {
      name: trimmedName,
      company: trimmedCompany,
      email: trimmedEmail,
      campaignType: safeCampaignType,
      targetCity: trimmedLocation,
      targetRegion: trimmedLocation,
      budget: String(formData.budget || 'Not specified').slice(0, 100),
      objectives: (selectedObj || 'General Campaign Enquiry').slice(0, 950),
      requirements: combinedRequirements,
      brief: combinedRequirements,
      submittedAt: new Date().toISOString(),
      status: 'new' as const,
    };

    let docId = '';

    try {
      const inquiriesCollection = collection(db, 'campaign_inquiries');
      const docRef = await addDoc(inquiriesCollection, submissionPayload);
      docId = docRef.id;
      lastSubmitTimeRef.current = now;
    } catch (firestoreError) {
      console.error('Failed to write inquiry to Firestore:', firestoreError);
      setErrorMsg(
        'Unable to save enquiry to the database right now. Please check your connection and try again.'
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
    <section
      id="inquiry"
      className="py-28 lg:py-36 px-6 lg:px-12 max-w-7xl mx-auto bg-[#FFFFFF]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
        {/* Left Column: Minimal Editorial Prompt & Direct Contact (5 Columns) */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <div className="text-xs font-mono tabular-nums text-[#168BFF]">
              06 — Contact
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] leading-[1.08]">
              Have a campaign in mind<span className="text-[#168BFF]">?</span>
            </h2>
            <p className="text-base sm:text-lg text-[#111111]/65 font-normal leading-relaxed">
              Tell us what you want to achieve. Let’s explore the right approach for your brand.
            </p>
          </div>

          <div className="pt-8 border-t border-[#111111]/10 space-y-2 text-xs text-[#111111]/60">
            <div className="font-mono text-[#111111]">Direct Contact</div>
            <div className="flex flex-col space-y-1.5 pt-1 font-mono">
              <a
                href="mailto:iamanshx9@gmail.com"
                className="hover:text-[#168BFF] transition-colors"
              >
                iamanshx9@gmail.com
              </a>
              <a
                href="mailto:hello@unithix.com"
                className="text-[#ffffff] hover:text-[#168BFF] transition-colors"
              >
                hello@unithix.com
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Enquiry Form (7 Columns) */}
        <div className="lg:col-span-7">
          {isSubmitted && submittedRecordId ? (
            <div className="py-12 px-8 border border-[#111111]/15 bg-[#F5F5F5]/40 space-y-5">
              <CheckCircle2 className="w-6 h-6 text-[#168BFF]" />
              <div className="space-y-1">
                <div className="text-xs font-mono text-[#168BFF]">
                  DATABASE RECORD SAVED · REF #{submittedRecordId.slice(0, 8).toUpperCase()}
                </div>
                <h3 className="text-2xl font-bold text-[#111111] tracking-tight">
                  Enquiry Recorded in UNITHIX Database.
                </h3>
              </div>
              <p className="text-sm text-[#111111]/65 leading-relaxed max-w-md">
                Thank you for sharing your campaign brief with UNITHIX. Your enquiry has been saved to our campaign database for{' '}
                <span className="font-mono text-[#111111]">{formData.email}</span>.
              </p>
              {!emailDispatched && (
                <div className="p-4 bg-[#FFFFFF] border-l-2 border-[#168BFF] text-xs text-[#111111]/75 space-y-1">
                  <div className="font-medium text-[#111111]">
                    Automated Email Dispatch Note
                  </div>
                  <p>
                    Your enquiry is stored in the UNITHIX Firestore database. Automated SMTP email notifications require server credential configuration; for urgent follow-up, you can also email{' '}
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
              <div className="pt-2">
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setSubmittedRecordId(null);
                    setEmailDispatched(false);
                    setFormData({
                      name: '',
                      company: '',
                      email: '',
                      phone: '',
                      campaignType: 'Integrated Campaign',
                      selectedServices: ['Integrated Campaign'],
                      campaignObjective: 'Build Brand Awareness',
                      targetCity: '',
                      budget: 'Need guidance',
                      timeline: '',
                      requirements: '',
                    });
                  }}
                  className="px-5 py-2.5 text-xs font-medium bg-[#111111] hover:bg-[#168BFF] text-white transition-colors cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7" noValidate>
              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  name="bot_protection"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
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

              {/* 1. Name & 2. Company/Organisation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-medium text-[#111111]"
                  >
                    Name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Your full name"
                    className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#168BFF] transition-colors placeholder:text-[#111111]/35"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="enquiry-company"
                    className="block text-xs font-medium text-[#111111]"
                  >
                    Company / Organisation
                  </label>
                  <input
                    id="enquiry-company"
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    placeholder="Your brand, company, or agency"
                    className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#168BFF] transition-colors placeholder:text-[#111111]/35"
                  />
                </div>
              </div>

              {/* 3. Work email & 4. Campaign location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="enquiry-email"
                    className="block text-xs font-medium text-[#111111]"
                  >
                    Work email
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#168BFF] transition-colors placeholder:text-[#111111]/35"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="enquiry-location"
                    className="block text-xs font-medium text-[#111111]"
                  >
                    Campaign location
                  </label>
                  <input
                    id="enquiry-location"
                    type="text"
                    required
                    value={formData.targetCity}
                    onChange={(e) =>
                      setFormData({ ...formData, targetCity: e.target.value })
                    }
                    placeholder="e.g. Pan-India, Delhi NCR, Mumbai, Bengaluru"
                    className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#168BFF] transition-colors placeholder:text-[#111111]/35"
                  />
                </div>
              </div>

              {/* 5. Service of interest */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-medium text-[#111111]">
                    Service of interest
                  </label>
                  <span className="text-[11px] text-[#111111]/50">
                    Select one or more
                  </span>
                </div>
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                  role="group"
                  aria-label="Service of interest"
                >
                  {SERVICE_CATEGORIES.map((category) => {
                    const isSelected =
                      formData.selectedServices?.includes(category) || false;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => toggleServiceCategory(category)}
                        aria-pressed={isSelected}
                        className={`px-4 py-3 border text-left text-xs font-medium transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                          isSelected
                            ? 'bg-[#111111] border-[#111111] text-white'
                            : 'bg-[#FFFFFF] border-[#111111]/20 text-[#111111]/80 hover:border-[#111111]'
                        }`}
                      >
                        <span className="truncate">{category}</span>
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            isSelected ? 'bg-[#168BFF]' : 'bg-[#111111]/15'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6. Estimated budget (optional) */}
              <div className="space-y-2">
                <label
                  htmlFor="enquiry-budget"
                  className="block text-xs font-medium text-[#111111]"
                >
                  Estimated budget{' '}
                  <span className="text-[#111111]/45 font-normal">(optional)</span>
                </label>
                <select
                  id="enquiry-budget"
                  value={formData.budget}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      budget: e.target.value as BudgetRange,
                    })
                  }
                  className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#168BFF] transition-colors cursor-pointer"
                >
                  {BUDGET_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {/* 7. Project details */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="enquiry-brief"
                    className="block text-xs font-medium text-[#111111]"
                  >
                    Project details
                  </label>
                  {formData.campaignObjective && (
                    <span className="text-[11px] font-mono text-[#168BFF]">
                      Focus: {formData.campaignObjective}
                    </span>
                  )}
                </div>
                <textarea
                  id="enquiry-brief"
                  rows={4}
                  required
                  value={formData.requirements}
                  onChange={(e) =>
                    setFormData({ ...formData, requirements: e.target.value })
                  }
                  placeholder="Tell us about your campaign goals, target locations or campuses, audience, and timeline..."
                  className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#111111]/20 text-sm text-[#111111] focus:outline-none focus:border-[#168BFF] transition-colors placeholder:text-[#111111]/35 resize-none"
                />
              </div>

              {/* Primary CTA: Plan Your Campaign */}
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-4 bg-[#111111] hover:bg-[#168BFF] text-white font-medium text-sm transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span>Recording Enquiry...</span>
                  ) : (
                    <>
                      <span>Plan Your Campaign</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
