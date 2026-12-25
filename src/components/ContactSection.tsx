import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import {
  CONSULTATION_STANDARDS,
  ENKON_CONTACT,
  ENKON_IMAGES,
} from '../data/enkonData';

interface ContactSectionProps {
  preselectedStandard: string;
  preselectedTeamSize: string;
}

interface FormState {
  fullName: string;
  organisation: string;
  phone: string;
  email: string;
  standard: string;
  teamSize: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  organisation?: string;
  phone?: string;
  email?: string;
  notes?: string;
}

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${ENKON_CONTACT.email}`;

export function ContactSection({
  preselectedStandard,
  preselectedTeamSize,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    organisation: '',
    phone: '',
    email: '',
    standard: preselectedStandard || CONSULTATION_STANDARDS[0],
    teamSize: preselectedTeamSize || '21–50 employees',
    notes: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedInquiry, setSubmittedInquiry] = useState<FormState | null>(null);

  useEffect(() => {
    if (preselectedStandard) {
      setForm((prev) => ({ ...prev, standard: preselectedStandard }));
      setSubmittedInquiry(null);
      setSubmitError(null);
    }
  }, [preselectedStandard]);

  useEffect(() => {
    if (preselectedTeamSize) {
      setForm((prev) => ({ ...prev, teamSize: preselectedTeamSize }));
      setSubmittedInquiry(null);
      setSubmitError(null);
    }
  }, [preselectedTeamSize]);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = values.fullName.trim();
    const trimmedOrg = values.organisation.trim();
    const trimmedEmail = values.email.trim();
    const digits = values.phone.replace(/\D/g, '');

    if (!trimmedName || trimmedName.length < 2 || trimmedName.length > 120) {
      nextErrors.fullName = 'Please enter your name (2–120 characters).';
    }
    if (!trimmedOrg || trimmedOrg.length > 160) {
      nextErrors.organisation = 'Please enter your organisation name.';
    }
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid 10–15 digit phone or WhatsApp number.';
    }
    if (
      trimmedEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.notes.trim().length > 2000) {
      nextErrors.notes = 'Please keep project notes under 2,000 characters.';
    }
    return nextErrors;
  };

  const buildMailtoUrl = (values: FormState) => {
    const subject = `ISO Consultation Request: ${values.standard} — ${
      values.organisation.trim() || 'New Inquiry'
    }`;
    const bodyLines = [
      'New Consultation Inquiry from Enkon Consultancy Services Website',
      '',
      `Name: ${values.fullName.trim()}`,
      `Organisation: ${values.organisation.trim()}`,
      `Phone / WhatsApp: ${values.phone.trim()}`,
      `Email: ${values.email.trim()}`,
      `Standard / Service: ${values.standard}`,
      `Approximate Team Size: ${values.teamSize}`,
      `Project Context: ${values.notes.trim() || 'Not provided'}`,
    ];
    return `mailto:${ENKON_CONTACT.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const buildWhatsappInquiryUrl = (values: FormState) => {
    const text = `Hello Rohan, I am ${values.fullName.trim() || 'inquiring'} from ${
      values.organisation.trim() || 'our organisation'
    }. We are considering ${values.standard} (${values.teamSize}). Phone: ${
      values.phone.trim() || 'N/A'
    }, Email: ${values.email.trim() || 'N/A'}. ${
      values.notes.trim()
        ? `Details: ${values.notes.trim()}`
        : 'Please share a scope and timeline.'
    }`;
    return `${ENKON_CONTACT.whatsappHref}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);

    // Silent honeypot check against automated bots
    if (honeypot.trim().length > 0) {
      setSubmittedInquiry({ ...form });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          Name: form.fullName.trim(),
          Organisation: form.organisation.trim(),
          'Phone / WhatsApp': form.phone.trim(),
          Email: form.email.trim(),
          'Standard / Service': form.standard,
          'Team Size': form.teamSize,
          'Project Context': form.notes.trim() || 'No additional notes provided.',
          _subject: `New Consultation Inquiry: ${form.standard} — ${form.organisation.trim()}`,
          _replyto: form.email.trim(),
          _template: 'table',
          _captcha: 'false',
          _honey: honeypot,
        }),
      });

      const data = await response.json().catch(() => null);
      const succeeded =
        response.ok && data?.success !== false && data?.success !== 'false';

      if (!succeeded) {
        throw new Error(
          typeof data?.message === 'string' && data.message.trim()
            ? data.message
            : 'Unable to deliver your email right now.'
        );
      }

      setSubmittedInquiry({ ...form });
    } catch {
      setSubmitError(
        `We could not send your request automatically right now. Please click "Send via Email App" below to email ${ENKON_CONTACT.email} directly, or send via WhatsApp.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedInquiry(null);
    setSubmitError(null);
    setErrors({});
    setForm({
      fullName: '',
      organisation: '',
      phone: '',
      email: '',
      standard: CONSULTATION_STANDARDS[0],
      teamSize: '21–50 employees',
      notes: '',
    });
  };

  return (
    <section id="contact" className="py-24 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Contact / Consultation Overview */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="h-px w-7 bg-accent" />
              <p className="text-xs font-semibold tracking-[0.08em] text-primary">
                CONTACT / CONSULTATION
              </p>
            </div>

            <h2 className="text-3xl sm:text-[2.65rem] font-semibold tracking-tight text-navy text-balance leading-[1.14]">
              Contact us Today for Product Certification | Regulatory Approvals | Testing &amp; Compliance | Documentation Support
            </h2>

            <p className="mt-5 text-base sm:text-[1.0625rem] text-ink-muted leading-relaxed max-w-xl">
              Share a few details about your organisation and the standard you are considering.
              You will receive a clear scope, timeline and next step — no obligation.
            </p>

            {/* Consultant Block */}
            <div className="mt-9">
              <p className="text-base font-semibold text-navy">
                {ENKON_CONTACT.consultantName}
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                {ENKON_CONTACT.consultantRole}
              </p>
            </div>

            {/* Direct Phone / WhatsApp & Email Rows with Refined Warm Icon Tiles */}
            <div className="mt-7 space-y-5">
              <a
                href={ENKON_CONTACT.phoneHref}
                className="group flex items-center gap-4 w-fit rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-icon-tile text-primary shrink-0 transition-colors group-hover:bg-navy group-hover:text-accent-light">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs text-ink-muted">Call or WhatsApp</span>
                  <span className="block text-sm sm:text-base font-semibold text-navy tabular-nums group-hover:text-primary transition-colors">
                    Call or WhatsApp {ENKON_CONTACT.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={ENKON_CONTACT.emailHref}
                className="group flex items-center gap-4 w-fit rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-icon-tile text-primary shrink-0 transition-colors group-hover:bg-navy group-hover:text-accent-light">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs text-ink-muted">Email</span>
                  <span className="block text-sm sm:text-base font-semibold text-navy group-hover:text-primary transition-colors">
                    {ENKON_CONTACT.email}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 w-fit">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-icon-tile text-primary shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs text-ink-muted">Location</span>
                  <span className="block text-sm sm:text-base font-semibold text-navy">
                    {ENKON_CONTACT.location}
                  </span>
                </div>
              </div>

              <div className="pt-1 flex items-center gap-3">
                <a
                  href={ENKON_CONTACT.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect on LinkedIn"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border bg-surface text-xs font-semibold text-navy hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 fill-current shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a
                  href={ENKON_CONTACT.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow on Facebook"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border bg-surface text-xs font-semibold text-navy hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 fill-current shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <span>Facebook</span>
                </a>
              </div>
            </div>

            {/* Matted Client Team & Office Entrance Photos Side by Side */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center justify-items-center">
              <div className="card-editorial w-full rounded-2xl overflow-hidden border border-border bg-surface p-2">
                <div className="rounded-xl overflow-hidden flex items-center justify-center">
                  <img
                    src={ENKON_IMAGES.contact}
                    alt="Rohan T. Consultant with a client team following an on-site ISO consultancy and audit session"
                    width={1600}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    className="w-[1000px] h-[200px] object-cover object-center mx-auto block"
                  />
                </div>
              </div>

              <div className="card-editorial w-full rounded-2xl overflow-hidden border border-border bg-surface p-2">
                <div className="rounded-xl overflow-hidden flex items-center justify-center">
                  <img
                    src="/assets/aistudio/Modern_ENKON_Consultancy_Office_Entrance_247d51cb.png"
                    alt="Modern glass entrance and reception of Enkon Consultancy Services office"
                    width={1536}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[4/3] object-cover object-center mx-auto block"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Elevated Consultation Request Form Card */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden bg-surface border border-border rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-navy via-accent to-primary"
              />
              {submittedInquiry ? (
                <div className="py-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-icon-tile text-primary">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold text-ink">
                    Consultation request sent
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed">
                    Thank you, <strong className="text-ink">{submittedInquiry.fullName}</strong>.
                    Your scope inquiry for{' '}
                    <strong className="text-ink">{submittedInquiry.organisation}</strong> has
                    been emailed to{' '}
                    <strong className="text-ink">{ENKON_CONTACT.email}</strong>. Expect a direct
                    response from {ENKON_CONTACT.consultantName} within one business day.
                  </p>

                  <dl className="mt-6 pt-6 border-t border-border space-y-3 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-muted">Standard / Service</dt>
                      <dd className="font-medium text-ink text-right">
                        {submittedInquiry.standard}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-muted">Organisation Size</dt>
                      <dd className="font-medium text-ink text-right">
                        {submittedInquiry.teamSize}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-muted">Contact Number</dt>
                      <dd className="font-mono text-ink tabular-nums text-right">
                        {submittedInquiry.phone}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-muted">Email</dt>
                      <dd className="font-medium text-ink text-right">
                        {submittedInquiry.email}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildWhatsappInquiryUrl(submittedInquiry)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-primary-foreground bg-primary hover:bg-primary-hover rounded-lg transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" aria-hidden="true" />
                      <span>Send Summary on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-3 text-sm font-medium text-ink bg-muted hover:bg-icon-tile rounded-lg transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Hidden honeypot input for bot filtering */}
                  <input
                    type="text"
                    name="_honey"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />
                  <div className="pb-4 border-b border-border/80">
                    <h3 className="text-2xl font-semibold text-ink">
                      Request a clear scope &amp; timeline
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-muted">
                      Complete the brief details below for an initial assessment and fee
                      estimate.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, fullName: e.target.value }));
                          if (errors.fullName) {
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        placeholder="e.g. Rajesh Sharma"
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink bg-background/60 placeholder:text-ink-muted/70 focus:outline-none focus:bg-surface ${
                          errors.fullName
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-border focus:border-primary'
                        }`}
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1.5 text-xs text-red-700 font-medium">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Organisation Name *
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        required
                        autoComplete="organization"
                        value={form.organisation}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, organisation: e.target.value }));
                          if (errors.organisation) {
                            setErrors((prev) => ({ ...prev, organisation: undefined }));
                          }
                        }}
                        placeholder="e.g. Apex Engineering Pvt. Ltd."
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink bg-background/60 placeholder:text-ink-muted/70 focus:outline-none focus:bg-surface ${
                          errors.organisation
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-border focus:border-primary'
                        }`}
                      />
                      {errors.organisation && (
                        <p role="alert" className="mt-1.5 text-xs text-red-700 font-medium">
                          {errors.organisation}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="e.g. 9833218623"
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink bg-background/60 placeholder:text-ink-muted/70 focus:outline-none focus:bg-surface tabular-nums ${
                          errors.phone
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-border focus:border-primary'
                        }`}
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs text-red-700 font-medium">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        placeholder="name@company.com"
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink bg-background/60 placeholder:text-ink-muted/70 focus:outline-none focus:bg-surface ${
                          errors.email
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-border focus:border-primary'
                        }`}
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs text-red-700 font-medium">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-standard"
                      className="block text-xs font-semibold text-ink mb-1.5"
                    >
                      Standard or Service Considering
                    </label>
                    <select
                      id="contact-standard"
                      value={form.standard}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, standard: e.target.value }))
                      }
                      className="w-full rounded-lg border border-border px-3.5 py-2.5 text-sm text-ink bg-background/60 focus:border-primary focus:outline-none focus:bg-surface"
                    >
                      {CONSULTATION_STANDARDS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-team-size"
                      className="block text-xs font-semibold text-ink mb-1.5"
                    >
                      Approximate Team Size
                    </label>
                    <select
                      id="contact-team-size"
                      value={form.teamSize}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, teamSize: e.target.value }))
                      }
                      className="w-full rounded-lg border border-border px-3.5 py-2.5 text-sm text-ink bg-background/60 focus:border-primary focus:outline-none focus:bg-surface"
                    >
                      <option value="1–20 employees">1–20 employees</option>
                      <option value="21–50 employees">21–50 employees</option>
                      <option value="51–200 employees">51–200 employees</option>
                      <option value="200+ employees">200+ employees</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-notes"
                      className="block text-xs font-semibold text-ink mb-1.5"
                    >
                      Brief Project Context (Optional)
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={4}
                      maxLength={2000}
                      value={form.notes}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, notes: e.target.value }));
                        if (errors.notes) {
                          setErrors((prev) => ({ ...prev, notes: undefined }));
                        }
                      }}
                      placeholder="Tell us your industry, number of sites, or target audit deadline..."
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink bg-background/60 placeholder:text-ink-muted/70 focus:outline-none focus:bg-surface resize-y ${
                        errors.notes
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-border focus:border-primary'
                      }`}
                    />
                    {errors.notes && (
                      <p role="alert" className="mt-1.5 text-xs text-red-700 font-medium">
                        {errors.notes}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50/80 p-4 text-sm text-red-900 space-y-3"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle
                          className="w-4 h-4 text-red-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="leading-relaxed">{submitError}</p>
                      </div>
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        <a
                          href={buildMailtoUrl(form)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-primary-foreground bg-primary hover:bg-primary-hover rounded-lg transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Send via Email App</span>
                        </a>
                        <a
                          href={buildWhatsappInquiryUrl(form)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-ink bg-surface border border-border hover:bg-muted rounded-lg transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Send on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="pt-2 space-y-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm sm:text-base font-semibold text-primary-foreground bg-primary hover:bg-primary-hover disabled:opacity-70 disabled:cursor-not-allowed rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>Sending Inquiry...</span>
                        </>
                      ) : (
                        <span>Request Consultation</span>
                      )}
                    </button>

                    <p className="text-xs text-center text-ink-muted">
                      Prefer to speak directly?{' '}
                      <a
                        href={ENKON_CONTACT.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-primary hover:underline underline-offset-4"
                      >
                        Message {ENKON_CONTACT.phoneDisplay} on WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
