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
    <section className="relative bg-[#17191C] pt-36 pb-20 lg:pt-44 lg:pb-24 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover opacity-30 animate-hero-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#17191C] via-[#17191C]/88 to-[#17191C]/65" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-heading uppercase tracking-[0.16em] text-white/60 mb-6">
          <Link to="/" className="hover:text-[#F47721] transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#F47721]" />
          <span className="text-white">{breadcrumbLabel}</span>
        </nav>

        <div className="inline-flex items-center gap-3 mb-4">
          <span className="h-[2px] w-8 bg-[#F47721]" />
          <span className="font-heading text-xs font-bold uppercase tracking-[0.24em] text-[#F47721]">
            {eyebrow}
          </span>
        </div>

        <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[-0.02em] leading-[1.06] text-white max-w-4xl">
          {title}
        </h1>

        <p className="mt-5 text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
};
