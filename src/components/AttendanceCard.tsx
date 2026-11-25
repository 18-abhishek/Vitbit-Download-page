import React, { useState } from 'react';
import { CheckCircle2, Plus, Minus, RotateCcw, AlertTriangle, ShieldCheck } from 'lucide-react';
import { AttendanceCourse } from '../types';

interface AttendanceCardProps {
  courses: AttendanceCourse[];
}

export const AttendanceCard: React.FC<AttendanceCardProps> = ({ courses: initialCourses }) => {
  const [courses, setCourses] = useState<AttendanceCourse[]>(initialCourses);
  const [targetPercentage, setTargetPercentage] = useState<number>(75);
  const [showSimulateControls, setShowSimulateControls] = useState<boolean>(false);

  // Helper calculation for skip margin or classes needed
  const calculateMargin = (attended: number, total: number, target: number) => {
    const currentPercent = (attended / total) * 100;
    const targetDecimal = target / 100;

    if (currentPercent >= target) {
      // Can skip: how many consecutive absences before dropping below target
      // (attended) / (total + x) >= targetDecimal => attended >= targetDecimal * total + targetDecimal * x => x <= (attended - targetDecimal * total) / targetDecimal
      const canSkip = Math.floor((attended - targetDecimal * total) / targetDecimal);
      return {
        status: 'safe' as const,
        margin: Math.max(0, canSkip),
        text: `+${Math.max(0, canSkip)} can skip`,
      };
    } else {
      // Need classes: (attended + x) / (total + x) >= targetDecimal => attended + x >= targetDecimal * total + targetDecimal * x => x(1 - targetDecimal) >= targetDecimal * total - attended
      const need = Math.ceil((targetDecimal * total - attended) / (1 - targetDecimal));
      return {
        status: 'danger' as const,
        margin: Math.max(1, need),
        text: `Need ${Math.max(1, need)} classes`,
      };
    }
  };

  const handleAttend = (id: string) => {
    setCourses((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, attended: c.attended + 1, total: c.total + 1 } : c
      )
    );
  };

  const handleMiss = (id: string) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, total: c.total + 1 } : c))
    );
  };

  const handleReset = () => {
    setCourses(initialCourses);
  };

  // Overall average
  const totalAttended = courses.reduce((acc, c) => acc + c.attended, 0);
  const totalConducted = courses.reduce((acc, c) => acc + c.total, 0);
  const avgPercent = Math.round((totalAttended / totalConducted) * 100);

  return (
    <div
      className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-brand-100/90 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
      id="attendance"
    >
      <div>
        {/* Header row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-brand-600 border border-brand-100 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-display text-brand-900 leading-tight">
                Attendance Skip Calculator
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200 flex-shrink-0 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Safe Buffer: {avgPercent}% Avg
            </span>
            <button
              onClick={() => setShowSimulateControls(!showSimulateControls)}
              className="text-[11px] font-bold text-brand-600 hover:text-brand-800 bg-brand-50 hover:bg-brand-100 px-2.5 py-1 rounded-full border border-brand-200 transition cursor-pointer"
              title="Toggle interactive attendance simulation"
            >
              {showSimulateControls ? 'Hide Controls' : 'Simulate'}
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-500 font-medium mb-3">
          Automatic margin simulation for all enrolled theory and lab credits
        </p>

        <p className="text-sm text-slate-600 leading-relaxed mb-6">
          Never get surprised by debarment. VITBIT computes the precise threshold: knowing if you can skip up to 7 upcoming classes or if you need 4 consecutive attendances to return to {targetPercentage}%.
        </p>

        {/* Interactive Simulation Bar */}
        {showSimulateControls && (
          <div className="mb-5 p-3.5 bg-sky-50/70 border border-sky-200 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-brand-900">Target Threshold:</span>
              <div className="inline-flex rounded-lg border border-brand-200 bg-white p-0.5">
                {[75, 80, 85].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTargetPercentage(t)}
                    className={`px-2 py-0.5 rounded text-xs font-bold transition ${
                      targetPercentage === t
                        ? 'bg-brand-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-brand-700'
                    }`}
                  >
                    {t}%
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-500">
                Tap + / - on courses below to test scenarios
              </span>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-brand-700 bg-white px-2 py-1 rounded border border-slate-200"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>
          </div>
        )}

        {/* Visual Progress & Risk Indicators */}
        <div className="space-y-4 bg-brand-50/50 p-5 rounded-2xl border border-brand-100/80">
          {courses.slice(0, 3).map((course) => {
            const percent = Math.round((course.attended / course.total) * 100);
            const marginData = calculateMargin(course.attended, course.total, targetPercentage);
            const isSafe = percent >= targetPercentage;

            return (
              <div key={course.id} className="group">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs font-bold mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-brand-900 font-bold">
                      {course.code}: {course.name}
                    </span>
                    {showSimulateControls && (
                      <div className="flex items-center gap-1 ml-1 opacity-90">
                        <button
                          onClick={() => handleAttend(course.id)}
                          className="w-5 h-5 bg-emerald-600 hover:bg-emerald-700 text-white rounded flex items-center justify-center text-[10px]"
                          title="Simulate Attend (+1)"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleMiss(course.id)}
                          className="w-5 h-5 bg-rose-600 hover:bg-rose-700 text-white rounded flex items-center justify-center text-[10px]"
                          title="Simulate Miss (-1)"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-slate-500 font-medium">
                      {course.attended}/{course.total} classes
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-extrabold transition-colors ${
                        isSafe
                          ? percent === 100
                            ? 'text-emerald-700 bg-emerald-100'
                            : 'text-emerald-700 bg-emerald-100'
                          : 'text-rose-700 bg-rose-100'
                      }`}
                    >
                      {percent}% ({marginData.text})
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-200/80 rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      course.id === 'cse2006' || percent < targetPercentage
                        ? 'bg-gradient-to-r from-rose-500 to-rose-600'
                        : percent === 100
                        ? 'bg-gradient-to-r from-emerald-500 to-emerald-600'
                        : 'bg-gradient-to-r from-brand-500 to-brand-700'
                    }`}
                    style={{ width: `${Math.min(100, Math.max(5, percent))}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
