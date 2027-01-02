import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare, CheckCircle2, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/siteData';

interface QuoteSectionProps {
  id?: string;
  compactTop?: boolean;
}

interface QuoteFormState {
  fullName: string;
  phone: string;
  email: string;
  projectType: string;
  projectLocation: string;
  budget: string;
  description: string;
}

const INITIAL_FORM: QuoteFormState = {
  fullName: '',
  phone: '',
  email: '',
  projectType: 'Residential Construction',
  projectLocation: '',
  budget: '',
  description: '',
};

export const QuoteSection: React.FC<QuoteSectionProps> = ({
  id = 'quote-form',
  compactTop = false,
}) => {
  const [form, setForm] = useState<QuoteFormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello BUILD BRO CO., I would like to request a quote for a ${form.projectType || 'construction'} project${
      form.projectLocation ? ` in ${form.projectLocation}` : ''
    }.`
  )}`;

  return (
    <section
      id={id}
      className={`bg-[#141937] text-white ${compactTop ? 'py-16 lg:py-24' : 'py-20 lg:py-28'}`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/10 bg-[#1A2145]">
          {/* Left Architectural Image & Editable Contact Details */}
          <div className="lg:col-span-5 relative flex flex-col justify-between overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10">
            <div className="absolute inset-0">
              <img
                src="/images/contact-building.jpg"
                alt="Modern commercial concrete and glass architecture"
                className="h-full w-full object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#141937]/85 via-[#141937]/80 to-[#141937]/95" />
            </div>

            <div className="relative z-10 p-8 sm:p-10 lg:p-12 space-y-8">
              <div>
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="h-[2px] w-7 bg-[#E3464F]" />
                  <span className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#EC5D64]">
                    LET&apos;S BUILD SOMETHING GREAT.
                  </span>
                </div>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em] leading-[1.1] text-white">
                  HAVE A PROJECT IN MIND? LET&apos;S MAKE IT HAPPEN.
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/75">
                  Tell us about your construction requirements. Our team will connect with you to discuss your project.
                </p>
              </div>

              {/* Editable Contact Card */}
              <div className="space-y-5 pt-4 border-t border-white/15">
                <div className="flex items-start gap-3.5">
                  <Phone className="h-4 w-4 text-[#C8232C] shrink-0 mt-1" />
                  <div>
                    <p className="text-[11px] font-heading font-bold uppercase tracking-[0.16em] text-white/50">
                      Phone Number
                    </p>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="text-sm font-medium text-white hover:text-[#C8232C] transition-colors"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="h-4 w-4 text-[#C8232C] shrink-0 mt-1" />
                  <div>
                    <p className="text-[11px] font-heading font-bold uppercase tracking-[0.16em] text-white/50">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-sm font-medium text-white hover:text-[#C8232C] transition-colors"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 text-[#C8232C] shrink-0 mt-1" />
                  <div>
                    <p className="text-[11px] font-heading font-bold uppercase tracking-[0.16em] text-white/50">
                      Office Address
                    </p>
                    <p className="text-sm text-white/85 leading-relaxed">
                      {COMPANY_INFO.addressLine1}, {COMPANY_INFO.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MessageSquare className="h-4 w-4 text-[#C8232C] shrink-0 mt-1" />
                  <div>
                    <p className="text-[11px] font-heading font-bold uppercase tracking-[0.16em] text-white/50">
                      WhatsApp Contact
                    </p>
                    <p className="text-sm text-white/85">{COMPANY_INFO.whatsappDisplay}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 p-8 sm:p-10 lg:p-12 pt-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between border border-[#C8232C] bg-[#C8232C]/15 px-5 py-4 text-xs font-heading font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#C8232C]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MessageSquare className="h-4 w-4 text-[#EC5D64] group-hover:text-white transition-colors" />
                  Direct WhatsApp Inquiry
                </span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Quotation Form */}
          <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 bg-[#1B2246]">
            {submitted ? (
              <div className="flex h-full min-h-[420px] flex-col items-start justify-center space-y-5 border border-white/10 bg-[#141937] p-8 sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center bg-[#C8232C]/15 text-[#C8232C]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-2xl font-extrabold uppercase tracking-tight text-white">
                  Quotation Request Received
                </h3>
                <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-lg">
                  Thank you, <span className="text-white font-semibold">{form.fullName}</span>. Your{' '}
                  <span className="text-[#C8232C]">{form.projectType}</span> inquiry for{' '}
                  <span className="text-white">{form.projectLocation}</span> is ready for review by the BUILD BRO CO. engineering team.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#C8232C] px-6 py-3.5 text-xs font-heading font-bold uppercase tracking-[0.14em] text-white hover:bg-[#A61B23] transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Send Details via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm(INITIAL_FORM);
                    }}
                    className="border border-white/20 px-6 py-3.5 text-xs font-heading font-bold uppercase tracking-[0.14em] text-white/85 hover:border-white hover:text-white transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-white/10 pb-4">
                  <h3 className="font-heading text-lg font-bold uppercase tracking-[0.1em] text-white">
                    Project Quotation Request
                  </h3>
                  <p className="text-xs text-white/55 mt-1">
                    Share your scope and site location for an engineering consultation and estimate.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor={`${id}-fullName`}
                      className="block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-white/75 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id={`${id}-fullName`}
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full border border-white/15 bg-[#141937] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#C8232C] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${id}-phone`}
                      className="block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-white/75 mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id={`${id}-phone`}
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full border border-white/15 bg-[#141937] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#C8232C] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${id}-email`}
                      className="block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-white/75 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id={`${id}-email`}
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className="w-full border border-white/15 bg-[#141937] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#C8232C] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${id}-projectType`}
                      className="block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-white/75 mb-2"
                    >
                      Project Type *
                    </label>
                    <select
                      id={`${id}-projectType`}
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                      className="w-full border border-white/15 bg-[#141937] px-4 py-3 text-sm text-white focus:border-[#C8232C] focus:outline-none transition-colors"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor={`${id}-projectLocation`}
                      className="block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-white/75 mb-2"
                    >
                      Project Location *
                    </label>
                    <input
                      id={`${id}-projectLocation`}
                      name="projectLocation"
                      type="text"
                      required
                      value={form.projectLocation}
                      onChange={handleChange}
                      placeholder="City / Area (e.g. Thane, Mumbai)"
                      className="w-full border border-white/15 bg-[#141937] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#C8232C] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${id}-budget`}
                      className="block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-white/75 mb-2"
                    >
                      Approximate Project Budget (Optional)
                    </label>
                    <input
                      id={`${id}-budget`}
                      name="budget"
                      type="text"
                      value={form.budget}
                      onChange={handleChange}
                      placeholder="e.g. Editable budget range"
                      className="w-full border border-white/15 bg-[#141937] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#C8232C] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${id}-description`}
                    className="block font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-white/75 mb-2"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id={`${id}-description`}
                    name="description"
                    rows={4}
                    required
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Briefly describe site area, structure type, scope of work, or timeline expectations..."
                    className="w-full border border-white/15 bg-[#141937] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#C8232C] focus:outline-none transition-colors"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2.5 bg-[#C8232C] px-8 py-4 text-xs font-heading font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#A61B23] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? 'SENDING REQUEST...' : 'REQUEST A QUOTE'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <span className="text-xs text-white/50">
                    Direct site inspection available across Mumbai, Thane &amp; MMR.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
