import React from 'react';
import { Download, ShieldAlert, CheckCircle2, Smartphone, Wifi, KeyRound } from 'lucide-react';

interface InstallGuideProps {
  onDownloadClick: () => void;
}

export const InstallGuide: React.FC<InstallGuideProps> = ({ onDownloadClick }) => {
  return (
    <section className="scroll-mt-24" id="install">
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-10 border border-brand-100/90 shadow-card">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-brand-100">
          <div>
            <span className="text-xs font-extrabold tracking-widest text-brand-600 uppercase mb-1 block">
              Quick Sideloading Walkthrough
            </span>
            <h2 className="text-3xl font-extrabold font-display text-brand-900">
              3-Step Installation &amp; Play Protect Guide
            </h2>
          </div>
          <p className="text-sm text-slate-500 mt-2 md:mt-0 max-w-md">
            Simple, safe, and direct setup for Android devices without Google Play Store dependency.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Step 1 */}
          <div className="bg-brand-50/60 rounded-2xl p-6 border border-brand-100 flex flex-col justify-between hover:border-brand-300 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="w-8 h-8 rounded-xl bg-brand-600 text-white font-extrabold text-sm flex items-center justify-center shadow-pill">
                  1
                </span>
                <span className="text-[11px] font-bold text-brand-600 uppercase tracking-wider">
                  Download
                </span>
              </div>
              <h3 className="text-lg font-bold font-display text-brand-900 mb-2">
                Download Official APK
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tap <strong className="text-brand-900">Download Latest APK</strong> from this official release page to save the authenticated installer package directly to your Android device.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-brand-100/80">
              <button
                onClick={onDownloadClick}
                className="inline-flex items-center gap-2 text-xs font-bold text-brand-600 hover:text-brand-800 transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Get APK Package (v1.0.0)</span>
              </button>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-brand-50/60 rounded-2xl p-6 border border-brand-100 flex flex-col justify-between hover:border-brand-300 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="w-8 h-8 rounded-xl bg-brand-600 text-white font-extrabold text-sm flex items-center justify-center shadow-pill">
                  2
                </span>
                <span className="text-[11px] font-bold text-brand-600 uppercase tracking-wider">
                  Permissions
                </span>
              </div>
              <h3 className="text-lg font-bold font-display text-brand-900 mb-2">
                Allow Browser Installation
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Open the downloaded <span className="font-mono bg-white px-1 py-0.5 rounded border border-slate-200">.apk</span> file. When prompted by Android security, tap <em className="text-brand-900 font-semibold not-italic">Settings → Allow from this source</em> for your browser or file manager.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-brand-100/80">
              <span className="text-[11px] font-medium text-slate-500">Standard Android sideload requirement</span>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-brand-50/60 rounded-2xl p-6 border border-brand-100 flex flex-col justify-between hover:border-brand-300 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="w-8 h-8 rounded-xl bg-brand-600 text-white font-extrabold text-sm flex items-center justify-center shadow-pill">
                  3
                </span>
                <span className="text-[11px] font-bold text-brand-600 uppercase tracking-wider">
                  Play Protect &amp; Sign In
                </span>
              </div>
              <h3 className="text-lg font-bold font-display text-brand-900 mb-2">
                Install Anyway &amp; Sign In
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Because VITBIT is distributed independently, Play Protect may prompt <em className="text-brand-900 font-semibold not-italic">"Unrecognized app"</em>. Tap <strong className="text-brand-900">More details → Install anyway</strong>. Launch VITBIT and sign in with your authorized credentials.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-brand-100/80">
              <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                No root or privileged access needed
              </span>
            </div>
          </div>
        </div>

        {/* Requirements Strip */}
        <div className="bg-slate-50 border border-slate-200/90 rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-slate-700">
          <div className="flex items-center gap-2 text-brand-900 font-bold">
            <span className="text-slate-400 uppercase tracking-wider text-[10px]">Requirements:</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-brand-600" />
              <span>Compatible Android device (Android 8.0+)</span>
            </div>
            <div className="flex items-center gap-2">
              <Wifi className="w-4 h-4 text-cyan-600" />
              <span>Active internet connection</span>
            </div>
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-amber-600" />
              <span>Valid student portal credentials</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
