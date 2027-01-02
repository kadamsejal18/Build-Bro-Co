import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/siteData';
import { gsap, EASE, prefersReducedMotion } from '../utils/animations';

const renderVideoStyleSvg = (iconKey: string) => {
  const navy = '#171C3B';
  const muted = 'rgba(23,28,59,0.22)';
  const red = '#D5232A';

  switch (iconKey) {
    case 'compass':
      // Quality Craftsmanship: Caliper, spirit level & structural beam
      return (
        <svg viewBox="0 0 110 80" fill="none" className="h-16 w-24" aria-hidden="true">
          {/* Caliper */}
          <path
            d="M22 14V64M22 22H34L38 28H22M22 50H32"
            stroke={navy}
            strokeWidth="1.6"
            className="why-svg-draw"
          />
          {/* Spirit level bar */}
          <rect x="44" y="20" width="52" height="12" fill="#F4F6FA" stroke={navy} strokeWidth="1.5" className="why-svg-draw" />
          <rect x="64" y="22" width="12" height="8" stroke={red} strokeWidth="1.4" />
          <circle cx="70" cy="26" r="2" fill={red} />
          {/* Structural I-beam */}
          <path
            d="M44 48H92M44 64H92M54 48V64M82 48V64"
            stroke={navy}
            strokeWidth="1.6"
            className="why-svg-draw"
          />
          <path d="M58 56H78" stroke={red} strokeWidth="1.4" strokeDasharray="3 2" />
        </svg>
      );

    case 'layers':
      // Professional Execution: Tower crane hoisting structural module
      return (
        <svg viewBox="0 0 110 80" fill="none" className="h-16 w-24" aria-hidden="true">
          {/* Crane mast & jib */}
          <path
            d="M32 70V16M24 22H94M32 16L20 22M32 16L62 22"
            stroke={navy}
            strokeWidth="1.6"
            className="why-svg-draw"
          />
          <path d="M26 70H38" stroke={navy} strokeWidth="2" />
          {/* Hoist cable & suspended block */}
          <path d="M74 22V40" stroke={red} strokeWidth="1.5" className="why-svg-draw" />
          <rect x="60" y="40" width="28" height="20" fill="#F4F6FA" stroke={navy} strokeWidth="1.6" className="why-svg-draw" />
          <path d="M66 47H82M66 53H76" stroke={muted} strokeWidth="1.4" />
          <circle cx="74" cy="22" r="2.5" fill={red} />
        </svg>
      );

    case 'fileCheck':
      // Transparent Communication: Architectural blueprint & BOQ spec
      return (
        <svg viewBox="0 0 110 80" fill="none" className="h-16 w-24" aria-hidden="true">
          <rect x="20" y="12" width="56" height="56" fill="#F4F6FA" stroke={navy} strokeWidth="1.6" className="why-svg-draw" />
          <path d="M28 24H68M28 34H54M28 44H68M28 54H48" stroke={muted} strokeWidth="1.5" />
          {/* Callout badge */}
          <rect x="62" y="42" width="32" height="24" fill="#FFFFFF" stroke={red} strokeWidth="1.5" className="why-svg-draw" />
          <path d="M70 54L75 59L86 48" stroke={red} strokeWidth="1.8" className="why-svg-draw" />
        </svg>
      );

    case 'clock':
      // Reliable Delivery: Milestone timer & progress bar
      return (
        <svg viewBox="0 0 110 80" fill="none" className="h-16 w-24" aria-hidden="true">
          <circle cx="34" cy="38" r="18" fill="#F4F6FA" stroke={navy} strokeWidth="1.6" className="why-svg-draw" />
          <path d="M34 28V38L41 42" stroke={red} strokeWidth="1.8" strokeLinecap="round" className="why-svg-draw" />
          {/* Progress milestone bar */}
          <path d="M60 32H96" stroke={muted} strokeWidth="2" />
          <path d="M60 32H84" stroke={red} strokeWidth="2" className="why-svg-draw" />
          <circle cx="60" cy="32" r="3" fill={navy} />
          <circle cx="84" cy="32" r="3.5" fill={red} />
          <path d="M60 46H92M60 54H80" stroke={muted} strokeWidth="1.5" />
        </svg>
      );

    case 'shield':
      // Safety First: Construction hard hat & protective shield
      return (
        <svg viewBox="0 0 110 80" fill="none" className="h-16 w-24" aria-hidden="true">
          <path
            d="M26 48C26 34.7 36.7 24 50 24C63.3 24 74 34.7 74 48"
            fill="#F4F6FA"
            stroke={navy}
            strokeWidth="1.6"
            className="why-svg-draw"
          />
          <path d="M20 48H80V53H20V48Z" stroke={navy} strokeWidth="1.6" className="why-svg-draw" />
          <path d="M46 24V42H54V24" stroke={red} strokeWidth="1.6" className="why-svg-draw" />
          {/* Safety shield */}
          <path
            d="M84 22L96 26V36C96 43 90.5 48.5 84 51C77.5 48.5 72 43 72 36V26L84 22Z"
            fill="#FFFFFF"
            stroke={red}
            strokeWidth="1.5"
            className="why-svg-draw"
          />
        </svg>
      );

    case 'building':
    default:
      // Complete Solutions: Multi-storey structural frame
      return (
        <svg viewBox="0 0 110 80" fill="none" className="h-16 w-24" aria-hidden="true">
          <path d="M14 68H96" stroke={navy} strokeWidth="1.8" className="why-svg-draw" />
          <rect x="22" y="34" width="24" height="34" fill="#F4F6FA" stroke={navy} strokeWidth="1.6" className="why-svg-draw" />
          <rect x="46" y="18" width="28" height="50" fill="#FFFFFF" stroke={navy} strokeWidth="1.6" className="why-svg-draw" />
          <path d="M74 42H90V68" stroke={navy} strokeWidth="1.6" className="why-svg-draw" />
          <path d="M53 28H67M53 38H67M53 48H67" stroke={muted} strokeWidth="1.4" />
          <path d="M46 18L60 10L74 18" stroke={red} strokeWidth="1.6" className="why-svg-draw" />
        </svg>
      );
  }
};

export const WhyBuildWithUsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      });

      // 1. Header corner brackets & text reveal
      tl.from('.why-bracket', {
        scale: 0.7,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: EASE.smooth,
        clearProps: 'transform,opacity',
      })
        .from(
          '.why-eyebrow-line',
          {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.5,
            ease: EASE.smooth,
            clearProps: 'transform',
          },
          '-=0.35'
        )
        .from(
          '.why-heading',
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: EASE.cinematic,
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        )
        .from(
          '.why-intro',
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            ease: EASE.smooth,
            clearProps: 'transform,opacity',
          },
          '-=0.4'
        );

      // 2. Animated blueprint trace lines connecting cards
      const tracePaths = gsap.utils.toArray<SVGGeometryElement>('.why-trace-line');
      tracePaths.forEach((path) => {
        if (typeof path.getTotalLength === 'function') {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          tl.to(
            path,
            {
              strokeDashoffset: 0,
              duration: 1.4,
              ease: 'power2.inOut',
            },
            '-=0.3'
          );
        }
      });

      // 3. Sequential card pop-in along the trace
      tl.from(
        '.why-card',
        {
          y: 24,
          scale: 0.95,
          opacity: 0,
          duration: 0.55,
          stagger: 0.14,
          ease: EASE.smooth,
          clearProps: 'transform,opacity',
        },
        '-=1.15'
      );

      // 4. SVG illustration stroke draw-on
      const svgPaths = gsap.utils.toArray<SVGGeometryElement>('.why-svg-draw');
      svgPaths.forEach((path) => {
        if (typeof path.getTotalLength === 'function') {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 0.9,
            ease: EASE.smooth,
            scrollTrigger: {
              trigger: path.closest('.why-card') || section,
              start: 'top 84%',
              once: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#E8ECF4] py-20 lg:py-28 overflow-hidden"
    >
      {/* Subtle architectural blueprint grid background */}
      <div className="arch-grid-light absolute inset-0 pointer-events-none opacity-80" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Framed Editorial Header with Corner Brackets (from video) */}
        <div className="relative max-w-3xl p-6 sm:p-8 mb-12">
          {/* 4 Corner Crop Brackets */}
          <span className="why-bracket absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-[#D5232A]" />
          <span className="why-bracket absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-[#D5232A]" />
          <span className="why-bracket absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#D5232A]" />
          <span className="why-bracket absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#D5232A]" />

          <div className="inline-flex items-center gap-3 mb-4">
            <span className="why-eyebrow-line h-[2px] w-8 bg-[#D5232A]" />
            <span className="font-heading text-xs font-bold uppercase tracking-[0.24em] text-[#D5232A]">
              OUR ADVANTAGE
            </span>
          </div>

          <h2 className="why-heading font-heading text-3xl sm:text-5xl font-black uppercase tracking-[-0.025em] leading-[1.06] text-[#171C3B]">
            WHY BUILD WITH US?
          </h2>

          <p className="why-intro mt-4 text-base sm:text-lg leading-relaxed text-[#41495E] max-w-2xl">
            Every structure demands disciplined planning, verified materials, and accountable site supervision.
          </p>
        </div>

        {/* Connected 3x2 Architectural Grid with Animated Blueprint Trace */}
        <div className="relative">
          {/* Desktop SVG Trace Line connecting cards 01 -> 06 */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 520"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none hidden lg:block absolute inset-0 h-full w-full z-0"
          >
            <path
              d="M 180 130 L 600 130 L 1020 130 L 1020 390 L 600 390 L 180 390"
              stroke="#D5232A"
              strokeOpacity="0.28"
              strokeWidth="1.5"
              className="why-trace-line"
            />
            <circle cx="180" cy="130" r="4" fill="#D5232A" fillOpacity="0.5" />
            <circle cx="600" cy="130" r="4" fill="#D5232A" fillOpacity="0.5" />
            <circle cx="1020" cy="130" r="4" fill="#D5232A" fillOpacity="0.5" />
            <circle cx="1020" cy="390" r="4" fill="#D5232A" fillOpacity="0.5" />
            <circle cx="600" cy="390" r="4" fill="#D5232A" fillOpacity="0.5" />
            <circle cx="180" cy="390" r="4" fill="#D5232A" fillOpacity="0.5" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <article
                key={item.title}
                className="why-card group relative bg-white border border-[#171C3B]/14 p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D5232A] hover:shadow-xl hover:shadow-[#171C3B]/10"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    {renderVideoStyleSvg(item.icon)}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-xs font-bold tracking-[0.18em] text-[#626B80] group-hover:text-[#D5232A] transition-colors">
                      0{idx + 1}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#171C3B]/30 transition-all duration-300 group-hover:text-[#D5232A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                <h3 className="font-heading text-base font-extrabold uppercase tracking-[0.04em] text-[#171C3B]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5164]">
                  {item.description}
                </p>

                <div className="mt-6 h-[2px] w-6 bg-[#171C3B]/15 transition-all duration-300 group-hover:w-full group-hover:bg-[#D5232A]" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
