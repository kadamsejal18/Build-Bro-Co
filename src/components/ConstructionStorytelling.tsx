import React, { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../utils/animations';
import { SectionHeader } from './SectionHeader';

const STORY_STAGES = [
  {
    step: '01',
    phase: 'Foundation & Substructure',
    title: 'Precision Groundwork',
    description:
      'Geotechnical surveying, deep piling, and reinforced concrete footings engineered to anchor decades of structural load.',
    image: '/images/intro-site.jpg',
    metric: '100% Load-Tested',
  },
  {
    step: '02',
    phase: 'Structural Frame',
    title: 'Steel & Concrete Core',
    description:
      'High-grade structural steel erection, post-tensioned slabs, and laser-aligned formwork rising floor by floor.',
    image: '/images/service-civil.jpg',
    metric: '±2mm Tolerance',
  },
  {
    step: '03',
    phase: 'Building Envelope',
    title: 'Facade & MEP Systems',
    description:
      'Architectural glazing, thermal insulation, and integrated mechanical, electrical, and plumbing networks.',
    image: '/images/hero-construction.jpg',
    metric: 'IS-Code Certified',
  },
  {
    step: '04',
    phase: 'Completed Structure',
    title: 'Turnkey Handover',
    description:
      'Interior fit-outs, rigorous QA/QC commissioning, and final architectural detailing ready for occupancy.',
    image: '/images/project-tower.jpg',
    metric: 'On-Schedule Delivery',
  },
];

export const ConstructionStorytelling: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const stepEls = gsap.utils.toArray<HTMLElement>('.story-stage-card');

      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 55%',
              end: 'bottom 65%',
              scrub: 0.4,
            },
          }
        );
      }

      stepEls.forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#17191C] py-20 lg:py-28 text-white overflow-hidden"
    >
      <div className="arch-grid-dark absolute inset-0 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="FROM FOUNDATION TO COMPLETION"
          heading="ANATOMY OF A BUILD."
          theme="dark"
        />
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75">
          Scroll through the four core structural phases that transform raw land into enduring architectural landmarks.
        </p>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Scroll-driven stage list with vertical orange progress line */}
          <div className="lg:col-span-5 relative pl-7 sm:pl-9">
            {/* Background track */}
            <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-white/10" />
            {/* Animated orange progress */}
            <div
              ref={progressBarRef}
              className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#F47721] origin-top"
            />

            <div className="space-y-8">
              {STORY_STAGES.map((stage, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`story-stage-card w-full text-left transition-all duration-300 border p-6 ${
                      isActive
                        ? 'border-[#F47721] bg-[#22252A] shadow-lg shadow-black/30'
                        : 'border-white/10 bg-[#1B1D21]/70 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#F47721]">
                        STAGE {stage.step} — {stage.phase}
                      </span>
                      <span className="text-[11px] font-heading uppercase tracking-wider text-white/55">
                        {stage.metric}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg sm:text-xl font-extrabold uppercase tracking-tight text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">
                      {stage.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky architectural image sequence */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className="relative aspect-[16/11] w-full overflow-hidden border border-white/15 bg-[#22252A]">
              {STORY_STAGES.map((stage, idx) => (
                <img
                  key={stage.step}
                  src={stage.image}
                  alt={`${stage.title} — ${stage.phase}`}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                    activeIndex === idx
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-105 pointer-events-none'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#17191C]/85 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                <div>
                  <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#F47721]">
                    STAGE {STORY_STAGES[activeIndex].step}
                  </span>
                  <p className="mt-1 font-heading text-xl sm:text-2xl font-black uppercase text-white">
                    {STORY_STAGES[activeIndex].title}
                  </p>
                </div>
                <span className="hidden sm:inline-block border border-white/25 bg-[#17191C]/80 px-3 py-1.5 text-[11px] font-heading font-bold uppercase tracking-[0.16em] text-white">
                  {STORY_STAGES[activeIndex].metric}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
