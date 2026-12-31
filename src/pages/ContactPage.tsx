import React from 'react';
import { Phone, Mail, MapPin, MessageSquare, Clock } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { QuoteSection } from '../components/QuoteSection';
import { COMPANY_INFO } from '../data/siteData';

export const ContactPage: React.FC = () => {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello BUILD BRO CO., I would like to inquire about a construction project.'
  )}`;

  return (
    <main>
      <PageHero
        eyebrow="CONTACT BUILD BRO CO."
        title="LET'S DISCUSS YOUR NEXT PROJECT."
        description="Reach out for site inspections, BOQ estimates, structural surveys, or general contracting inquiries."
        image="/images/contact-building.jpg"
        breadcrumbLabel="Contact Us"
      />

      {/* Quick Contact Cards */}
      <section className="bg-[#F5F5F2] py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border border-[#17191C]/12 bg-white p-7 space-y-3">
              <Phone className="h-5 w-5 text-[#F47721]" />
              <h2 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#74777B]">
                Phone Number
              </h2>
              <a
                href={COMPANY_INFO.phoneHref}
                className="block font-heading text-base font-extrabold text-[#17191C] hover:text-[#F47721] transition-colors"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </div>

            <div className="border border-[#17191C]/12 bg-white p-7 space-y-3">
              <Mail className="h-5 w-5 text-[#F47721]" />
              <h2 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#74777B]">
                Email Address
              </h2>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="block font-heading text-base font-extrabold text-[#17191C] hover:text-[#F47721] transition-colors break-all"
              >
                {COMPANY_INFO.email}
              </a>
            </div>

            <div className="border border-[#17191C]/12 bg-white p-7 space-y-3">
              <MessageSquare className="h-5 w-5 text-[#F47721]" />
              <h2 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#74777B]">
                WhatsApp Direct
              </h2>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-heading text-sm font-extrabold uppercase text-[#F47721] hover:underline"
              >
                Chat on WhatsApp &rarr;
              </a>
            </div>

            <div className="border border-[#17191C]/12 bg-white p-7 space-y-3">
              <Clock className="h-5 w-5 text-[#F47721]" />
              <h2 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#74777B]">
                Service Regions
              </h2>
              <p className="text-sm font-medium text-[#17191C]">
                {COMPANY_INFO.operatingRegions.join(', ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Quotation Form */}
      <QuoteSection id="quote-form" compactTop />

      {/* Office Location Map Placeholder */}
      <section className="bg-white py-16 lg:py-20 border-t border-[#17191C]/12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#17191C]/15 bg-[#F5F5F2]">
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-center space-y-4">
              <div className="inline-flex items-center gap-2 text-[#F47721]">
                <MapPin className="h-5 w-5" />
                <span className="font-heading text-xs font-bold uppercase tracking-[0.18em]">
                  HEAD OFFICE LOCATION
                </span>
              </div>
              <h2 className="font-heading text-2xl font-extrabold uppercase text-[#17191C]">
                VIKHROLI WEST, MUMBAI
              </h2>
              <p className="text-sm leading-relaxed text-[#46494E]">
                {COMPANY_INFO.addressLine1}
                <br />
                {COMPANY_INFO.addressLine2}
              </p>
              <p className="text-xs text-[#74777B]">
                GSTIN: {COMPANY_INFO.gstNumber} (Editable company registration record)
              </p>
            </div>

            <div className="lg:col-span-7 min-h-[280px] arch-grid-light bg-[#EAEAE4] flex flex-col items-center justify-center p-8 text-center border-t lg:border-t-0 lg:border-l border-[#17191C]/12">
              <div className="flex h-12 w-12 items-center justify-center bg-[#17191C] text-[#F47721] mb-4">
                <MapPin className="h-6 w-6" />
              </div>
              <p className="font-heading text-sm font-extrabold uppercase tracking-[0.14em] text-[#17191C]">
                Interactive Office Location Map Placeholder
              </p>
              <p className="mt-2 text-xs text-[#55585C] max-w-md">
                Embed your Google Maps iframe here for Vikhroli West, Mumbai – 400079 or update coordinates in configuration.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
