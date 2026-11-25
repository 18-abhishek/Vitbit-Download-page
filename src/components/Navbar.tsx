import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';

interface NavbarProps {
  onDownloadClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onDownloadClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 max-w-[1440px] mx-auto px-4 sm:px-6 mb-4">
      <div className="bg-white/85 backdrop-blur-xl border border-brand-100/90 rounded-2xl px-5 sm:px-6 py-3.5 shadow-sm flex items-center justify-between transition-all">
        {/* Brand Logo and Title */}
        <a href="#" className="flex items-center gap-3.5 flex-shrink-0 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 flex items-center justify-center text-white shadow-pill font-display font-extrabold text-xl tracking-tight transition-transform group-hover:scale-105">
            V
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-2xl tracking-tight text-brand-900 leading-none">
                VITBIT
              </span>
            </div>
            <span className="text-[11px] font-semibold text-brand-500 tracking-wide block mt-0.5">
              Your academics. One place.
            </span>
          </div>
        </a>

        {/* Navigation Links: Features, Install Guide, Security, Releases */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          <a
            href="#features"
            className="hover:text-brand-600 transition-colors whitespace-nowrap py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-600 hover:after:w-full after:transition-all"
          >
            Features
          </a>
          <a
            href="#install"
            className="hover:text-brand-600 transition-colors whitespace-nowrap py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-600 hover:after:w-full after:transition-all"
          >
            Install Guide
          </a>
          <a
            href="#security"
            className="hover:text-brand-600 transition-colors whitespace-nowrap py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-600 hover:after:w-full after:transition-all"
          >
            Security
          </a>
          <a
            href="#releases"
            className="hover:text-brand-600 transition-colors whitespace-nowrap py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-600 hover:after:w-full after:transition-all"
          >
            Releases
          </a>
        </nav>

        {/* Clean single-line Download APK button */}
        <div className="hidden sm:flex items-center gap-3 flex-shrink-0">
          <button
            onClick={onDownloadClick}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-pill transition-all active:scale-95 whitespace-nowrap cursor-pointer hover:shadow-card-hover"
          >
            <Download className="w-4 h-4 flex-shrink-0 stroke-[2.3]" />
            <span className="whitespace-nowrap">Download APK</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onDownloadClick}
            className="sm:hidden p-2 rounded-xl bg-brand-600 text-white shadow-sm active:scale-95"
            aria-label="Download APK"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-600 hover:bg-brand-50 border border-brand-100 transition"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 bg-white/95 backdrop-blur-xl border border-brand-100 rounded-2xl p-4 shadow-xl flex flex-col gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition"
          >
            Features
          </a>
          <a
            href="#install"
            onClick={() => setMobileMenuOpen(false)}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition"
          >
            Install Guide
          </a>
          <a
            href="#security"
            onClick={() => setMobileMenuOpen(false)}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition"
          >
            Security
          </a>
          <a
            href="#releases"
            onClick={() => setMobileMenuOpen(false)}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition"
          >
            Releases
          </a>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onDownloadClick();
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-bold shadow-pill mt-1"
          >
            <Download className="w-4 h-4" />
            <span>Download APK (v1.0.0)</span>
          </button>
        </div>
      )}
    </header>
  );
};
