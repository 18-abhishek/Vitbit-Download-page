import React from 'react';
import { CalendarDays, UserCheck, Sparkles, BookOpen, Clock, ShieldCheck } from 'lucide-react';

export const TimetableProfileCard: React.FC = () => {
  return (
    <div className="lg:col-span-12 bg-white rounded-3xl p-6 sm:p-7 border border-brand-100/90 shadow-card hover:shadow-card-hover transition-all flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center flex-shrink-0 shadow-sm">
          <CalendarDays className="w-6 h-6 stroke-[2.2]" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="text-xl font-bold font-display text-brand-900 leading-tight">
              Timetable &amp; Student Profile Sync
            </h3>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 bg-amber-100/80 px-2.5 py-0.5 rounded-full border border-amber-200">
              Module 5 &amp; 6
            </span>
          </div>
          <p className="text-xs text-slate-500 max-w-2xl leading-relaxed">
            All 6 academic pillars unified: Attendance, Marks, Grades, Examinations, Academic Calendar, and Timetable. Access your daily slot schedule, room venues, and verified student credentials in one tap.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-700">
          <Clock className="w-3.5 h-3.5 text-brand-600" />
          <span>Slot Matrix &amp; Venues</span>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200/80 text-xs font-semibold text-emerald-800">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Profile Credential Security</span>
        </div>
      </div>
    </div>
  );
};
