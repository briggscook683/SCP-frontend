'use client';

import { ChangeEvent, FormEvent, useState } from 'react';
import { companyProfile } from '@/data/company';

const financeNeeds = [
  { value: 'business-loans', label: 'Business Loans' },
  { value: 'asset-finance', label: 'Asset Finance' },
  { value: 'property-finance', label: 'Property Finance' },
  { value: 'refinancing', label: 'Refinancing' },
  { value: 'invoice-finance', label: 'Invoice Finance' },
  { value: 'specialist-funding', label: 'Specialist Funding' }
] as const;

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  applicantType: string;
  financeType: string;
  fundingAmount: string;
  timeline: string;
  message: string;
  attachment: File | null;
};

const initialState: FormState = {
  fullName: '',
  email: '',
  phone: '',
  applicantType: '',
  financeType: '',
  fundingAmount: '',
  timeline: '',
  message: '',
  attachment: null
};

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [errorMessage, setErrorMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setFormState((prev) => ({ ...prev, attachment: file }));
  };

  const validate = () => {
    if (!formState.fullName || formState.fullName.length < 2) {
      return 'Please enter your full name.';
    }

    if (!/^\S+@\S+\.\S+$/.test(formState.email)) {
      return 'Please enter a valid email address.';
    }

    if (!formState.phone || formState.phone.length < 6) {
      return 'Please provide a reachable phone number.';
    }

    if (!formState.applicantType) {
      return 'Please select the applicant type.';
    }

    if (!formState.financeType) {
      return 'Please select the finance type.';
    }

    if (!formState.fundingAmount) {
      return 'Please provide the estimated funding amount.';
    }

    if (!formState.timeline) {
      return 'Please share your funding timeline.';
    }

    if (!formState.message || formState.message.length < 20) {
      return 'Please provide a short overview of your funding need (minimum 20 characters).';
    }

    if (formState.attachment && formState.attachment.size > 5 * 1024 * 1024) {
      return 'Attachment must be 5MB or smaller.';
    }

    return '';
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');

    const validationError = validate();
    if (validationError) {
      setStatus('error');
      setErrorMessage(validationError);
      return;
    }

    setStatus('loading');

    try {
      const payload = new FormData();
      payload.append('source', 'contact-page');
      payload.append('fullName', formState.fullName);
      payload.append('email', formState.email);
      payload.append('phone', formState.phone);
      payload.append('applicantType', formState.applicantType);
      payload.append('financeType', formState.financeType);
      payload.append('fundingAmount', formState.fundingAmount);
      payload.append('timeline', formState.timeline);
      payload.append('message', formState.message);

      if (formState.attachment) {
        payload.append('attachment', formState.attachment);
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        body: payload
      });

      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(result?.error || 'Submission failed');
      }

      setStatus('success');
      setFormState(initialState);
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        error instanceof Error ? error.message : 'Could not submit your request right now. Please try again.'
      );
    }
  };

  return (
    <form className="space-y-5" onSubmit={onSubmit} noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-ink">
            Full name
          </label>
          <input
            id="fullName"
            name="fullName"
            value={formState.fullName}
            onChange={handleInputChange}
            required
            className="w-full rounded-xl border border-slate/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formState.email}
            onChange={handleInputChange}
            required
            className="w-full rounded-xl border border-slate/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-ink">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            value={formState.phone}
            onChange={handleInputChange}
            required
            className="w-full rounded-xl border border-slate/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
          />
        </div>
        <div>
          <label htmlFor="applicantType" className="mb-1.5 block text-sm font-medium text-ink">
            Applicant type
          </label>
          <select
            id="applicantType"
            name="applicantType"
            value={formState.applicantType}
            onChange={handleInputChange}
            required
            className="w-full rounded-xl border border-slate/15 bg-white px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
          >
            <option value="">Select applicant type</option>
            {companyProfile.targetCustomers.map((segment) => (
              <option key={segment} value={segment}>
                {segment}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="financeType" className="mb-1.5 block text-sm font-medium text-ink">
            Finance type
          </label>
          <select
            id="financeType"
            name="financeType"
            value={formState.financeType}
            onChange={handleInputChange}
            required
            className="w-full rounded-xl border border-slate/15 bg-white px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
          >
            <option value="">Select finance type</option>
            {financeNeeds.map((need) => (
              <option key={need.value} value={need.value}>
                {need.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="fundingAmount" className="mb-1.5 block text-sm font-medium text-ink">
            Funding amount
          </label>
          <select
            id="fundingAmount"
            name="fundingAmount"
            value={formState.fundingAmount}
            onChange={handleInputChange}
            required
            className="w-full rounded-xl border border-slate/15 bg-white px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
          >
            <option value="">Select funding amount</option>
            <option value="Under 50000">Under 50,000</option>
            <option value="50000-250000">50,000 - 250,000</option>
            <option value="250000-1000000">250,000 - 1,000,000</option>
            <option value="1000000-5000000">1,000,000 - 5,000,000</option>
            <option value="Over 5000000">Over 5,000,000</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="timeline" className="mb-1.5 block text-sm font-medium text-ink">
          Timeline
        </label>
        <input
          id="timeline"
          name="timeline"
          value={formState.timeline}
          onChange={handleInputChange}
          required
          placeholder="e.g. Within 2 weeks"
          className="w-full rounded-xl border border-slate/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
          Funding overview
        </label>
        <textarea
          id="message"
          name="message"
          value={formState.message}
          onChange={handleInputChange}
          rows={5}
          required
          placeholder="Tell us what the funds are for, any security available, and what outcome you need."
          className="w-full rounded-xl border border-slate/15 bg-white px-4 py-3 text-sm leading-7 text-ink placeholder:text-slate/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
        />
      </div>

      <div>
        <label htmlFor="attachment" className="mb-1.5 block text-sm font-medium text-ink">
          Attachment (optional)
        </label>
        <input
          id="attachment"
          name="attachment"
          type="file"
          onChange={handleFileChange}
          accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
          className="w-full rounded-xl border border-slate/15 bg-white px-4 py-3 text-sm file:mr-3 file:rounded-full file:border-0 file:bg-[#f3ecdd] file:px-4 file:py-2 file:text-xs file:font-semibold file:text-accent"
        />
      </div>

      {status === 'success' ? (
        <p className="rounded-lg border border-accent/25 bg-accent/10 px-3 py-2 text-sm text-accent" role="status">
          Thank you. Your funding enquiry has been submitted successfully.
        </p>
      ) : null}

      {status === 'error' && errorMessage ? (
        <p className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {errorMessage}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0c2850] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === 'loading' ? 'Submitting...' : 'Submit Enquiry'}
      </button>
    </form>
  );
}
