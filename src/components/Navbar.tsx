import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Process', to: '/process' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'lg:pt-2' : 'lg:pt-4'
      }`}
    >
      {/* Desktop Floating Split-Bar Navbar (noveldigital.pro style) */}
      <div className="mx-auto max-w-[1440px] lg:px-6 xl:px-10">
        <div
          className={`flex h-20 lg:h-[68px] items-center justify-between bg-white border-b lg:border border-[#141937]/10 lg:rounded-xl overflow-hidden transition-shadow duration-300 ${
            scrolled
              ? 'shadow-[0_14px_38px_rgba(20,25,55,0.16)]'
              : 'shadow-[0_10px_30px_rgba(20,25,55,0.12)]'
          }`}
        >
          {/* Left: Pure White Logo Container */}
          <Link
            to="/"
            aria-label="BUILD BRO CO. Home"
            className="flex h-full shrink-0 items-center bg-white px-5 sm:px-6 lg:border-r lg:border-[#141937]/10"
          >
            <BrandLogo variant="dark" />
          </Link>

          {/* Center: Clean Horizontal Nav Links */}
          <nav
            className="hidden lg:flex flex-1 items-center justify-center gap-6 xl:gap-8 px-6"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `group relative py-2 text-[11px] font-heading font-bold uppercase tracking-[0.14em] transition-colors whitespace-nowrap ${
                    isActive ? 'text-[#C8232C]' : 'text-[#141937]/80 hover:text-[#141937]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute bottom-0 left-0 h-[2px] bg-[#C8232C] transition-all duration-300 ease-out ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Flush Full-Height Crimson CTA Block */}
          <Link
            to="/contact#quote-form"
            className="hidden lg:inline-flex h-full shrink-0 items-center gap-2.5 bg-[#C8232C] px-7 xl:px-8 text-xs font-heading font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#A61B23] group"
          >
            <span>GET A QUOTE</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="mr-4 inline-flex lg:hidden items-center justify-center rounded-lg border border-[#141937]/20 p-2.5 text-[#141937] hover:border-[#C8232C] hover:text-[#C8232C] transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#141937]/10 px-5 sm:px-8 pb-8 pt-4 shadow-xl shadow-[#141937]/15">
          <nav className="flex flex-col divide-y divide-[#141937]/10" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `py-4 text-sm font-heading font-bold uppercase tracking-[0.14em] transition-colors ${
                    isActive ? 'text-[#C8232C]' : 'text-[#141937]/90 hover:text-[#C8232C]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-6">
            <Link
              to="/contact#quote-form"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C8232C] px-6 py-4 text-xs font-heading font-bold uppercase tracking-[0.16em] text-white hover:bg-[#A61B23] transition-colors"
            >
              GET A QUOTE
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
