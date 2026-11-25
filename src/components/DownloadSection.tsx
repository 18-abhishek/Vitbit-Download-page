import React, { useState } from 'react';
import { Download, ArrowRight, Check, Copy } from 'lucide-react';

interface DownloadSectionProps {
  onDownloadClick: () => void;
}

export const DownloadSection: React.FC<DownloadSectionProps> = ({ onDownloadClick }) => {
  const [copied, setCopied] = useState(false);
  const downloadUrl =
    'https://github.com/18-abhishek/Vitbit-Download-page/releases/download/v1.0.0/vitbit-v1.0.0.apk';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(downloadUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="scroll-mt-24" id="download">
      <div className="bg-[#0F4C81] rounded-3xl p-8 lg:p-12 text-white shadow-2xl relative overflow-hidden">
        {/* Ambient accents */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 pointer-events-none blur-2xl"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-brand-400/20 pointer-events-none blur-2xl"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Info Column */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-white mb-3">
              Install VITBIT on Your Device
            </h2>
            <p className="text-sm text-sky-100/90 leading-relaxed max-w-xl mb-6">
              Connect seamlessly to your student profile. Get automatic margins, notifications before exams, and verified timetable updates. Zero ads, zero bloat, pure academic performance.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onDownloadClick}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white hover:bg-sky-50 text-brand-900 font-bold text-sm shadow-md transition-all active:scale-[0.98] whitespace-nowrap cursor-pointer hover:shadow-lg"
              >
                <Download className="w-4 h-4 flex-shrink-0 text-brand-600 stroke-[2.3]" />
                <span>Download APK (v1.0.0)</span>
              </button>

              <a
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200 hover:text-white transition underline underline-offset-4"
                href="https://github.com/18-abhishek/Vitbit-Download-page/releases"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>View on GitHub Releases</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="mt-6 flex items-center gap-4 text-xs text-sky-200/80">
              <span>SHA-256 Verified</span>
              <span>•</span>
              <span>ARM64 / Universal</span>
              <span>•</span>
              <span>Direct GitHub Mirror</span>
            </div>
          </div>

          {/* Right QR Code Focused Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="bg-white rounded-3xl p-6 text-slate-800 shadow-2xl max-w-xs w-full border border-sky-100 flex flex-col items-center text-center transition-transform hover:scale-[1.02]">
              <div
                onClick={handleCopyLink}
                className="w-36 h-36 bg-brand-50 p-3 rounded-2xl border border-brand-200 flex items-center justify-center mb-3 cursor-pointer group relative"
                title="Click to copy download URL"
              >
                <svg className="w-28 h-28" fill="#0F4C81" viewBox="0 0 100 100">
                  <rect fill="none" height="28" rx="4" stroke="#0F4C81" strokeWidth="6" width="28" x="5" y="5"></rect>
                  <rect height="12" rx="2" width="12" x="13" y="13"></rect>
                  <rect fill="none" height="28" rx="4" stroke="#0F4C81" strokeWidth="6" width="28" x="67" y="5"></rect>
                  <rect height="12" rx="2" width="12" x="75" y="13"></rect>
                  <rect fill="none" height="28" rx="4" stroke="#0F4C81" strokeWidth="6" width="28" x="5" y="67"></rect>
                  <rect height="12" rx="2" width="12" x="13" y="75"></rect>
                  <rect height="6" width="14" x="42" y="12"></rect>
                  <rect height="14" width="8" x="42" y="24"></rect>
                  <rect height="16" width="16" x="42" y="44"></rect>
                  <rect height="8" width="12" x="64" y="44"></rect>
                  <rect height="18" width="18" x="64" y="60"></rect>
                  <rect height="20" width="10" x="42" y="68"></rect>
                  <rect height="10" width="10" x="24" y="44"></rect>
                  <circle cx="86" cy="86" r="4"></circle>
                </svg>

                <div className="absolute inset-0 bg-brand-900/80 rounded-2xl flex items-center justify-center text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  {copied ? (
                    <span className="flex items-center gap-1">
                      <Check className="w-4 h-4 text-emerald-400" /> Copied!
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <Copy className="w-3.5 h-3.5" /> Copy Link
                    </span>
                  )}
                </div>
              </div>

              <h4 className="text-sm font-bold text-brand-900">
                Scan to Download on Android
              </h4>
              <p className="text-[11px] text-slate-500 mt-1">
                Point your phone camera to download directly to your mobile device.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
