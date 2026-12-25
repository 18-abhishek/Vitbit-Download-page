import React, { useState } from 'react';
import { Download, QrCode, ExternalLink, ArrowRight, Check, Copy } from 'lucide-react';

interface HeroProps {
  onDownloadClick: () => void;
  onScreenClick: (screenIndex: number) => void;
}

export const Hero: React.FC<HeroProps> = ({ onDownloadClick, onScreenClick }) => {
  const [showQrModal, setShowQrModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const apkDownloadUrl =
    'https://github.com/18-abhishek/Vitbit-Download-page/releases/download/v1.0.0/vitbit-v1.0.0.apk';

  const handleCopy = () => {
    navigator.clipboard.writeText(apkDownloadUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <section className="text-center pt-4 sm:pt-6 pb-6 relative z-10">
      {/* Status pill */}
      <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-brand-200 text-brand-800 text-xs font-bold shadow-sm mb-6 transition-transform hover:scale-[1.02]">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span className="text-brand-900 font-extrabold">v1.0.0 Stable Release</span>
        <span className="text-brand-300">•</span>
        <span className="text-brand-600 font-semibold">Official Android Application</span>
      </div>

      {/* Main Headline */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display text-brand-900 tracking-tight leading-[1.12] max-w-4xl mx-auto mb-4">
        Your Academics. One Place.
      </h1>

      {/* Hero Subtitle */}
      <p className="text-base lg:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 px-4">
        A modern Android application for accessing and managing your academic information—bringing Attendance, Marks, Grades, Exams, Academic Calendar, and Timetable into a single, unified interface.
      </p>

      {/* Centered Primary Download CTA + Desktop QR Code button */}
      <div className="flex flex-col items-center justify-center gap-4 mb-5">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onDownloadClick}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-brand-600 hover:bg-brand-700 active:scale-[0.98] text-white font-bold text-base shadow-pill transition-all whitespace-nowrap cursor-pointer hover:shadow-card-hover group"
          >
            <Download className="w-5 h-5 flex-shrink-0 stroke-[2.3] group-hover:translate-y-0.5 transition-transform" />
            <span>Download Latest APK (v1.0.0)</span>
          </button>

          {/* Desktop QR Scan Button */}
          <button
            onClick={() => setShowQrModal(!showQrModal)}
            className="inline-flex items-center gap-2 px-5 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold text-sm shadow-sm transition-all active:scale-[0.98] cursor-pointer"
            title="Scan QR Code to download directly on your phone"
          >
            <QrCode className="w-4 h-4 text-brand-600" />
            <span>Scan to Download on Phone</span>
          </button>
        </div>

        {/* View All Releases Link */}
        <a
          href="#releases"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-800 transition underline underline-offset-4"
        >
          <span>View All Releases &amp; Changelog</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>

        {/* QR Code Popover / Card */}
        {showQrModal && (
          <div className="bg-white rounded-2xl p-4 border border-brand-200 shadow-xl max-w-xs w-full text-center animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="flex justify-between items-center mb-2 px-1">
              <span className="text-xs font-bold text-brand-900">Direct Android Download</span>
              <button
                onClick={() => setShowQrModal(false)}
                className="text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                ✕
              </button>
            </div>
            <div
              onClick={handleCopy}
              className="bg-brand-50 p-3 rounded-xl border border-brand-100 flex items-center justify-center cursor-pointer group relative mb-2"
              title="Click to copy link"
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
              <div className="absolute inset-0 bg-brand-900/80 rounded-xl flex items-center justify-center text-white text-[11px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                {copiedLink ? (
                  <span className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied!
                  </span>
                ) : (
                  <span className="flex items-center gap-1">
                    <Copy className="w-3 h-3" /> Click to Copy Link
                  </span>
                )}
              </div>
            </div>
            <p className="text-[11px] text-slate-500">Scan with your phone camera to download directly.</p>
          </div>
        )}

        {/* Metadata Row */}
        <p className="text-xs font-semibold text-slate-500 tracking-wide mt-1">
          Android Application &nbsp;•&nbsp; Official Stable Release &nbsp;•&nbsp; Ad-Free &nbsp;•&nbsp; Proprietary (All Rights Reserved)
        </p>
      </div>

      {/* Feature Pills */}
      <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-5 py-2.5 rounded-full bg-white/85 backdrop-blur border border-brand-200/80 shadow-sm text-xs font-semibold text-brand-900 mb-12">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>Unified Portal Access
        </span>
        <span className="text-brand-300">•</span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Smooth Animated UI
        </span>
        <span className="text-brand-300">•</span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>Local Credential Security
        </span>
        <span className="text-brand-300">•</span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-pink"></span>Independent Client
        </span>
      </div>

      {/* 3-PHONE PERSPECTIVE CASCADE SHOWCASE */}
      <div className="relative perspective-stage max-w-5xl mx-auto pt-4 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center justify-items-center">
          {/* LEFT PHONE: Attendance (Header typo fixed to Attendance) */}
          <div
            onClick={() => onScreenClick(2)}
            className="phone-perspective-left w-full max-w-[280px] lg:max-w-[290px] relative z-10 cursor-pointer group"
            title="Click to preview Attendance Screen in full size"
          >
            <div className="rounded-[36px] p-2 bg-gradient-to-b from-brand-700 via-brand-800 to-slate-900 shadow-phone-glow transition-transform group-hover:scale-[1.02]">
              <div className="w-16 h-1 bg-white/25 rounded-full mx-auto mb-1.5"></div>
              <div className="rounded-[28px] overflow-hidden bg-white border border-brand-900/30 relative">
                {/* Header overlay ensuring 'Attendance' is crisp and typo-free */}
                <div className="absolute top-0 left-0 right-0 z-10 px-4 pt-3 pb-2 bg-gradient-to-b from-white via-white/95 to-transparent flex items-center justify-between pointer-events-none">
                  <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-brand-900 text-[10px] font-bold">
                    ‹
                  </div>
                  <span className="text-xs font-bold text-brand-900 font-display tracking-tight">Attendance</span>
                  <div className="w-6"></div>
                </div>
                <img
                  alt="Attendance Margin Dashboard"
                  className="w-full h-auto block select-none"
                  src="/assets/attendance_screen.png"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://lh3.googleusercontent.com/aida-public/AB6AXuBrmjJ42NIoGIgrzDfjSWTNfxP3kuB4Edmg5h_xJoH63R67Tj7-7wEsVMnq-Qsy8Jw18QUh9_OZnwz-lwxA_Ccm22EJnfccxyr7_OsKTxGcsuoE09zqbwsBpEPh5TzJwhGVyXDvehYH6m67F9bzoJcROCqeZuWXDktiYNVG3DYmztnMxPSjglbiLLizgHIw7Ao8vJE4wGXShH8CldnZUGUSN8J4XzzBrzNqIM696sihN7A8cwwe7VjdCg';
                  }}
                />
              </div>
            </div>
            <div className="mt-3 text-xs font-semibold text-brand-800 opacity-0 group-hover:opacity-100 transition-opacity">
              Tap to expand Attendance &amp; Margins
            </div>
          </div>

          {/* CENTER PHONE: Grades & CGPA */}
          <div
            onClick={() => onScreenClick(0)}
            className="phone-perspective-center w-full max-w-[310px] lg:max-w-[325px] relative z-20 cursor-pointer group"
            title="Click to preview Grades Screen in full size"
          >
            <div className="rounded-[40px] p-2.5 bg-gradient-to-b from-brand-600 via-brand-700 to-brand-900 shadow-2xl ring-4 ring-brand-300/40 transition-transform group-hover:scale-[1.02]">
              <div className="w-20 h-1.5 bg-white/30 rounded-full mx-auto mb-2"></div>
              <div className="rounded-[30px] overflow-hidden bg-white border border-brand-900/40 shadow-inner relative">
                <img
                  alt="Grades and CGPA Summary"
                  className="w-full h-auto block select-none"
                  src="/assets/grades_screen.png"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://lh3.googleusercontent.com/aida-public/AB6AXuA3VceLtgC2ud0_itJR6Sq7-VjeZ1Z0BYp70qzOeleVBSxkGcBMxCJMiibspe3KBMJlDBg5LtMkEg3Ib7T-TWCvIRfd-QxQ0elmMg7zjrQMSwSU7LISnLwtFmmYcTxbHUmBbqG9Cv8sbQu1ZwG-fokn06GBru0L6K15_tDYutJrPfI4gRoXu9vAOgr2wvdqRMLL0ls-p24EJqgzokiICC906WP94xvZ_-21haOkn8exv7XKDJ7GBukyLw';
                  }}
                />
              </div>
            </div>
            <div className="mt-3 text-xs font-semibold text-brand-800 opacity-0 group-hover:opacity-100 transition-opacity">
              Tap to expand Grades &amp; CGPA
            </div>
          </div>

          {/* RIGHT PHONE: Exams & Seating */}
          <div
            onClick={() => onScreenClick(1)}
            className="phone-perspective-right w-full max-w-[280px] lg:max-w-[290px] relative z-10 cursor-pointer group"
            title="Click to preview Exams Screen in full size"
          >
            <div className="rounded-[36px] p-2 bg-gradient-to-b from-brand-700 via-brand-800 to-slate-900 shadow-phone-glow transition-transform group-hover:scale-[1.02]">
              <div className="w-16 h-1 bg-white/25 rounded-full mx-auto mb-1.5"></div>
              <div className="rounded-[28px] overflow-hidden bg-white border border-brand-900/30 relative">
                <img
                  alt="Exam Hall Seating Schedule"
                  className="w-full h-auto block select-none"
                  src="/assets/exams_screen.png"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://lh3.googleusercontent.com/aida-public/AB6AXuAKELFX0qhgxW97jofdF3HAO8_OHdl0zZzes5DCdWZRHDg9UuacqYj8cGXiCHEvlkri9DejAkDub3JL0qVd24e5BWaupqImfrwfSewAX4TPCPCEO69HyVkDDUk48IBAUrIqgbe1vjQ8g65xRL4PAFoVsu36payCqiIu_JnF6yGX6hX6mEkr8F2gFMvmpGGx31F0Y3RsfyUye2eWvgHhDQXEq7JANohrZ1s5J8r-5pyYYtXGJBhlT3_iYw';
                  }}
                />
              </div>
            </div>
            <div className="mt-3 text-xs font-semibold text-brand-800 opacity-0 group-hover:opacity-100 transition-opacity">
              Tap to expand Exam Timetable &amp; Seats
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
