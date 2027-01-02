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
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [heroActive, setHeroActive] = useState(false);
  const [reduceMotion] = useState(() => prefersReducedMotion());
  const mainRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || reduceMotion || !heroRef.current) return;
    const section = heroRef.current;
    const rect = section.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      section.style.setProperty('--mx', `${x}px`);
      section.style.setProperty('--my', `${y}px`);
      if (!heroActive) setHeroActive(true);
    });
  };

  const handleHeroPointerLeave = () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    setHeroActive(false);
  };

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
      {/* SECTION 2 — HERO BANNER (noveldigital.pro editorial curve style with video & cursor spotlight) */}
      <section
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative min-h-[92svh] lg:min-h-[94svh] flex items-center bg-[#141937] overflow-hidden pt-28 pb-24 lg:pt-32 lg:pb-28"
      >
        {/* Background Video with Poster Fallback */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-construction.jpg"
            alt="Large modern high-rise construction project and tower crane"
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
              videoReady && !videoError && !reduceMotion ? 'opacity-0' : 'opacity-100 animate-hero-zoom'
            }`}
          />
          {!reduceMotion && !videoError && (
            <video
              src="/videos/hero.mp4"
              poster="/images/hero-construction.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              onCanPlay={() => setVideoReady(true)}
              onError={() => setVideoError(true)}
              className={`h-full w-full object-cover object-center transition-opacity duration-700 ${
                videoReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {/* Subtle permanent navy tint so text always stays legible */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#141937]/58 via-[#141937]/34 to-[#141937]/16" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141937]/65 via-transparent to-[#141937]/30" />

          {/* Upper mood scrim — fades smoothly on hover to reveal radial clear spotlight */}
          <div
            className={`absolute inset-0 bg-gradient-to-r from-[#141937]/72 via-[#141937]/62 to-[#141937]/42 transition-opacity duration-500 ease-out pointer-events-none ${
              heroActive ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <div
            className={`hero-cursor-fx hero-spotlight-mask absolute inset-0 bg-gradient-to-r from-[#141937]/72 via-[#141937]/62 to-[#141937]/42 transition-opacity duration-500 ease-out pointer-events-none ${
              heroActive ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Ambient cursor glow halo */}
          <div
            aria-hidden="true"
            className={`hero-cursor-fx pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out ${
              heroActive ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background:
                'radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), rgba(236, 93, 100, 0.14), rgba(255, 255, 255, 0.06) 45%, transparent 75%)',
            }}
          />
        </div>

        {/* Main Left-Aligned Editorial Hero Content */}
        <div className="relative z-20 mx-auto max-w-[1440px] w-full px-5 sm:px-8 lg:px-14 xl:px-16">
          <div className="max-w-3xl">
            <h1 className="hero-stagger font-heading text-[40px] sm:text-6xl lg:text-[72px] xl:text-[78px] font-semibold tracking-[-0.03em] leading-[1.04] text-white">
              We build more
              <span className="block italic font-medium text-[#EC5D64]">
                than structures.
              </span>
              <span className="block">We build trust.</span>
            </h1>

            <p className="hero-stagger mt-7 max-w-lg text-base sm:text-[17px] leading-[1.65] text-white/82">
              From residential developments to commercial spaces and large-scale infrastructure,
              BUILD BRO CO. delivers construction solutions built around quality, precision and
              reliability.
            </p>

            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              {/* Primary White Pill CTA (matches reference) */}
              <Link
                to="/services"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#141937] shadow-lg shadow-black/20 transition-all duration-200 hover:bg-[#F4F6FA] hover:shadow-xl"
              >
                <span>Explore services</span>
                <span className="flex h-2 w-2 rounded-full bg-[#C8232C] transition-transform duration-200 group-hover:scale-150" />
              </Link>

              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/8 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white/70 hover:bg-white/15"
              >
                <span>Our projects</span>
                <ArrowUpRight className="h-4 w-4 text-[#EC5D64]" />
              </Link>
            </div>
          </div>
        </div>

        {/* Signature Sweeping Curved White Corner (flows seamlessly into #F4F6FA below) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 460"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[170px] sm:h-[250px] lg:h-[340px] w-full"
        >
          {/* Outer soft blush-crimson & slate arc hugging the sweep */}
          <path
            d="M0 460 L920 460 C1210 460 1370 310 1440 15 L1440 460 Z"
            fill="#F4DCE0"
            fillOpacity="0.96"
          />
          {/* Inner porcelain white sweep connecting directly to Section 3 bg-[#F4F6FA] */}
          <path
            d="M0 460 L1055 460 C1285 460 1390 345 1440 120 L1440 460 Z"
            fill="#F4F6FA"
          />
        </svg>
      </section>

      {/* SECTION 3 — COMPANY INTRODUCTION */}
      <section id="company-intro" className="bg-[#F4F6FA] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left Asymmetrical Large Photograph */}
            <div className="lg:col-span-7 relative">
              <div className="relative overflow-hidden rounded-2xl border border-[#141937]/10 bg-[#141937] shadow-xl shadow-[#141937]/10">
                <img
                  src="/images/intro-site.jpg"
                  alt="Active construction site with civil engineering crane and site team"
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 rounded-xl bg-[#141937] text-white px-6 py-5 border-l-4 border-[#C8232C] shadow-xl">
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#EC5D64]">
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

              <p className="text-base leading-relaxed text-[#41495E]">
                BUILD BRO CO. is a full-service construction contractor committed to transforming
                ideas into strong, functional and lasting structures. We bring together planning,
                engineering, construction and finishing expertise to deliver projects with
                attention to quality and detail.
              </p>

              <ul className="space-y-3.5 border-t border-[#141937]/12 pt-6">
                {[
                  'Quality Without Compromise',
                  'Reliable Project Execution',
                  'End-to-End Construction Solutions',
                ].map((highlight) => (
                  <li key={highlight} className="flex items-center gap-3.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#C8232C] text-white">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                    <span className="font-heading text-sm font-bold uppercase tracking-[0.06em] text-[#141937]">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-3 bg-[#141937] px-7 py-4 text-xs font-heading font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#C8232C]"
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
      <section className="bg-[#141937] arch-grid-dark py-20 lg:py-28 text-white">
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
              className="inline-flex shrink-0 items-center gap-2.5 border border-white/25 px-6 py-3.5 text-xs font-heading font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#C8232C] hover:text-[#C8232C]"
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
                className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden bg-[#141937] p-7"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141937] via-[#141937]/80 to-[#141937]/25" />
                <div className="absolute top-0 left-0 h-[3px] w-0 bg-[#C8232C] transition-all duration-300 group-hover:w-full" />

                <div className="relative z-10 space-y-3">
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-[#EC5D64]">
                    {service.number}
                  </span>
                  <h3 className="font-heading text-lg font-extrabold uppercase tracking-[0.02em] leading-snug text-white">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/75">
                    {service.shortDescription}
                  </p>
                  <div className="pt-2 inline-flex items-center gap-2 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-white/90 transition-colors group-hover:text-[#EC5D64]">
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
      <section className="bg-[#E8ECF4] py-20 lg:py-28">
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
                className="group bg-[#F4F6FA] border border-[#141937]/12 p-8 transition-colors hover:border-[#C8232C]"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex h-12 w-12 items-center justify-center border border-[#141937]/15 bg-white text-[#141937] transition-colors group-hover:border-[#C8232C] group-hover:text-[#C8232C]">
                    {WHY_ICONS[item.icon]}
                  </div>
                  <span className="font-display text-xs font-bold tracking-[0.18em] text-[#626B80]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-heading text-base font-extrabold uppercase tracking-[0.04em] text-[#141937]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5164]">{item.description}</p>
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
              className="inline-flex shrink-0 items-center gap-2.5 bg-[#141937] px-7 py-4 text-xs font-heading font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#C8232C]"
            >
              VIEW ALL PROJECTS
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Category Filter Bar */}
          <div
            className="flex flex-wrap gap-2 border-y border-[#141937]/12 py-4 mb-10"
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
                      ? 'bg-[#C8232C] text-white'
                      : 'bg-[#F4F6FA] text-[#141937] hover:bg-[#141937] hover:text-white'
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
                  className={`group flex flex-col border border-[#141937]/12 bg-[#F4F6FA] overflow-hidden ${
                    isWide ? 'lg:col-span-6' : 'lg:col-span-4'
                  }`}
                >
                  <Link
                    to={`/projects/${project.slug}`}
                    className="relative overflow-hidden bg-[#141937] block"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                      }`}
                    />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="bg-[#141937]/90 px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                        {project.category}
                      </span>
                      <span
                        className={`px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.16em] ${
                          project.isSample
                            ? 'bg-[#C8232C] text-white'
                            : 'bg-white text-[#141937]'
                        }`}
                      >
                        {project.isSample ? 'Sample Project' : project.status}
                      </span>
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-[#626B80] mb-2">
                        <MapPin className="h-3.5 w-3.5 text-[#C8232C]" />
                        <span>{project.location}</span>
                      </div>
                      <h3 className="font-heading text-lg font-extrabold uppercase tracking-[0.02em] text-[#141937] group-hover:text-[#C8232C] transition-colors">
                        <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4A5164]">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#141937]/10">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#141937] transition-colors hover:text-[#C8232C]"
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
      <section className="bg-[#141937] py-20 lg:py-28 text-white">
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
              className="inline-flex shrink-0 items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-[#EC5D64] hover:text-white transition-colors"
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
                  <span className="font-display text-3xl font-bold text-[#EC5D64] leading-none">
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
      <section className="relative bg-[#141937] py-28 lg:py-36 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/brand-statement.jpg"
            alt="Architectural concrete structure and geometric facade"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-[#141937]/72" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 text-center">
          <div className="mx-auto mb-8 h-1 w-16 bg-[#C8232C]" />
          <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[-0.02em] leading-[1.08] text-white">
            STRONG FOUNDATIONS. SMART ENGINEERING. LASTING RESULTS.
          </h2>
          <p className="mt-6 font-heading text-xs font-bold uppercase tracking-[0.26em] text-white/65">
            BUILD BRO CO. &bull; ENGINEERS &amp; CONTRACTORS
          </p>
        </div>
      </section>

      {/* SECTION 9 — COMPANY HIGHLIGHTS */}
      <section className="bg-[#F4F6FA] border-b border-[#141937]/12 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#141937]/12 border border-[#141937]/12 bg-white">
            {COMPANY_METRICS.map((metric) => (
              <div key={metric.label} className="gsap-reveal p-8 sm:p-10 text-left">
                <p
                  className="stat-counter font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#141937]"
                  data-value={metric.value}
                >
                  {metric.value}
                </p>
                <div className="mt-3 h-[2px] w-8 bg-[#C8232C]" />
                <p className="mt-3 font-heading text-xs sm:text-sm font-extrabold uppercase tracking-[0.1em] text-[#141937]">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-[#626B80]">{metric.note}</p>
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
            <span className="inline-block border border-[#141937]/20 bg-[#F4F6FA] px-3.5 py-1.5 font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-[#626B80]">
              Sample Content — Replace With Verified Feedback
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between border border-[#141937]/12 bg-[#F4F6FA] p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#C8232C]">
                      {item.projectType}
                    </span>
                    {item.isSample && (
                      <span className="border border-[#141937]/15 px-2 py-0.5 text-[10px] font-heading font-semibold uppercase tracking-[0.12em] text-[#626B80]">
                        Sample
                      </span>
                    )}
                  </div>
                  <p className="text-base leading-relaxed text-[#141937]">{item.quote}</p>
                </div>

                <footer className="mt-8 pt-5 border-t border-[#141937]/12">
                  <p className="font-heading text-xs font-extrabold uppercase tracking-[0.08em] text-[#141937]">
                    {item.clientName}
                  </p>
                  <p className="mt-1 text-xs text-[#626B80]">{item.roleOrOrg}</p>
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
