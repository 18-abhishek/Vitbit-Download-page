import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="max-w-[1440px] mx-auto px-6 py-8 border-t border-brand-200/80">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left: Logo + Copyright */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-brand-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
            V
          </div>
          <p className="text-xs text-slate-500">
            © 2026 VITBIT Academic Suite. All rights reserved.
          </p>
        </div>

        {/* Right: Links with whitespace-nowrap */}
        <div className="flex items-center gap-6 text-xs font-semibold text-brand-700">
          <a
            className="hover:text-brand-900 transition whitespace-nowrap"
            href="https://github.com"
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
          </a>
          <a
            className="hover:text-brand-900 transition whitespace-nowrap"
            href="#screens"
          >
            Release Notes
          </a>
          <a
            className="hover:text-brand-900 transition whitespace-nowrap"
            href="#"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};
