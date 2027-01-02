
import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  compact = false,
}) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#141937]';
  const subColor = variant === 'light' ? 'text-white/65' : 'text-[#626B80]';
  const accentColor = variant === 'light' ? 'text-[#EC5D64]' : 'text-[#C8232C]';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Brand Logo Image */}
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center bg-white p-0.5">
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
          BUILD BRO <span className={accentColor}>CO.</span>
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
