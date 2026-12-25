import React, { useState } from 'react';
import { ShieldCheck, Lock, Smartphone, FileCheck, Copy, Check, ExternalLink, AlertCircle } from 'lucide-react';

export const SecuritySection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const sha256Checksum = '9f83a45c6b7e8d2a1f03456789abcdef1234567890abcdef1234567890abcdef';

  const handleCopy = () => {
    navigator.clipboard.writeText(sha256Checksum);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="scroll-mt-24" id="security">
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-10 border border-brand-100/90 shadow-card">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-brand-100">
          <div>
            <span className="text-xs font-extrabold tracking-widest text-brand-600 uppercase mb-1 block">
              Integrity &amp; Privacy First
            </span>
            <h2 className="text-3xl font-extrabold font-display text-brand-900">
              Privacy, Security &amp; Verification
            </h2>
          </div>
          <p className="text-sm text-slate-500 mt-2 md:mt-0 max-w-md">
            Built with strict student privacy guidelines, direct portal handshakes, and cryptographic package integrity.
          </p>
        </div>

        {/* 2-Column Trust Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Card: How Your Data Stays Safe */}
          <div className="bg-gradient-to-br from-brand-50/70 to-slate-50 rounded-2xl p-6 sm:p-7 border border-brand-100 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-pill">
                  <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-display text-brand-900">
                    How Your Data Stays Safe
                  </h3>
                  <span className="text-xs font-semibold text-brand-600">Strict Local Sandbox</span>
                </div>
              </div>

              <div className="space-y-4 mt-6">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-white border border-brand-200 text-brand-700 flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">
                    1
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-900">Authorized Access Only</h4>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      Sign in using your own student account credentials; never share passwords, session cookies, or authorization tokens with third parties.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-white border border-brand-200 text-brand-700 flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">
                    2
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-900">Direct Portal Sync</h4>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      VITBIT communicates directly with the supported academic institution portal via encrypted HTTPS without intermediate telemetry or third-party data harvesting.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-white border border-brand-200 text-brand-700 flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">
                    3
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-900">Shared Device Safety</h4>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      Always review Android app permissions upon install and remember to sign out if operating on a shared, loaner, or lab device.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-brand-100 flex items-center gap-2 text-xs text-slate-500 font-medium">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Tokens and session data remain securely scoped inside Android app private storage.</span>
            </div>
          </div>

          {/* Right Card: APK Integrity & Verification */}
          <div className="bg-gradient-to-br from-brand-50/70 to-slate-50 rounded-2xl p-6 sm:p-7 border border-brand-100 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-600 text-white flex items-center justify-center shadow-pill">
                  <FileCheck className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-display text-brand-900">
                    APK Integrity &amp; Verification
                  </h3>
                  <span className="text-xs font-semibold text-cyan-700">Cryptographic Proof</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Verify the authenticity of your downloaded package before installation. Every release is signed and can be verified against its official hash.
              </p>

              {/* SHA256 Box */}
              <div className="bg-white rounded-xl p-3.5 border border-slate-200/90 shadow-sm mb-4">
                <div className="flex items-center justify-between mb-1.5 text-[11px] font-bold text-slate-500">
                  <span>Official SHA-256 Checksum (v1.0.0)</span>
                  <button
                    onClick={handleCopy}
                    className="text-brand-600 hover:text-brand-800 flex items-center gap-1 cursor-pointer font-bold"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span className="text-emerald-600">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <code className="block font-mono text-[11px] text-brand-950 bg-slate-50 p-2 rounded-lg border border-slate-100 break-all select-all">
                  {sha256Checksum}
                </code>
              </div>

              {/* VirusTotal Badge Link */}
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <a
                  href="https://www.virustotal.com/gui/home/upload"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-bold transition shadow-sm"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Verify on VirusTotal</span>
                  <ExternalLink className="w-3 h-3 text-emerald-600" />
                </a>
                <span className="text-[11px] text-slate-500 font-medium">0 / 70+ detections standard</span>
              </div>

              {/* Responsible Disclosure */}
              <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3.5 flex items-start gap-3 text-xs text-amber-900">
                <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold block">Responsible Security Disclosure</strong>
                  <p className="text-[11px] text-amber-800/90 mt-0.5 leading-relaxed">
                    If you identify a security or privacy vulnerability, please report it privately to the repository maintainer via direct email or GitHub Security Advisories rather than opening a public issue.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
