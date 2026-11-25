import React from 'react';
import { Download } from 'lucide-react';

interface HeroProps {
  onDownloadClick: () => void;
  onScreenClick: (screenIndex: number) => void;
}

export const Hero: React.FC<HeroProps> = ({ onDownloadClick, onScreenClick }) => {
  return (
    <section className="text-center pt-4 sm:pt-6 pb-6 relative z-10">
      {/* Status pill */}
      <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-brand-200 text-brand-800 text-xs font-bold shadow-sm mb-6 transition-transform hover:scale-[1.02]">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span className="text-brand-900 font-extrabold">VITBIT Desktop &amp; Mobile v2.4.0</span>
        <span className="text-brand-300">|</span>
        <span className="text-brand-600 font-semibold hidden sm:inline">Vellore Institute Campus Companion</span>
        <span className="text-brand-600 font-semibold sm:hidden">Campus Companion</span>
      </div>

      {/* Main Headline */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display text-brand-900 tracking-tight leading-[1.12] max-w-4xl mx-auto mb-4">
        Master Your Grades, Attendance &amp; Exams with Complete Clarity.
      </h1>

      {/* Hero Subtitle */}
      <p className="text-base lg:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-8 px-4">
        The ultimate laptop and mobile academic cockpit built specifically for students. Calculate class skip margins, track CAT weightages, search exam seating, and sync calendar timetables in real time.
      </p>

      {/* Centered Primary Download Button & Metadata Line */}
      <div className="flex flex-col items-center justify-center gap-3 mb-6">
        <button
          onClick={onDownloadClick}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-brand-600 hover:bg-brand-700 active:scale-[0.98] text-white font-bold text-base shadow-pill transition-all whitespace-nowrap cursor-pointer hover:shadow-card-hover group"
        >
          <Download className="w-5 h-5 flex-shrink-0 stroke-[2.3] group-hover:translate-y-0.5 transition-transform" />
          <span>Download APK — v2.4.0</span>
        </button>
        <p className="text-xs font-semibold text-slate-500 tracking-wide">
          Android 8.0+ &nbsp;•&nbsp; 4.2 MB &nbsp;•&nbsp; Ad-Free &nbsp;•&nbsp; Open Source
        </p>
      </div>

      {/* Compact Elegant Highlight Pill Bar */}
      <div className="inline-flex flex-wrap items-center justify-center gap-3 px-5 py-2.5 rounded-full bg-white/85 backdrop-blur border border-brand-200/80 shadow-sm text-xs font-semibold text-brand-900 mb-12">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>Offline-First
        </span>
        <span className="text-brand-300">•</span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Zero Ads
        </span>
        <span className="text-brand-300">•</span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>Direct Sync
        </span>
        <span className="text-brand-300">•</span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-pink"></span>Lightweight APK
        </span>
      </div>

      {/* 3-PHONE PERSPECTIVE CASCADE SHOWCASE */}
      <div className="relative perspective-stage max-w-5xl mx-auto pt-4 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center justify-items-center">
          {/* LEFT PHONE: Attendance */}
          <div
            onClick={() => onScreenClick(2)}
            className="phone-perspective-left w-full max-w-[280px] lg:max-w-[290px] relative z-10 cursor-pointer group"
            title="Click to preview Attendance Screen in full size"
          >
            <div className="rounded-[36px] p-2 bg-gradient-to-b from-brand-700 via-brand-800 to-slate-900 shadow-phone-glow transition-transform group-hover:scale-[1.02]">
              <div className="w-16 h-1 bg-white/25 rounded-full mx-auto mb-1.5"></div>
              <div className="rounded-[28px] overflow-hidden bg-white border border-brand-900/30 relative">
                <img
                  alt="Attendance Margin Dashboard"
                  className="w-full h-auto block select-none"
                  src="/assets/attendance_screen.png"
                  onError={(e) => {
                    // Fallback to Google CDN URL if local path fails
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
