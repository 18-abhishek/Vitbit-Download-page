import React from 'react';

interface FooterProps {
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenTerms }) => {
  return (
    <footer className="max-w-[1440px] mx-auto px-6 pt-10 pb-12 border-t border-brand-200/80 text-xs text-slate-600">
      {/* Top row: Brand + Navigation Links */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-brand-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white flex items-center justify-center font-bold text-sm shadow-sm">
            V
          </div>
          <div>
            <span className="font-display font-extrabold text-base text-brand-900 tracking-tight block">
              VITBIT
            </span>
            <span className="text-[11px] font-semibold text-brand-500">
              Your academics. One place.
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-brand-700">
          <a className="hover:text-brand-900 transition whitespace-nowrap" href="#features">
            Features
          </a>
          <a className="hover:text-brand-900 transition whitespace-nowrap" href="#install">
            Install Guide
          </a>
          <a className="hover:text-brand-900 transition whitespace-nowrap" href="#security">
            Security &amp; Privacy
          </a>
          <a className="hover:text-brand-900 transition whitespace-nowrap" href="#releases">
            Releases
          </a>
          <a className="hover:text-brand-900 transition whitespace-nowrap" href="#faq">
            FAQ
          </a>
          <a
            className="hover:text-brand-900 transition whitespace-nowrap"
            href="https://github.com/18-abhishek/Vitbit-Download-page"
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub Repository
          </a>
        </div>
      </div>

      {/* Middle: Licensing & Official Disclaimer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6 text-[11px] leading-relaxed text-slate-500">
        <div>
          <strong className="text-brand-900 font-bold block mb-1">
            Source Code &amp; Licensing Notice
          </strong>
          <p>
            This website and repository distribute compiled stable releases of the VITBIT Android application. The original source code is maintained in a private repository, and <strong>all rights remain with the copyright holder</strong> (Proprietary / All Rights Reserved). Unauthorized modification, decompilation, redistribution, or commercial reproduction is strictly prohibited.
          </p>
        </div>

        <div>
          <strong className="text-brand-900 font-bold block mb-1">
            Official Institutional Disclaimer
          </strong>
          <p>
            VITBIT is an independently developed student companion application. It is not affiliated with, endorsed by, or officially associated with any educational institution or campus administration. VITBIT is not a substitute for official institutional records; students should always refer to their institution&apos;s official student portal for authoritative grades, attendance margins, and official academic circulars.
          </p>
        </div>
      </div>

      {/* Bottom: Copyright & Tagline */}
      <div className="pt-6 border-t border-brand-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-400 text-[11px]">
        <p>© 2026 VITBIT Academic Suite. All rights reserved.</p>
        <div className="flex items-center gap-4 text-xs font-semibold text-brand-700">
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="hover:text-brand-900 transition cursor-pointer whitespace-nowrap"
          >
            Privacy Policy
          </button>
          <span className="text-brand-200">•</span>
          <button
            type="button"
            onClick={onOpenTerms}
            className="hover:text-brand-900 transition cursor-pointer whitespace-nowrap"
          >
            Terms of Service
          </button>
        </div>
        <p className="font-semibold text-brand-700">VITBIT — Your academics. One place.</p>
      </div>
    </footer>
  );
};
