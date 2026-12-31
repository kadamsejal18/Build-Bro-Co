import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ShieldCheck, Target, Compass, Wrench } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/SectionHeader';
import {
  APPROVED_BRANDS,
  COMPANY_INFO,
  CORE_STAFF_BREAKDOWN,
  EQUIPMENT_INVENTORY,
  TEAM_MEMBERS,
  WHY_CHOOSE_ITEMS,
} from '../data/siteData';

export const AboutPage: React.FC = () => {
  return (
    <main>
      <PageHero
        eyebrow="ABOUT BUILD BRO CO."
        title="ENGINEERS & CONTRACTORS BUILT ON QUALITY."
        description="Established in 2020, BUILD BRO CO. delivers dependable civil engineering, construction, structural rehabilitation, and turnkey project execution."
        image="/images/intro-site.jpg"
        breadcrumbLabel="About Us"
      />

      {/* Company Introduction */}
      <section className="bg-[#F5F5F2] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeader
                eyebrow="COMPANY PROFILE"
                heading="BUILT ON DISCIPLINE, PRECISION & INTEGRITY."
              />
              <p className="text-base leading-relaxed text-[#46494E]">
                BUILD BRO CO. Engineers &amp; Contractors is a full-service construction firm
                executing residential, commercial, industrial, civil, waterproofing, and structural
                rehabilitation works across {COMPANY_INFO.operatingRegions.join(', ')}.
              </p>
              <p className="text-base leading-relaxed text-[#46494E]">
                Our approach combines multi-point quality control, direct technical supervision, and
                transparent contract documentation. Rather than overcommitting, we take on focused
                projects where our engineering team and in-house equipment can guarantee strict
                material standards and timely delivery.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="border border-[#17191C]/12 bg-white p-5">
                  <p className="font-display text-2xl font-bold text-[#17191C]">
                    EST. {COMPANY_INFO.establishedYear}
                  </p>
                  <p className="mt-1 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#74777B]">
                    Operating Track Record
                  </p>
                </div>
                <div className="border border-[#17191C]/12 bg-white p-5">
                  <p className="font-display text-2xl font-bold text-[#F47721]">
                    8+ REGIONS
                  </p>
                  <p className="mt-1 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#74777B]">
                    Maharashtra &amp; Gujarat
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-[#17191C]/12 bg-[#17191C] overflow-hidden">
                <img
                  src="/images/team-engineers.jpg"
                  alt="BUILD BRO CO. engineering and construction site team"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#17191C] py-20 lg:py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/15 border border-white/15">
            <div className="bg-[#17191C] p-10 lg:p-14 space-y-5">
              <div className="inline-flex items-center gap-3 text-[#F47721]">
                <Target className="h-6 w-6" />
                <span className="font-heading text-xs font-bold uppercase tracking-[0.22em]">
                  OUR MISSION
                </span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase tracking-tight">
                PROTECTING DREAMS WITH CONCRETE SOLUTIONS.
              </h2>
              <p className="text-base leading-relaxed text-white/75">{COMPANY_INFO.mission}</p>
            </div>

            <div className="bg-[#1D2024] p-10 lg:p-14 space-y-5">
              <div className="inline-flex items-center gap-3 text-[#F47721]">
                <Compass className="h-6 w-6" />
                <span className="font-heading text-xs font-bold uppercase tracking-[0.22em]">
                  OUR VISION
                </span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase tracking-tight">
                STRUCTURES BUILT TO ENDURE FOR GENERATIONS.
              </h2>
              <p className="text-base leading-relaxed text-white/75">{COMPANY_INFO.vision}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values & Why Choose Us */}
      <section className="bg-[#E6E6E0] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="CORE VALUES"
            heading="WHAT GUIDES EVERY SITE WE MANAGE."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div key={item.title} className="bg-[#F5F5F2] border border-[#17191C]/12 p-7">
                <span className="font-display text-xs font-bold tracking-[0.18em] text-[#F47721]">
                  VALUE 0{idx + 1}
                </span>
                <h3 className="mt-3 font-heading text-base font-extrabold uppercase tracking-[0.04em] text-[#17191C]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#55585C]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Construction Expertise: Staff, Equipment & Approved Brands */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-16">
          <SectionHeader
            eyebrow="TECHNICAL STRENGTH"
            heading="IN-HOUSE CAPACITY & APPROVED MATERIAL PARTNERS."
            supportingText="Direct control over technical manpower, heavy shuttering & guniting machinery, and manufacturer-authorized material systems."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Staff Breakdown */}
            <div className="lg:col-span-4 border border-[#17191C]/12 bg-[#F5F5F2] p-8">
              <div className="flex items-center gap-2.5 text-[#F47721] mb-6">
                <ShieldCheck className="h-5 w-5" />
                <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#17191C]">
                  Core Technical &amp; Office Staff
                </h3>
              </div>
              <div className="divide-y divide-[#17191C]/10">
                {CORE_STAFF_BREAKDOWN.map((row) => (
                  <div key={row.role} className="flex items-center justify-between py-4">
                    <span className="text-sm font-medium text-[#17191C]">{row.role}</span>
                    <span className="font-display text-xl font-bold text-[#F47721]">
                      {row.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Equipment Inventory */}
            <div className="lg:col-span-8 border border-[#17191C]/12 bg-[#F5F5F2] p-8">
              <div className="flex items-center gap-2.5 text-[#F47721] mb-6">
                <Wrench className="h-5 w-5" />
                <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#17191C]">
                  In-House Plant &amp; Equipment Inventory
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {EQUIPMENT_INVENTORY.map((eq) => (
                  <div
                    key={eq.item}
                    className="flex items-center justify-between border-b border-[#17191C]/10 py-2.5 text-sm"
                  >
                    <span className="text-[#46494E]">{eq.item}</span>
                    <span className="font-heading text-xs font-bold uppercase tracking-wider text-[#17191C]">
                      {eq.qty}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Approved Brands */}
          <div className="border border-[#17191C]/12 bg-[#17191C] p-8 sm:p-10 text-white">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#F47721] mb-6">
              Associated Material &amp; Technical Brand Partners
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {APPROVED_BRANDS.map((brand) => (
                <div key={brand.name} className="border border-white/12 bg-white/5 p-4">
                  <p className="font-heading text-sm font-bold uppercase text-white">
                    {brand.name}
                  </p>
                  <p className="mt-1 text-xs text-white/60">{brand.status}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section with Editable Placeholders */}
      <section className="bg-[#F5F5F2] py-20 lg:py-24 border-t border-[#17191C]/12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <SectionHeader
              eyebrow="LEADERSHIP & TEAM"
              heading="THE PEOPLE BEHIND THE EXECUTION."
            />
            <span className="border border-[#17191C]/20 bg-white px-3.5 py-1.5 font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#74777B]">
              Editable Team Directory
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="border border-[#17191C]/12 bg-white p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="mb-5 flex h-14 w-14 items-center justify-center bg-[#17191C] font-display text-lg font-bold text-[#F47721]">
                    {member.name
                      .split(' ')
                      .slice(0, 2)
                      .map((part) => part[0])
                      .join('')}
                  </div>
                  <h3 className="font-heading text-lg font-extrabold uppercase text-[#17191C]">
                    {member.name}
                  </h3>
                  <p className="mt-1 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#F47721]">
                    {member.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#55585C]">{member.note}</p>
                </div>

                {member.isPlaceholder && (
                  <span className="mt-6 inline-block self-start border border-[#17191C]/15 bg-[#F5F5F2] px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.14em] text-[#74777B]">
                    Placeholder Profile
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 bg-[#17191C] p-8 sm:p-10 text-white">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[#F47721] font-heading text-xs font-bold uppercase tracking-[0.18em]">
                <Check className="h-4 w-4" /> Ready to Discuss Your Project?
              </div>
              <p className="font-heading text-xl sm:text-2xl font-extrabold uppercase">
                SCHEDULE A SITE INSPECTION WITH OUR ENGINEERING TEAM.
              </p>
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
