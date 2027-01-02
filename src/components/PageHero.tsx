import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  breadcrumbLabel: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  description,
  image,
  breadcrumbLabel,
}) => {
  return (
    <section className="relative bg-[#141937] pt-36 pb-24 lg:pt-44 lg:pb-28 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover opacity-30 animate-hero-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141937]/95 via-[#141937]/82 to-[#141937]/55" />
        <div className="absolute inset-0 arch-grid-hero pointer-events-none opacity-60" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-heading uppercase tracking-[0.16em] text-white/60 mb-6">
          <Link to="/" className="hover:text-[#EC5D64] transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#EC5D64]" />
          <span className="text-white">{breadcrumbLabel}</span>
        </nav>

        <div className="inline-flex items-center gap-3 mb-4">
          <span className="h-[2px] w-8 bg-[#E3464F]" />
          <span className="font-heading text-xs font-bold uppercase tracking-[0.24em] text-[#EC5D64]">
            {eyebrow}
          </span>
        </div>

        <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.025em] leading-[1.06] text-white max-w-4xl">
          {title}
        </h1>

        <p className="mt-5 text-base sm:text-lg text-white/78 max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>

      {/* Subtle echoing bottom-right curve */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-12 sm:h-16 lg:h-20 w-full"
      >
        <path
          d="M0 120 C680 120 1120 105 1440 0 L1440 120 Z"
          fill="#F4F6FA"
        />
      </svg>
    </section>
  );
};
