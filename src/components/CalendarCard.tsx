import React, { useState } from 'react';
import { Clock, Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { calendarDaysData } from '../data/mockData';

export const CalendarCard: React.FC = () => {
  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(6);
  const [viewCalendarGraphic, setViewCalendarGraphic] = useState<boolean>(false);

  const activeEvent = calendarDaysData[selectedDayNumber] || {
    date: `2026-10-${selectedDayNumber.toString().padStart(2, '0')}`,
    dayNumber: selectedDayNumber,
    dayName: 'Instructional Day',
    dayOrder: 'Regular Order',
    isInstructional: true,
    description: 'Regular academic lectures, lab practices and continuous evaluations.',
    events: [{ title: 'Regular Classes Scheduled', type: 'event' as const }],
  };

  // October 2026 calendar configuration
  // 1st of Oct 2026 is Thursday (col 4 in 0-indexed Sunday-first grid)
  const daysInMonth = 31;
  const startDayOffset = 4; // Thursday

  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div
      className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-7 border border-brand-100/90 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
      id="calendar"
    >
      <div>
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100 flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 stroke-[2.2]" />
            </div>
            <h3 className="text-xl font-bold font-display text-brand-900 leading-tight">
              Academic Calendar &amp; Day Orders
            </h3>
          </div>

          <span className="text-xs font-extrabold text-cyan-700 bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200 flex-shrink-0">
            Today: {activeEvent.dayOrder}
          </span>
        </div>

        <p className="text-xs text-slate-500 font-medium mb-4">
          Timetable rotation order, university holidays, and project submission deadlines
        </p>

        {/* Split Calendar Preview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-brand-50/70 border border-brand-100 rounded-2xl p-4 shadow-sm">
          {/* Left Column: Schedule details */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-brand-600 tracking-wider">
                Selected Date
              </span>
              <h4 className="text-base font-extrabold text-brand-900 mt-0.5">
                {activeEvent.dayName}, {activeEvent.dayNumber} October
              </h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {activeEvent.description}
              </p>
            </div>

            <div className="mt-4 space-y-1.5 text-[11px]">
              {activeEvent.events.map((evt, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between bg-white px-2.5 py-1.5 rounded-lg border border-brand-100 shadow-xs"
                >
                  <span className="text-slate-700 font-medium">{evt.title}</span>
                  <span
                    className={`font-bold ${
                      evt.type === 'exam'
                        ? 'text-accent-pink'
                        : evt.type === 'holiday'
                        ? 'text-emerald-600'
                        : 'text-brand-600'
                    }`}
                  >
                    {evt.time || (evt.type === 'exam' ? 'Upcoming' : 'Notice')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Mini Calendar or Image */}
          <div className="rounded-xl overflow-hidden border border-brand-100 shadow-sm bg-white p-3 flex flex-col justify-center">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-brand-900">Academic Calendar</span>
              <span className="text-[10px] font-semibold text-slate-400">October 2026</span>
            </div>

            {/* Calendar header row */}
            <div className="grid grid-cols-7 text-center text-[10px] font-bold text-slate-400 mb-1">
              <span>S</span>
              <span>M</span>
              <span>T</span>
              <span>W</span>
              <span>T</span>
              <span>F</span>
              <span>S</span>
            </div>

            {/* Calendar day grid */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs">
              {Array.from({ length: startDayOffset }).map((_, i) => (
                <div key={`empty-${i}`} className="h-6"></div>
              ))}

              {calendarDays.slice(0, 28).map((day) => {
                const isSelected = selectedDayNumber === day;
                const hasSpecialEvent = calendarDaysData[day] !== undefined;

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDayNumber(day)}
                    className={`h-6 w-6 mx-auto rounded-full text-[11px] font-bold flex flex-col items-center justify-center relative transition cursor-pointer ${
                      isSelected
                        ? 'bg-[#0F4C81] text-white shadow-sm'
                        : hasSpecialEvent
                        ? 'text-brand-900 hover:bg-brand-50 font-extrabold'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span>{day}</span>
                    {hasSpecialEvent && !isSelected && (
                      <span className="w-1 h-1 rounded-full bg-accent-pink absolute bottom-0.5"></span>
                    )}
                    {isSelected && (
                      <span className="w-1 h-1 rounded-full bg-sky-300 absolute bottom-0.5"></span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-2 pt-1 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-pink"></span> Event / Exam
              </span>
              <span className="text-brand-600 font-semibold cursor-pointer" onClick={() => setSelectedDayNumber(6)}>
                Reset to Today
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
