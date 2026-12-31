import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, HardHat, ShieldCheck, ClipboardCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/SectionHeader';
import { PROCESS_STEPS } from '../data/siteData';

const QUALITY_STANDARDS = [
  {
    title: 'Multi-Point Material & Execution Audits',
    detail:
      'Continuous supervision from surface preparation and shuttering alignment to polymer mortar application, curing, and final coating film thickness.',
  },
  {
    title: 'Standardized Diagnostic Repair Procedures',
    detail:
      'Jet-spray cleaning, crack classification, mechanical V-groove opening, ponding leak tests for terraces, and GI-to-UPVC pipe upgrades.',
  },
  {
    title: 'OSHA-Aligned HSE Policy & Daily Housekeeping',
    detail:
      'Safety officers conduct site briefings and enforce our “Finest 30 Minutes” end-of-shift cleanup protocol—because an untidy site is an unsafe site.',
  },
];

export const ProcessPage: React.FC = () => {
  return (
    <main>
      <PageHero
        eyebrow="EXECUTION METHODOLOGY"
        title="FROM FIRST IDEA TO FINAL HANDOVER."
        description="A transparent, six-stage construction workflow engineered to protect quality, schedule reliability, and site safety."
        image="/images/service-infrastructure.jpg"
        breadcrumbLabel="Our Process"
      />

      {/* Detailed 6-Step Execution Workflow */}
      <section className="bg-[#F5F5F2] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-14">
            <SectionHeader
              eyebrow="6-STAGE WORKFLOW"
              heading="STRUCTURED EXECUTION AT EVERY MILESTONE."
              supportingText="Each phase concludes with clear documentation and client sign-off before the next stage mobilizes."
            />
          </div>

          <div className="space-y-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="grid grid-cols-1 lg:grid-cols-12 border border-[#17191C]/12 bg-white"
              >
                <div className="lg:col-span-3 bg-[#17191C] text-white p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
                  <span className="font-display text-4xl font-bold text-[#F47721]">
                    {step.step}
                  </span>
                  <h2 className="mt-4 font-heading text-lg font-extrabold uppercase tracking-[0.04em]">
                    {step.title}
                  </h2>
                </div>

                <div className="lg:col-span-6 p-8 flex flex-col justify-center">
                  <p className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#74777B] mb-2">
                    Phase Objective
                  </p>
                  <p className="text-base leading-relaxed text-[#17191C]">{step.detailedDesc}</p>
                </div>

                <div className="lg:col-span-3 bg-[#F5F5F2] p-8 border-t lg:border-t-0 lg:border-l border-[#17191C]/10">
                  <p className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#F47721] mb-3">
                    Deliverables
                  </p>
                  <ul className="space-y-2.5">
                    {step.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-[#46494E]">
                        <Check className="h-4 w-4 text-[#F47721] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Safety Approach */}
      <section className="bg-[#17191C] py-20 lg:py-28 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            theme="dark"
            eyebrow="QUALITY & HSE COMPLIANCE"
            heading="SITE SAFETY AND QUALITY CONTROL ARE NON-NEGOTIABLE."
            supportingText="Every BUILD BRO CO. site operates under written quality checkpoints and dedicated health, safety, and housekeeping protocols."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {QUALITY_STANDARDS.map((item, idx) => {
              const Icon = idx === 0 ? ClipboardCheck : idx === 1 ? ShieldCheck : HardHat;
              return (
                <div
                  key={item.title}
                  className="border border-white/12 bg-[#22252A] p-8 space-y-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center bg-[#F47721]/15 text-[#F47721]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-lg font-extrabold uppercase tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/75">{item.detail}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 border border-white/15 bg-white/5 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#F47721]">
                BEGIN PHASE 01
              </p>
              <h3 className="mt-1 font-heading text-2xl font-extrabold uppercase">
                BOOK YOUR CONSULTATION &amp; SITE INSPECTION
              </h3>
            </div>
            <Link
              to="/contact#quote-form"
              className="inline-flex shrink-0 items-center gap-2.5 bg-[#F47721] px-7 py-4 text-xs font-heading font-bold uppercase tracking-[0.16em] text-white hover:bg-[#DC6412] transition-colors"
            >
              REQUEST A QUOTE
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};
