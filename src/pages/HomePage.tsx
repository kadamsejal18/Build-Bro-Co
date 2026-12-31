import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Clock,
  Compass,
  FileCheck2,
  Layers,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { QuoteSection } from '../components/QuoteSection';
import { ConstructionStorytelling } from '../components/ConstructionStorytelling';
import { gsap, EASE, prefersReducedMotion, animateStatCounter } from '../utils/animations';
import {
  COMPANY_METRICS,
  PROCESS_STEPS,
  PROJECT_CATEGORIES,
} from '../data/homeHelpers';
import {
  PROJECTS,
  ProjectCategory,
  SERVICES,
  TESTIMONIALS,
  WHY_CHOOSE_ITEMS,
} from '../data/siteData';

const WHY_ICONS: Record<string, React.ReactNode> = {
  compass: <Compass className="h-6 w-6 stroke-[1.5]" />,
  layers: <Layers className="h-6 w-6 stroke-[1.5]" />,
  fileCheck: <FileCheck2 className="h-6 w-6 stroke-[1.5]" />,
  clock: <Clock className="h-6 w-6 stroke-[1.5]" />,
  shield: <ShieldCheck className="h-6 w-6 stroke-[1.5]" />,
  building: <Building2 className="h-6 w-6 stroke-[1.5]" />,
};

export const HomePage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All Projects' | ProjectCategory>(
    'All Projects'
  );
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!mainRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // 1. Hero staggered entrance
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: EASE.cinematic,
        clearProps: 'transform,opacity',
      });

      // 2. Scroll-triggered section reveals
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: EASE.smooth,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // 3. Subtle parallax on large architectural photos
      gsap.utils.toArray<HTMLElement>('.gsap-parallax').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // 4. Stat counters
      gsap.utils.toArray<HTMLElement>('.stat-counter').forEach((el) => {
        const raw = el.dataset.value || '';
        const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
        if (match) {
          const num = parseFloat(match[1]);
          const suffix = match[2] || '';
          animateStatCounter(el, num, suffix);
        }
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const filteredProjects =
    activeCategory === 'All Projects'
      ? PROJECTS.slice(0, 6)
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <main ref={mainRef}>
      {/* SECTION 2 — HERO BANNER */}
      <section className="relative min-h-screen flex items-center bg-[#17191C] overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img
            src="/images/hero-construction.jpg"
            alt="Large modern high-rise construction project and tower crane"
            className="h-full w-full object-cover object-center animate-hero-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#17191C]/92 via-[#17191C]/78 to-[#17191C]/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17191C] via-transparent to-[#17191C]/45" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-10 py-20 lg:py-28">
          <div className="max-w-4xl">
            <div className="hero-stagger inline-flex items-center gap-3 mb-6">
              <span className="h-[2px] w-9 bg-[#F47721]" />
              <p className="font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.26em] text-[#F47721]">
                BUILDING THE FUTURE. ENGINEERING EXCELLENCE.
              </p>
            </div>

            <h1 className="hero-stagger font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-black uppercase tracking-[-0.025em] leading-[1.03] text-white">
              WE BUILD MORE THAN STRUCTURES.{' '}
              <span className="text-[#F47721]">WE BUILD TRUST.</span>
            </h1>

            <p className="hero-stagger mt-7 max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed text-white/80">
              From residential developments to commercial spaces and large-scale infrastructure,
              BUILD BRO CO. delivers construction solutions built around quality, precision and
              reliability.
            </p>

            <div className="hero-stagger mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-3 bg-[#F47721] px-8 py-4 text-xs sm:text-sm font-heading font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#DC6412]"
              >
                EXPLORE OUR PROJECTS
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="#quote-form"
                className="inline-flex items-center justify-center gap-3 border border-white/35 bg-white/5 px-8 py-4 text-xs sm:text-sm font-heading font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-colors hover:border-[#F47721] hover:bg-[#F47721]/10"
              >
                START YOUR PROJECT
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Subtle Bottom Scroll Indicator */}
        <a
          href="#company-intro"
          aria-label="Scroll to Company Introduction"
          className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-white/60 hover:text-[#F47721] transition-colors"
        >
          <span className="font-heading text-[10px] font-bold uppercase tracking-[0.26em]">
            Scroll
          </span>
          <span className="h-8 w-[1px] bg-gradient-to-b from-[#F47721] to-transparent" />
        </a>
      </section>

      {/* SECTION 3 — COMPANY INTRODUCTION */}
      <section id="company-intro" className="bg-[#F5F5F2] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left Asymmetrical Large Photograph */}
            <div className="lg:col-span-7 relative">
              <div className="relative overflow-hidden border border-[#17191C]/10 bg-[#17191C]">
                <img
                  src="/images/intro-site.jpg"
                  alt="Active construction site with civil engineering crane and site team"
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 bg-[#17191C] text-white px-6 py-5 border-l-4 border-[#F47721] shadow-xl">
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#F47721]">
                  BUILD BRO CO.
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-white/90">
                  Engineers &amp; General Contractors
                </p>
              </div>
            </div>

            {/* Right Editorial Content */}
            <div className="lg:col-span-5 space-y-7 pt-2 lg:pt-0">
              <SectionHeader
                eyebrow="WHO WE ARE"
                heading="BUILT ON EXPERIENCE. DRIVEN BY EXCELLENCE."
              />

              <p className="text-base leading-relaxed text-[#46494E]">
                BUILD BRO CO. is a full-service construction contractor committed to transforming
                ideas into strong, functional and lasting structures. We bring together planning,
                engineering, construction and finishing expertise to deliver projects with
                attention to quality and detail.
              </p>

              <ul className="space-y-3.5 border-t border-[#17191C]/12 pt-6">
                {[
                  'Quality Without Compromise',
                  'Reliable Project Execution',
                  'End-to-End Construction Solutions',
                ].map((highlight) => (
                  <li key={highlight} className="flex items-center gap-3.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#F47721] text-white">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                    <span className="font-heading text-sm font-bold uppercase tracking-[0.06em] text-[#17191C]">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-3 bg-[#17191C] px-7 py-4 text-xs font-heading font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#F47721]"
                >
                  DISCOVER OUR COMPANY
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — OUR SERVICES */}
      <section className="bg-[#17191C] arch-grid-dark py-20 lg:py-28 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <SectionHeader
              theme="dark"
              eyebrow="WHAT WE DO"
              heading="COMPLETE CONSTRUCTION SOLUTIONS. ONE RELIABLE PARTNER."
              supportingText="From the foundation to the final finish, we handle projects across multiple construction sectors."
            />
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-2.5 border border-white/25 px-6 py-3.5 text-xs font-heading font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#F47721] hover:text-[#F47721]"
            >
              ALL SERVICES
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/12 border border-white/12">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                to={`/services#${service.slug}`}
                className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden bg-[#17191C] p-7"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17191C] via-[#17191C]/80 to-[#17191C]/25" />
                <div className="absolute top-0 left-0 h-[3px] w-0 bg-[#F47721] transition-all duration-300 group-hover:w-full" />

                <div className="relative z-10 space-y-3">
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-[#F47721]">
                    {service.number}
                  </span>
                  <h3 className="font-heading text-lg font-extrabold uppercase tracking-[0.02em] leading-snug text-white">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/75">
                    {service.shortDescription}
                  </p>
                  <div className="pt-2 inline-flex items-center gap-2 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-white/90 transition-colors group-hover:text-[#F47721]">
                    <span>Explore Service</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — WHY CHOOSE BUILD BRO CO. */}
      <section className="bg-[#E6E6E0] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-14">
            <SectionHeader
              eyebrow="OUR ADVANTAGE"
              heading="WHY BUILD WITH US?"
              supportingText="Every structure demands disciplined planning, verified materials, and accountable site supervision."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className="group bg-[#F5F5F2] border border-[#17191C]/12 p-8 transition-colors hover:border-[#F47721]"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex h-12 w-12 items-center justify-center border border-[#17191C]/15 bg-white text-[#17191C] transition-colors group-hover:border-[#F47721] group-hover:text-[#F47721]">
                    {WHY_ICONS[item.icon]}
                  </div>
                  <span className="font-display text-xs font-bold tracking-[0.18em] text-[#74777B]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-heading text-base font-extrabold uppercase tracking-[0.04em] text-[#17191C]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#55585C]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — FEATURED PROJECTS */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
            <SectionHeader
              eyebrow="OUR PORTFOLIO"
              heading="PROJECTS THAT SPEAK FOR THEMSELVES."
              supportingText="Completed and active works across Mumbai, Thane, Khopoli, and Ratnagiri, alongside clearly labeled sector showcase samples."
            />
            <Link
              to="/projects"
              className="inline-flex shrink-0 items-center gap-2.5 bg-[#17191C] px-7 py-4 text-xs font-heading font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#F47721]"
            >
              VIEW ALL PROJECTS
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Category Filter Bar */}
          <div
            className="flex flex-wrap gap-2 border-y border-[#17191C]/12 py-4 mb-10"
            role="tablist"
            aria-label="Project categories"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs font-heading font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#F47721] text-white'
                      : 'bg-[#F5F5F2] text-[#17191C] hover:bg-[#17191C] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Editorial Asymmetrical Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {filteredProjects.map((project, index) => {
              const isWide =
                activeCategory === 'All Projects' ? index < 2 : filteredProjects.length === 1;
              return (
                <article
                  key={project.id}
                  className={`group flex flex-col border border-[#17191C]/12 bg-[#F5F5F2] overflow-hidden ${
                    isWide ? 'lg:col-span-6' : 'lg:col-span-4'
                  }`}
                >
                  <Link
                    to={`/projects/${project.slug}`}
                    className="relative overflow-hidden bg-[#17191C] block"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                      }`}
                    />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="bg-[#17191C]/90 px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                        {project.category}
                      </span>
                      <span
                        className={`px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.16em] ${
                          project.isSample
                            ? 'bg-[#F47721] text-white'
                            : 'bg-white text-[#17191C]'
                        }`}
                      >
                        {project.isSample ? 'Sample Project' : project.status}
                      </span>
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-[#74777B] mb-2">
                        <MapPin className="h-3.5 w-3.5 text-[#F47721]" />
                        <span>{project.location}</span>
                      </div>
                      <h3 className="font-heading text-lg font-extrabold uppercase tracking-[0.02em] text-[#17191C] group-hover:text-[#F47721] transition-colors">
                        <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#55585C]">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#17191C]/10">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#17191C] transition-colors hover:text-[#F47721]"
                      >
                        View Project Details
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6.5 — CONSTRUCTION STORYTELLING */}
      <ConstructionStorytelling />

      {/* SECTION 7 — OUR CONSTRUCTION PROCESS */}
      <section className="bg-[#17191C] py-20 lg:py-28 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
            <SectionHeader
              theme="dark"
              eyebrow="OUR METHODOLOGY"
              heading="FROM FIRST IDEA TO FINAL HANDOVER."
              supportingText="Six disciplined phases keep scope, cost, safety, and quality aligned from initial brief to completion."
            />
            <Link
              to="/process"
              className="inline-flex shrink-0 items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#F47721] hover:text-white transition-colors"
            >
              DETAILED WORKFLOW
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-5">
            {PROCESS_STEPS.map((item, index) => (
              <div key={item.step} className="relative flex flex-col">
                {/* Connecting horizontal hairline on desktop */}
                <div className="flex items-center mb-6">
                  <span className="font-display text-3xl font-bold text-[#F47721] leading-none">
                    {item.step}
                  </span>
                  {index < PROCESS_STEPS.length - 1 && (
                    <span className="hidden lg:block ml-4 h-[1px] flex-1 bg-white/20" />
                  )}
                </div>
                <div className="border-t border-white/15 pt-5">
                  <h3 className="font-heading text-sm font-extrabold uppercase tracking-[0.06em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/65">{item.shortDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 — BRAND STATEMENT */}
      <section className="relative bg-[#17191C] py-28 lg:py-36 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/brand-statement.jpg"
            alt="Architectural concrete structure and geometric facade"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-[#17191C]/72" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 text-center">
          <div className="mx-auto mb-8 h-1 w-16 bg-[#F47721]" />
          <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[-0.02em] leading-[1.08] text-white">
            STRONG FOUNDATIONS. SMART ENGINEERING. LASTING RESULTS.
          </h2>
          <p className="mt-6 font-heading text-xs font-bold uppercase tracking-[0.26em] text-white/65">
            BUILD BRO CO. &bull; ENGINEERS &amp; CONTRACTORS
          </p>
        </div>
      </section>

      {/* SECTION 9 — COMPANY HIGHLIGHTS */}
      <section className="bg-[#F5F5F2] border-b border-[#17191C]/12 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#17191C]/12 border border-[#17191C]/12 bg-white">
            {COMPANY_METRICS.map((metric) => (
              <div key={metric.label} className="gsap-reveal p-8 sm:p-10 text-left">
                <p
                  className="stat-counter font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#17191C]"
                  data-value={metric.value}
                >
                  {metric.value}
                </p>
                <div className="mt-3 h-[2px] w-8 bg-[#F47721]" />
                <p className="mt-3 font-heading text-xs sm:text-sm font-extrabold uppercase tracking-[0.1em] text-[#17191C]">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-[#74777B]">{metric.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — TESTIMONIALS */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <SectionHeader
              eyebrow="CLIENT PERSPECTIVE"
              heading="WHAT OUR CLIENTS SAY"
            />
            <span className="inline-block border border-[#17191C]/20 bg-[#F5F5F2] px-3.5 py-1.5 font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-[#74777B]">
              Sample Content — Replace With Verified Feedback
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between border border-[#17191C]/12 bg-[#F5F5F2] p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#F47721]">
                      {item.projectType}
                    </span>
                    {item.isSample && (
                      <span className="border border-[#17191C]/15 px-2 py-0.5 text-[10px] font-heading font-semibold uppercase tracking-[0.12em] text-[#74777B]">
                        Sample
                      </span>
                    )}
                  </div>
                  <p className="text-base leading-relaxed text-[#17191C]">{item.quote}</p>
                </div>

                <footer className="mt-8 pt-5 border-t border-[#17191C]/12">
                  <p className="font-heading text-xs font-extrabold uppercase tracking-[0.08em] text-[#17191C]">
                    {item.clientName}
                  </p>
                  <p className="mt-1 text-xs text-[#74777B]">{item.roleOrOrg}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 — CONTACT / GET A QUOTE */}
      <QuoteSection id="quote-form" />
    </main>
  );
};
