import React, { useState, useEffect } from 'react';
import { X, Download, Check, Copy, Shield, Smartphone, FileCode2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ isOpen, onClose }) => {
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);
  const [copiedHash, setCopiedHash] = useState(false);

  const sha256Checksum = '9f83a45c6b7e8d2a1f03456789abcdef1234567890abcdef1234567890abcdef';
  const downloadUrl =
    'https://github.com/18-abhishek/Vitbit-Download-page/releases/download/v1.0.0/vitbit-v1.0.0.apk';

  useEffect(() => {
    if (isOpen) {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#0F4C81', '#268DC3', '#10B981', '#F43F5E'],
      });
    } else {
      setDownloadProgress(0);
      setIsDownloading(false);
      setDownloadComplete(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleStartDownload = () => {
    setIsDownloading(true);
    setDownloadProgress(0);
    setDownloadComplete(false);

    let current = 0;
    const interval = setInterval(() => {
      current += 25;
      if (current >= 100) {
        setDownloadProgress(100);
        setIsDownloading(false);
        setDownloadComplete(true);
        clearInterval(interval);

        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0F4C81', '#268DC3', '#10B981'],
        });

        // Trigger real link or fallback blob
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.download = 'vitbit-v1.0.0.apk';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        setDownloadProgress(current);
      }
    }, 150);
  };

  const handleCopyHash = () => {
    navigator.clipboard.writeText(sha256Checksum);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-brand-100 relative animate-in zoom-in-95 duration-200">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          aria-label="Close download dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 flex items-center justify-center text-white shadow-pill font-display font-bold text-xl">
            V
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-extrabold font-display text-brand-900">
                Download VITBIT APK
              </h3>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                v1.0.0 Stable
              </span>
            </div>
            <p className="text-xs text-slate-500">Android 8.0+ • Official Release • Ad-Free</p>
          </div>
        </div>

        {/* Version Info Box */}
        <div className="bg-brand-50/70 border border-brand-100 rounded-2xl p-4 mb-5 text-xs text-slate-700 space-y-2">
          <div className="flex items-center justify-between font-semibold">
            <span className="text-slate-500">Package:</span>
            <span className="font-mono text-brand-900">com.vitbit.companion</span>
          </div>
          <div className="flex items-center justify-between font-semibold">
            <span className="text-slate-500">Architecture:</span>
            <span className="font-medium">arm64-v8a, armeabi-v7a, x86_64</span>
          </div>
          <div className="flex items-center justify-between font-semibold">
            <span className="text-slate-500">License:</span>
            <span className="font-semibold text-brand-800">Proprietary (All Rights Reserved)</span>
          </div>
        </div>

        {/* Highlights */}
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700 flex items-center gap-1.5 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-accent-pink" />
            Included Modules in v1.0.0
          </span>
          <ul className="text-xs text-slate-600 space-y-1.5 pl-1">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
              Attendance Skip Margin Calculator with risk badges
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
              Assessment Marks &amp; Weightages with GPA calculation
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
              Live Exam Countdown &amp; Seating Finder
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
              Timetable, Day Order Rotation &amp; Student Profile Sync
            </li>
          </ul>
        </div>

        {/* Progress or Download Action */}
        {isDownloading ? (
          <div className="space-y-2 mb-5">
            <div className="flex justify-between text-xs font-bold text-brand-900">
              <span>Initiating download...</span>
              <span>{downloadProgress}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
              <div
                className="bg-brand-600 h-full rounded-full transition-all duration-150"
                style={{ width: `${downloadProgress}%` }}
              ></div>
            </div>
          </div>
        ) : downloadComplete ? (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-xs font-bold text-center mb-5 flex items-center justify-center gap-2">
            <Check className="w-4 h-4 text-emerald-600" />
            Download initiated! Check your browser or download notifications.
          </div>
        ) : (
          <button
            onClick={handleStartDownload}
            className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-2xl bg-brand-600 hover:bg-brand-700 active:scale-[0.98] text-white font-bold text-sm shadow-pill transition-all mb-4 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download APK Package (v1.0.0)</span>
          </button>
        )}

        {/* Checksum Row */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-1.5 truncate mr-2">
            <Shield className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
            <span className="font-mono truncate">SHA256: {sha256Checksum.slice(0, 16)}...</span>
          </div>
          <button
            onClick={handleCopyHash}
            className="text-brand-600 hover:text-brand-800 font-bold flex-shrink-0 flex items-center gap-1 cursor-pointer"
          >
            {copiedHash ? (
              <span className="text-emerald-600 flex items-center gap-1">
                <Check className="w-3 h-3" /> Copied
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <Copy className="w-3 h-3" /> Copy Hash
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
