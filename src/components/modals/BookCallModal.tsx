import React, { useState, useRef } from 'react';
import { X, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../../firebase';

interface BookCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookCallModal: React.FC<BookCallModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'details' | 'success'>('details');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    date: 'Tomorrow',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const lastSubmitTimeRef = useRef<number>(0);

  if (!isOpen) return null;

  const handleClose = () => {
    if (step === 'success') {
      setFormData({
        name: '',
        email: '',
        company: '',
        date: 'Tomorrow',
        notes: '',
      });
      setStep('details');
    }
    setErrorMsg(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg(null);

    // Prevent rapid duplicate clicks
    const now = Date.now();
    if (now - lastSubmitTimeRef.current < 5000) {
      return;
    }

    // Validation
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedCompany = formData.company.trim();
    const trimmedDate = formData.date.trim();
    const trimmedNotes = formData.notes.trim();

    if (!trimmedName || trimmedName.length > 100) {
      setErrorMsg('Please enter your full name (up to 100 characters).');
      return;
    }
    if (
      !trimmedEmail ||
      trimmedEmail.length > 120 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      setErrorMsg('Please enter a valid work email address (up to 120 characters).');
      return;
    }
    if (!trimmedCompany || trimmedCompany.length > 100) {
      setErrorMsg('Please enter your company / brand name (up to 100 characters).');
      return;
    }
    if (!trimmedDate || trimmedDate.length > 100) {
      setErrorMsg('Please choose a preferred time window.');
      return;
    }
    if (trimmedNotes.length > 3000) {
      setErrorMsg('Brief context must be under 3,000 characters.');
      return;
    }

    setIsSubmitting(true);
    lastSubmitTimeRef.current = now;

    const bookingPayload = {
      name: trimmedName,
      email: trimmedEmail,
      company: trimmedCompany,
      preferredTime: trimmedDate,
      context: trimmedNotes,
      createdAt: new Date().toISOString(),
      status: 'new' as const,
    };

    let docId = '';

    // Step 1: Save booking document into Firestore 'call_bookings' collection
    try {
      const bookingsCollection = collection(db, 'call_bookings');
      const docRef = await addDoc(bookingsCollection, bookingPayload);
      docId = docRef.id;
    } catch (firestoreErr) {
      console.error('Failed to save call booking in Firestore:', firestoreErr);
      setErrorMsg('Failed to record briefing request in database. Please check your connection and try again.');
      setIsSubmitting(false);
      try {
        handleFirestoreError(firestoreErr, OperationType.CREATE, 'call_bookings');
      } catch (err) {
        console.error('Handled Firebase Error info:', err);
      }
      return;
    }

    // Step 2: Trigger backend email dispatch to iamanshx9@gmail.com + user confirmation email
    try {
      const response = await fetch('/api/notify-booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...bookingPayload,
          bookingId: docId,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to dispatch email notification.');
      }
    } catch (emailErr) {
      console.error('Failed to dispatch booking notification email:', emailErr);
      setErrorMsg('Your briefing was recorded, but our notification server could not dispatch the confirmation email. Please reach out to iamanshx9@gmail.com directly.');
      setIsSubmitting(false);
      return;
    }

    // Step 3: Success state - both Firestore save and email notification succeeded
    setIsSubmitting(false);
    setStep('success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="relative w-full max-w-lg bg-white border border-neutral-200 rounded-[4px] p-6 sm:p-8 shadow-xl">
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 text-neutral-400 hover:text-black p-1 transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'details' ? (
          <div>
            <div className="flex items-center gap-2 text-neutral-500 text-[11px] font-mono uppercase tracking-[0.14em] mb-2">
              <Calendar className="w-3.5 h-3.5 text-[#0284c7]" />
              <span>CAMPAIGN PLANNING CALL</span>
            </div>

            <h3 className="text-2xl font-bold text-black tracking-[-0.03em] mb-2">
              Schedule a 20-Min Campaign Briefing
            </h3>
            <p className="text-sm text-neutral-600 mb-6 font-normal leading-relaxed">
              Speak directly with our campaign team to discuss outdoor media feasibility, campus networks, experiential events, timelines, and activation options for your brand.
            </p>

            {errorMsg && (
              <div className="p-3 mb-4 bg-red-50 border border-red-200 text-xs text-red-700 rounded-[4px] font-mono">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-500 mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Morgan"
                  disabled={isSubmitting}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white border border-neutral-300 focus:border-black px-3.5 py-2.5 text-sm text-black rounded-[4px] outline-none transition-colors disabled:opacity-60"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-500 mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@brand.com"
                    disabled={isSubmitting}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-neutral-300 focus:border-black px-3.5 py-2.5 text-sm text-black rounded-[4px] outline-none transition-colors disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-500 mb-1">
                    Company / Brand *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Acme Corp"
                    disabled={isSubmitting}
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-white border border-neutral-300 focus:border-black px-3.5 py-2.5 text-sm text-black rounded-[4px] outline-none transition-colors disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-500 mb-1">
                  Preferred Time Window
                </label>
                <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
                  {['Tomorrow', 'Later This Week', 'Next Week'].map((time) => (
                    <button
                      type="button"
                      key={time}
                      disabled={isSubmitting}
                      onClick={() => setFormData({ ...formData, date: time })}
                      className={`py-2 px-3 border rounded-[4px] text-center transition-colors cursor-pointer disabled:opacity-60 ${
                        formData.date === time
                          ? 'border-black bg-black text-white font-medium'
                          : 'border-neutral-300 text-neutral-600 hover:border-neutral-500'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-500 mb-1">
                  Brief Context / Cities or Campuses in Mind (Optional)
                </label>
                <textarea
                  rows={2}
                  disabled={isSubmitting}
                  placeholder="e.g. Planning a campaign across Delhi NCR, Bengaluru, or specific campuses..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-white border border-neutral-300 focus:border-black px-3.5 py-2 text-sm text-black rounded-[4px] outline-none transition-colors resize-none disabled:opacity-60"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-black hover:bg-neutral-800 text-white font-semibold text-[11px] uppercase tracking-[0.12em] rounded-[4px] transition-colors flex items-center justify-center gap-2 mt-4 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Securing Calendar Slot...</span>
                ) : (
                  <>
                    <span>Confirm Strategy Briefing</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-12 h-12 bg-neutral-100 border border-neutral-200 rounded-full flex items-center justify-center mx-auto text-black">
              <CheckCircle2 className="w-6 h-6 text-[#0284c7]" />
            </div>
            <h4 className="text-xl font-bold text-black tracking-[-0.03em]">
              Briefing Request Confirmed
            </h4>
            <p className="text-sm text-neutral-600 max-w-sm mx-auto font-normal">
              Thank you, <span className="font-semibold text-black">{formData.name}</span>. A calendar invitation and preliminary campus deck preview have been routed to{' '}
              <span className="font-mono text-black">{formData.email}</span>.
            </p>
            <button
              onClick={handleClose}
              className="px-6 py-2.5 bg-black text-white text-[11px] uppercase tracking-[0.12em] font-semibold rounded-[4px] hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              Done &amp; Return to Deck
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
