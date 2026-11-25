import React from 'react';
import { X, MapPin, Armchair, Info, CheckCircle2 } from 'lucide-react';
import { ExamDetail } from '../types';

interface SeatMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  exam: ExamDetail;
}

export const SeatMapModal: React.FC<SeatMapModalProps> = ({ isOpen, onClose, exam }) => {
  if (!isOpen) return null;

  // Visual layout for AB02 - Room 402
  const rows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const columns = ['A', 'B', 'C', 'D', 'E', 'F'];

  const targetRow = 9;
  const targetCol = 'C';
  const targetBenchNum = 5;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-brand-100 relative max-h-[90vh] overflow-y-auto custom-scrollbar">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          aria-label="Close seating plan"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-accent-pink bg-pink-50 px-2.5 py-0.5 rounded-full border border-pink-200 uppercase">
              {exam.type}
            </span>
            <span className="text-xs font-mono font-semibold text-brand-700 bg-brand-50 px-2 py-0.5 rounded">
              {exam.session} Session
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold font-display text-brand-900">
            {exam.courseName}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Hall Seating Layout: <span className="font-bold text-brand-900">{exam.venue}</span>
          </p>
        </div>

        {/* Target Allocation Banner */}
        <div className="bg-gradient-to-r from-brand-600 to-brand-800 text-white rounded-2xl p-4 mb-6 shadow-md flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
              <Armchair className="w-5 h-5 text-sky-200" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-wider text-sky-200 font-bold block">
                Your Confirmed Allocation
              </span>
              <h4 className="text-base font-extrabold text-white">
                {exam.row} • {exam.bench}
              </h4>
            </div>
          </div>
          <div className="text-right text-xs">
            <span className="block text-sky-200">Session Timing</span>
            <span className="font-mono font-bold">{exam.time}</span>
          </div>
        </div>

        {/* Podium / Black Board Indicator */}
        <div className="text-center mb-6">
          <div className="w-3/4 mx-auto py-1.5 bg-slate-800 text-white text-[11px] font-bold rounded-lg tracking-wider uppercase shadow-xs">
            [ FRONT / EXAMINER PODIUM &amp; WHITEBOARD ]
          </div>
        </div>

        {/* Visual Seating Grid */}
        <div className="bg-brand-50/50 border border-brand-100 rounded-2xl p-4 sm:p-5 mb-5">
          <div className="grid grid-cols-12 gap-1.5 text-center">
            {/* Row indicator & benches */}
            {rows.map((rowNum) => {
              const isTargetRow = rowNum === targetRow;

              return (
                <React.Fragment key={rowNum}>
                  <div className="col-span-1 flex items-center justify-center text-[10px] font-mono font-bold text-slate-400">
                    R{rowNum}
                  </div>
                  <div className="col-span-11 grid grid-cols-6 gap-1.5">
                    {columns.map((colLetter) => {
                      const isTargetSeat = isTargetRow && colLetter === targetCol;

                      return (
                        <div
                          key={`${rowNum}-${colLetter}`}
                          className={`py-1.5 rounded-lg text-[10px] font-bold transition flex items-center justify-center ${
                            isTargetSeat
                              ? 'bg-accent-pink text-white shadow-pill ring-2 ring-pink-300 ring-offset-1 animate-pulse'
                              : 'bg-white border border-brand-100 text-slate-600 hover:bg-sky-50'
                          }`}
                          title={`Row ${rowNum}, Bench ${colLetter}`}
                        >
                          {colLetter}
                        </div>
                      );
                    })}
                  </div>
                </React.Fragment>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-4 pt-3 border-t border-brand-100/80 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-500">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-accent-pink"></span> Your Seat ({exam.row} • {exam.bench})
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-white border border-brand-200"></span> Peer Seating
              </span>
            </div>
            <span className="text-brand-600 font-semibold">Strict ID Card Check at AB02 Entrance</span>
          </div>
        </div>

        {/* Important Instructions */}
        <div className="bg-sky-50 border border-sky-100 rounded-2xl p-4 text-xs text-brand-900 flex items-start gap-3">
          <Info className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Report 15 minutes prior to the start bell. Smartwatches, programmable calculators, and study materials must remain placed in the corridor lockers.
          </p>
        </div>
      </div>
    </div>
  );
};
