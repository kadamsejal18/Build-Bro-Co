
import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  compact = false,
}) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#17191C]';
  const subColor = variant === 'light' ? 'text-white/65' : 'text-[#74777B]';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Brand Logo Image */}
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center bg-white p-1">
        <img
          src="/images/image.png"
          alt="Build Bro Co. logo"
          className="h-full w-full object-contain"
        />
      </div>

      {/* Brand Name */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg md:text-xl font-black tracking-[0.08em] uppercase ${textColor}`}
        >
          BUILD BRO <span className="text-[#F47721]">CO.</span>
        </span>

        {!compact && (
          <span
            className={`text-[10px] font-medium uppercase tracking-[0.22em] mt-1 ${subColor}`}
          >
            Engineers &amp; Contractors
          </span>
        )}
      </div>
    </div>
  );
};
