import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/SectionHeader';
import { SERVICES } from '../data/siteData';

export const ServicesPage: React.FC = () => {
  return (
    <main>
      <PageHero
        eyebrow="OUR CAPABILITIES"
        title="COMPLETE CONSTRUCTION SERVICES UNDER ONE ROOF."
        description="From new residential and commercial builds to structural rehabilitation, civil engineering, interiors, and turnkey delivery."
        image="/images/service-civil.jpg"
        breadcrumbLabel="Services"
      />

      {/* Quick Anchor Strip */}
      <section className="bg-white border-b border-[#141937]/12 py-5 sticky top-20 z-30">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {SERVICES.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.slug}`}
                className="shrink-0 border border-[#141937]/15 bg-[#F4F6FA] px-3.5 py-2 font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-[#141937] transition-colors hover:border-[#C8232C] hover:bg-[#C8232C] hover:text-white"
              >
                {svc.number}. {svc.title.replace(' CONSTRUCTION', '').replace(' WORKS', '')}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Service Blocks */}
      <section className="bg-[#F4F6FA] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-12">
          {SERVICES.map((service, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.slug}
                className="scroll-mt-36 grid grid-cols-1 lg:grid-cols-12 border border-[#141937]/12 bg-white overflow-hidden"
              >
                <div
                  className={`lg:col-span-5 relative min-h-[280px] bg-[#141937] ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute top-5 left-5 bg-[#141937] px-3.5 py-1.5 font-display text-xs font-bold tracking-[0.2em] text-[#EC5D64]">
                    SERVICE {service.number}
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <SectionHeader
                      eyebrow={`SECTOR ${service.number}`}
                      heading={service.title}
                    />
                    <p className="text-base leading-relaxed text-[#41495E]">
                      {service.fullDescription}
                    </p>

                    <div className="pt-4 border-t border-[#141937]/10">
                      <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#141937] mb-3">
                        Key Scope &amp; Deliverables
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-[#41495E]">
                            <Check className="h-4 w-4 text-[#C8232C] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#141937]/10 flex flex-wrap items-center justify-between gap-4">
                    <Link
                      to="/contact#quote-form"
                      className="inline-flex items-center gap-2.5 bg-[#141937] px-6 py-3.5 text-xs font-heading font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#C8232C]"
                    >
                      REQUEST QUOTATION FOR THIS SERVICE
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/projects"
                      className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#626B80] hover:text-[#141937] transition-colors"
                    >
                      View Related Projects &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#141937] py-20 text-white">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 text-center space-y-6">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#EC5D64]">
            START WITH AN ENGINEERING ASSESSMENT
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-black uppercase tracking-tight">
            NEED A CUSTOM CONSTRUCTION OR REHABILITATION PROPOSAL?
          </h2>
          <p className="text-base text-white/75 max-w-2xl mx-auto">
            Share your project drawings, site location, or repair requirements with BUILD BRO CO. for a transparent BOQ estimate.
          </p>
          <div className="pt-2">
            <Link
              to="/contact#quote-form"
              className="inline-flex items-center gap-3 bg-[#C8232C] px-8 py-4 text-xs font-heading font-bold uppercase tracking-[0.16em] text-white hover:bg-[#A61B23] transition-colors"
            >
              GET A QUOTE
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};
