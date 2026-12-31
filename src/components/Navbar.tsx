import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Our Process', to: '/process' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === '/';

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

  const useTransparent = isHomePage && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useTransparent
          ? 'bg-transparent border-b border-white/10'
          : 'bg-[#17191C]/98 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex h-20 items-center justify-between gap-6">
          <Link to="/" aria-label="BUILD BRO CO. Home" className="shrink-0">
            <BrandLogo variant="light" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `group relative py-2 text-xs font-heading font-bold uppercase tracking-[0.14em] transition-colors ${
                    isActive ? 'text-[#F47721]' : 'text-white/85 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute bottom-0 left-0 h-[2px] bg-[#F47721] transition-all duration-300 ease-out ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}

            <Link
              to="/contact#quote-form"
              className="ml-2 inline-flex items-center gap-2 bg-[#F47721] px-5 py-3 text-xs font-heading font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#DC6412]"
            >
              GET A QUOTE
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center border border-white/20 p-2.5 text-white hover:border-[#F47721] hover:text-[#F47721] transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#17191C] border-t border-white/10 px-5 sm:px-8 pb-8 pt-4">
          <nav className="flex flex-col divide-y divide-white/10" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `py-4 text-sm font-heading font-bold uppercase tracking-[0.14em] transition-colors ${
                    isActive ? 'text-[#F47721]' : 'text-white/90 hover:text-[#F47721]'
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
              className="flex w-full items-center justify-center gap-2 bg-[#F47721] px-6 py-4 text-xs font-heading font-bold uppercase tracking-[0.16em] text-white hover:bg-[#DC6412] transition-colors"
            >
              GET A QUOTE
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
