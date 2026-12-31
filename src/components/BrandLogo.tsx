import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'light', compact = false }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#17191C]';
  const subColor = variant === 'light' ? 'text-white/65' : 'text-[#74777B]';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Geometric Structural Mark */}
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center bg-[#17191C] border border-white/15">
        <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M5 7H20V14H12V22H20V29H5V7Z" fill="#F5F5F2" />
          <rect x="22" y="7" width="9" height="9" fill="#F47721" />
          <rect x="22" y="20" width="9" height="9" fill="#74777B" />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg md:text-xl font-black tracking-[0.08em] uppercase ${textColor}`}
        >
          BUILD BRO <span className="text-[#F47721]">CO.</span>
        </span>
        {!compact && (
          <span className={`text-[10px] font-medium uppercase tracking-[0.22em] mt-1 ${subColor}`}>
            Engineers &amp; Contractors
          </span>
        )}
      </div>
    </div>
  );
};
