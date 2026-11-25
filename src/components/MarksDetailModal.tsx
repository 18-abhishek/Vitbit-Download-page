import React, { useState } from 'react';
import { X, Award, Calculator, Info, Check } from 'lucide-react';
import { SubjectGrade } from '../types';

interface MarksDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedSubject?: SubjectGrade;
  allSubjects: SubjectGrade[];
}

export const MarksDetailModal: React.FC<MarksDetailModalProps> = ({
  isOpen,
  onClose,
  selectedSubject,
  allSubjects,
}) => {
  const [activeCode, setActiveCode] = useState<string>(
    selectedSubject ? selectedSubject.code : allSubjects[0].code
  );

  if (!isOpen) return null;

  const currentSubject = allSubjects.find((s) => s.code === activeCode) || allSubjects[0];

  // Calculation of internal weighted score out of 50
  // CAT-1 (15%), CAT-2 (15%), DA (10%), Quiz (10%)
  const cat1Weighted = ((currentSubject.cat1 / 15) * 15).toFixed(1);
  const cat2Weighted = ((currentSubject.cat2 / 50) * 15).toFixed(1);
  const daWeighted = ((currentSubject.da / 10) * 10).toFixed(1);
  const quizWeighted = ((currentSubject.quiz / 10) * 10).toFixed(1);
  const totalInternal = (
    parseFloat(cat1Weighted) +
    parseFloat(cat2Weighted) +
    parseFloat(daWeighted) +
    parseFloat(quizWeighted)
  ).toFixed(1);

  // Target FAT marks for grade bands
  const targetForS = Math.max(0, Math.ceil(((90 - parseFloat(totalInternal)) / 50) * 100));
  const targetForA = Math.max(0, Math.ceil(((80 - parseFloat(totalInternal)) / 50) * 100));
  const targetForB = Math.max(0, Math.ceil(((70 - parseFloat(totalInternal)) / 50) * 100));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-brand-100 relative max-h-[90vh] overflow-y-auto custom-scrollbar">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          aria-label="Close marks details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold font-display text-brand-900">
              Continuous Assessment Breakdown
            </h3>
            <p className="text-xs text-slate-500">Internal components calculated into prospective GP</p>
          </div>
        </div>

        {/* Subject tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 custom-scrollbar">
          {allSubjects.map((sub) => (
            <button
              key={sub.code}
              onClick={() => setActiveCode(sub.code)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                sub.code === activeCode
                  ? 'bg-brand-600 text-white shadow-pill'
                  : 'bg-brand-50/80 text-brand-800 hover:bg-brand-100 border border-brand-100'
              }`}
            >
              {sub.code}
            </button>
          ))}
        </div>

        {/* Subject Overview Card */}
        <div className="bg-brand-50/70 border border-brand-100 rounded-2xl p-5 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600">
                {currentSubject.code} • {currentSubject.credits} Credits
              </span>
              <h4 className="text-lg font-extrabold text-brand-900">
                {currentSubject.name}
              </h4>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-500 block uppercase font-bold">Current Standing</span>
              <span className="text-xl font-extrabold text-brand-900">
                {totalInternal} <span className="text-xs text-slate-500 font-normal">/ 50 (Internal)</span>
              </span>
            </div>
          </div>

          {/* Component Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white rounded-xl p-3 border border-brand-100 shadow-xs">
              <span className="text-[10px] text-slate-500 font-bold block uppercase">CAT-1 (15%)</span>
              <span className="text-base font-extrabold text-brand-900">
                {currentSubject.cat1} <span className="text-xs text-slate-400 font-normal">/ 15</span>
              </span>
            </div>

            <div className="bg-white rounded-xl p-3 border border-brand-100 shadow-xs">
              <span className="text-[10px] text-slate-500 font-bold block uppercase">CAT-2 (15%)</span>
              <span className="text-base font-extrabold text-brand-900">
                {currentSubject.cat2} <span className="text-xs text-slate-400 font-normal">/ 50</span>
              </span>
            </div>

            <div className="bg-white rounded-xl p-3 border border-brand-100 shadow-xs">
              <span className="text-[10px] text-slate-500 font-bold block uppercase">Assignments</span>
              <span className="text-base font-extrabold text-brand-900">
                {currentSubject.da} <span className="text-xs text-slate-400 font-normal">/ 10</span>
              </span>
            </div>

            <div className="bg-white rounded-xl p-3 border border-brand-100 shadow-xs">
              <span className="text-[10px] text-slate-500 font-bold block uppercase">Quizzes (10%)</span>
              <span className="text-base font-extrabold text-brand-900">
                {currentSubject.quiz} <span className="text-xs text-slate-400 font-normal">/ 10</span>
              </span>
            </div>
          </div>
        </div>

        {/* FAT Target Predictor */}
        <div className="bg-white border border-brand-200 rounded-2xl p-5 mb-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Calculator className="w-4 h-4 text-brand-600" />
            <h5 className="text-xs font-extrabold uppercase tracking-wider text-brand-900">
              Required Final Assessment (FAT) Score Simulator
            </h5>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
              <span className="text-xs font-bold text-emerald-800 block">Grade S (10 GP)</span>
              <span className="text-lg font-extrabold text-emerald-900">{targetForS}%</span>
              <span className="text-[10px] text-emerald-700 block mt-0.5">Needed in FAT</span>
            </div>

            <div className="p-3 rounded-xl bg-sky-50 border border-sky-200">
              <span className="text-xs font-bold text-sky-800 block">Grade A (9 GP)</span>
              <span className="text-lg font-extrabold text-sky-900">{targetForA}%</span>
              <span className="text-[10px] text-sky-700 block mt-0.5">Needed in FAT</span>
            </div>

            <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200">
              <span className="text-xs font-bold text-indigo-800 block">Grade B (8 GP)</span>
              <span className="text-lg font-extrabold text-indigo-900">{targetForB}%</span>
              <span className="text-[10px] text-indigo-700 block mt-0.5">Needed in FAT</span>
            </div>
          </div>
        </div>

        <div className="text-right">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-brand-600 text-white font-bold text-xs shadow-pill hover:bg-brand-700 transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
