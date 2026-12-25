import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Armchair, Clock, ChevronRight, Eye } from 'lucide-react';
import { ExamDetail } from '../types';

interface ExamCardProps {
  exams: ExamDetail[];
  onOpenSeatMap: (exam: ExamDetail) => void;
}

export const ExamCard: React.FC<ExamCardProps> = ({ exams, onOpenSeatMap }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeExam = exams[selectedIndex] || exams[0];

  // Live countdown timer calculation for next exam
  const [countdown, setCountdown] = useState({
    days: 3,
    hours: 14,
    minutes: 22,
    seconds: 40,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-brand-100/90 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
      id="exams"
    >
      <div>
        {/* Header */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-pink-50 text-accent-pink border border-pink-100 flex items-center justify-center flex-shrink-0">
              <Calendar className="w-5 h-5 stroke-[2.2]" />
            </div>
            <h3 className="text-xl font-bold font-display text-brand-900 leading-tight">
              Live Exam &amp; Seating Finder
            </h3>
          </div>
          <span className="text-xs font-extrabold text-accent-pink bg-pink-50 px-3 py-1 rounded-full border border-pink-200 flex-shrink-0">
            In {activeExam.daysRemaining} Days
          </span>
        </div>

        <p className="text-xs text-slate-500 font-medium mb-4">
          Hall numbers, bench allocations &amp; countdowns in one glance
        </p>

        {/* Light Surface Exam Card */}
        <div className="bg-brand-50/70 rounded-2xl p-4 sm:p-5 border border-brand-100 shadow-sm mb-4 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent-pink flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-pink animate-ping"></span>
              {activeExam.type}
            </span>
            <span className="text-[10px] bg-white border border-brand-200 text-brand-700 px-2 py-0.5 rounded font-mono font-semibold">
              {activeExam.session} Session
            </span>
          </div>

          <h4 className="text-base font-extrabold text-brand-900 leading-snug mb-3">
            {activeExam.courseName}
          </h4>

          {/* Hall & Bench Allocations */}
          <div className="grid grid-cols-2 gap-2 text-xs mb-3">
            <div className="bg-white rounded-xl p-3 border border-brand-100 shadow-xs flex flex-col justify-between">
              <span className="text-[10px] text-slate-500 block uppercase font-bold flex items-center gap-1">
                <MapPin className="w-3 h-3 text-brand-500" /> Assigned Venue
              </span>
              <span className="font-extrabold text-sm text-brand-900 mt-1">
                {activeExam.venue}
              </span>
            </div>

            <div className="bg-white rounded-xl p-3 border border-brand-100 shadow-xs flex flex-col justify-between">
              <span className="text-[10px] text-slate-500 block uppercase font-bold flex items-center gap-1">
                <Armchair className="w-3 h-3 text-accent-pink" /> Bench Allocation
              </span>
              <span className="font-extrabold text-sm text-brand-700 mt-1">
                {activeExam.row} • {activeExam.bench}
              </span>
            </div>
          </div>

          {/* Seat Map & Live Countdown Bar */}
          <div className="flex items-center justify-between pt-1 border-t border-brand-100/60 text-xs">
            <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
              <Clock className="w-3.5 h-3.5 text-brand-600" />
              <span>Starts in:</span>
              <span className="font-mono font-bold text-brand-900">
                {countdown.days}d {countdown.hours}h {countdown.minutes}m {countdown.seconds}s
              </span>
            </div>

            <button
              onClick={() => onOpenSeatMap(activeExam)}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-600 hover:text-brand-800 bg-white px-2.5 py-1 rounded-lg border border-brand-200 shadow-xs transition hover:border-brand-400 cursor-pointer"
            >
              <Eye className="w-3 h-3" />
              <span>View Seat Map</span>
            </button>
          </div>
        </div>

        {/* Upcoming Exam Switcher Bar */}
        <div
          onClick={() => setSelectedIndex((selectedIndex + 1) % exams.length)}
          className="flex items-center justify-between text-xs text-slate-600 bg-slate-50 hover:bg-slate-100/80 px-3.5 py-2.5 rounded-xl border border-slate-200 cursor-pointer transition group"
          title="Click to view next upcoming exam"
        >
          <div className="flex items-center gap-2">
            <span className="font-medium">
              Upcoming: Operating Systems (29 Oct)
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-brand-600">02:00 PM (AN)</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
};
