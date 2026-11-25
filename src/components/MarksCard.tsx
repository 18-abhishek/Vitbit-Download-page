import React, { useState } from 'react';
import { BarChart3, ChevronRight, Sliders, ExternalLink } from 'lucide-react';
import { SubjectGrade } from '../types';

interface MarksCardProps {
  grades: SubjectGrade[];
  onOpenDetails: (grade?: SubjectGrade) => void;
}

export const MarksCard: React.FC<MarksCardProps> = ({ grades: initialGrades, onOpenDetails }) => {
  const [grades, setGrades] = useState<SubjectGrade[]>(initialGrades);
  const [viewMode, setViewMode] = useState<'table' | 'image'>('table');

  // Calculate weighted GPA
  const totalCredits = grades.reduce((acc, g) => acc + g.credits, 0);
  const totalGradePoints = grades.reduce((acc, g) => acc + g.gradePoint * g.credits, 0);
  const calculatedGPA = (totalGradePoints / totalCredits).toFixed(2);

  // Grade badge styling mapping
  const getGradeBadgeStyle = (grade: string) => {
    switch (grade) {
      case 'A+':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'A':
        return 'bg-sky-100 text-brand-800 border-sky-200';
      case 'B+':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'B':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'C':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div
      className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-7 border border-brand-100/90 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
      id="marks"
    >
      <div>
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center flex-shrink-0">
              <BarChart3 className="w-5 h-5 stroke-[2.2]" />
            </div>
            <h3 className="text-xl font-bold font-display text-brand-900 leading-tight">
              Assessment Marks &amp; Weightages
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200 flex-shrink-0">
              Grade Points: {calculatedGPA} (A)
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-500 font-medium mb-4">
          CAT-1, CAT-2, DA assignments, and quiz analytics calculated into prospective GP
        </p>

        {/* View Toggle Bar (Interactive Table vs Native Screen Preview) */}
        <div className="flex items-center justify-between mb-3 text-xs">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-1 rounded-md font-semibold transition ${
                viewMode === 'table'
                  ? 'bg-white text-brand-900 shadow-xs'
                  : 'text-slate-600 hover:text-brand-900'
              }`}
            >
              Interactive Data
            </button>
            <button
              onClick={() => setViewMode('image')}
              className={`px-3 py-1 rounded-md font-semibold transition ${
                viewMode === 'image'
                  ? 'bg-white text-brand-900 shadow-xs'
                  : 'text-slate-600 hover:text-brand-900'
              }`}
            >
              App Visual
            </button>
          </div>

          <button
            onClick={() => onOpenDetails()}
            className="inline-flex items-center gap-1 font-bold text-brand-600 hover:text-brand-800 text-[11px]"
          >
            <span>CAT Weightage Details</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>

        {/* Content Box */}
        {viewMode === 'table' ? (
          <div className="rounded-2xl border border-brand-100 overflow-hidden shadow-inner bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-brand-50/80 border-b border-brand-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <th className="py-2.5 px-3.5">Code</th>
                    <th className="py-2.5 px-3.5">Course Name</th>
                    <th className="py-2.5 px-3 text-center">Credits</th>
                    <th className="py-2.5 px-3 text-center">Grade</th>
                    <th className="py-2.5 px-3.5 text-right">Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {grades.map((item) => (
                    <tr
                      key={item.code}
                      onClick={() => onOpenDetails(item)}
                      className="hover:bg-sky-50/60 transition cursor-pointer group"
                    >
                      <td className="py-2.5 px-3.5 font-mono font-bold text-brand-800 text-[11px]">
                        {item.code}
                      </td>
                      <td className="py-2.5 px-3.5 font-semibold text-slate-800">
                        {item.name}
                      </td>
                      <td className="py-2.5 px-3 text-center text-slate-500 font-medium">
                        {item.credits}
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[10px] font-extrabold border ${getGradeBadgeStyle(
                            item.grade
                          )}`}
                        >
                          {item.grade}
                        </span>
                      </td>
                      <td className="py-2.5 px-3.5 text-right font-extrabold text-brand-900">
                        {item.gradePoint.toFixed(1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-brand-100 overflow-hidden shadow-inner bg-slate-50">
            <img
              alt="Subject-wise Grades Breakdown"
              className="w-full h-auto object-cover max-h-[220px]"
              src="/assets/marks_table.png"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuA_yi6pGXW0d7-XZdOfaVACZfJ-e6Dklmd35VSNkWTdY5TejDR6tRlmZcJHzvzeD4GT1sUrMBk-45372pc6pOlQ9pCVXwcu1hpbe-A9cegyzC4tf7hhAAiXdRH91WjIP1MPGGIzrwDDPbMb8uWjmhq5DynQNUM43ZFzCKzg--Wtdd7XanHKdin6t7B5Bj2glKan9V3ydt3HB5wmTdI-HV3Gq8F5Ql0Ui7Q3PrlTbLhib_Vq4H5ntviKBA';
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
