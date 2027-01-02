import React from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  heading: string;
  supportingText?: string;
  theme?: 'light' | 'dark';
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  heading,
  supportingText,
  theme = 'light',
  align = 'left',
}) => {
  const isDark = theme === 'dark';
  const alignClasses = align === 'center' ? 'mx-auto text-center items-center' : 'items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignClasses}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-3 mb-4">
          <span className={`h-[2px] w-7 ${isDark ? 'bg-[#E3464F]' : 'bg-[#C8232C]'}`} />
          <span
            className={`font-heading text-xs font-bold uppercase tracking-[0.22em] ${
              isDark ? 'text-[#EC5D64]' : 'text-[#C8232C]'
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={`font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold uppercase tracking-[-0.02em] leading-[1.1] ${
          isDark ? 'text-white' : 'text-[#141937]'
        }`}
      >
        {heading}
      </h2>
      {supportingText && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed max-w-2xl ${
            isDark ? 'text-white/70' : 'text-[#4A5164]'
          }`}
        >
          {supportingText}
        </p>
      )}
    </div>
  );
};
