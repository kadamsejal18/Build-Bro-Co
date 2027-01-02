import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight, MessageSquare } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO, SERVICES } from '../data/siteData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0E1229] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column — white surface so the logo displays cleanly */}
          <div className="lg:col-span-4 bg-white text-[#141937] p-7 sm:p-8 border-t-4 border-[#C8232C] space-y-6">
            <BrandLogo variant="dark" />
            <p className="text-sm leading-relaxed text-[#4A5164] max-w-sm">
              BUILD BRO CO. is a full-service construction and engineering contractor delivering residential, commercial, industrial, civil, renovation, and turnkey projects with disciplined quality control.
            </p>
            <div className="border-l-2 border-[#C8232C] pl-4">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#141937]">
                {COMPANY_INFO.tagline}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {COMPANY_INFO.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  onClick={(e) => e.preventDefault()}
                  title={`${social.label} (Editable placeholder link)`}
                  className="border border-[#141937]/20 px-3 py-1.5 text-[11px] font-heading font-semibold uppercase tracking-[0.12em] text-[#141937]/80 transition-colors hover:border-[#C8232C] hover:bg-[#C8232C] hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-white">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-[#B8C0D4]">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Our Services', to: '/services' },
                { label: 'Projects', to: '/projects' },
                { label: 'Our Process', to: '/process' },
                { label: 'Contact & Quote', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#EC5D64]"
                  >
                    <span className="h-1 w-1 bg-[#C8232C]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-white">
              Construction Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B8C0D4]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.slug}`}
                    className="transition-colors hover:text-[#EC5D64]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-white">
              Contact Information
            </h3>
            <div className="space-y-4 text-sm text-[#B8C0D4]">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#C8232C] shrink-0 mt-1" />
                <span>
                  {COMPANY_INFO.addressLine1}, {COMPANY_INFO.addressLine2}
                </span>
              </div>
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-[#C8232C] shrink-0" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#C8232C] shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hello BUILD BRO CO., I would like to discuss a construction project.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#E3464F]/60 bg-[#C8232C]/15 px-4 py-2.5 text-xs font-heading font-bold uppercase tracking-[0.12em] text-[#EC5D64] transition-colors hover:bg-[#C8232C] hover:text-white"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                WhatsApp Inquiry
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#626B80]">
          <p>
            &copy; {currentYear} {COMPANY_INFO.name} Engineers &amp; Contractors. All rights reserved.
          </p>
          <p className="font-mono tracking-wide">
            GSTIN: {COMPANY_INFO.gstNumber} &bull; Serving {COMPANY_INFO.operatingRegions.slice(0, 4).join(', ')} &amp; Beyond
          </p>
        </div>
      </div>
    </footer>
  );
};
