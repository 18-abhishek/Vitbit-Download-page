import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AttendanceCard } from './components/AttendanceCard';
import { ExamCard } from './components/ExamCard';
import { MarksCard } from './components/MarksCard';
import { CalendarCard } from './components/CalendarCard';
import { ScreensShowcase } from './components/ScreensShowcase';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';

// Modals
import { DownloadModal } from './components/DownloadModal';
import { SeatMapModal } from './components/SeatMapModal';
import { MarksDetailModal } from './components/MarksDetailModal';
import { ImageLightboxModal } from './components/ImageLightboxModal';

// Mock Data
import {
  initialAttendanceCourses,
  mockExams,
  initialSubjectGrades,
  appScreens,
} from './data/mockData';
import { ExamDetail, SubjectGrade } from './types';

export const App: React.FC = () => {
  // Modal states
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [isSeatMapOpen, setIsSeatMapOpen] = useState(false);
  const [selectedExam, setSelectedExam] = useState<ExamDetail>(mockExams[0]);

  const [isMarksDetailOpen, setIsMarksDetailOpen] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState<SubjectGrade | undefined>(undefined);

  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  const handleOpenSeatMap = (exam: ExamDetail) => {
    setSelectedExam(exam);
    setIsSeatMapOpen(true);
  };

  const handleOpenMarksDetail = (grade?: SubjectGrade) => {
    setSelectedGrade(grade);
    setIsMarksDetailOpen(true);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-brand-600 selection:text-white">
      {/* Ambient Organic Backdrop Gradients */}
      <div className="soft-bubble w-[520px] h-[520px] bg-sky-200/40 -top-24 -left-20"></div>
      <div className="soft-bubble w-[640px] h-[640px] bg-blue-200/35 top-[480px] -right-32"></div>
      <div className="soft-bubble w-[700px] h-[700px] bg-brand-100/50 top-[1300px] -left-40"></div>
      <div className="soft-bubble w-[600px] h-[600px] bg-cyan-100/40 bottom-[200px] right-0"></div>

      {/* 1. NAVBAR */}
      <Navbar onDownloadClick={() => setIsDownloadModalOpen(true)} />

      {/* MAIN CONTENT CONTAINER */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 relative z-10 pt-4 pb-20 space-y-16 sm:space-y-20">
        {/* 2. HERO SECTION */}
        <Hero
          onDownloadClick={() => setIsDownloadModalOpen(true)}
          onScreenClick={handleOpenLightbox}
        />

        {/* 3. FEATURES SECTION */}
        <section className="scroll-mt-24" id="features">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-brand-100">
            <div>
              <span className="text-xs font-extrabold tracking-widest text-brand-600 uppercase mb-1 block">
                Engineered For Scholars
              </span>
              <h2 className="text-3xl font-extrabold font-display text-brand-900">
                Built for Every Part of Your Semester
              </h2>
            </div>
            <p className="text-sm text-slate-500 mt-2 md:mt-0 max-w-md">
              Zero spreadsheet calculations. High precision algorithms keep you ahead of university regulations and assessment deadlines.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Card 1: Attendance Margin Calculator */}
            <AttendanceCard courses={initialAttendanceCourses} />

            {/* Card 2: Live Exam & Seating Finder */}
            <ExamCard exams={mockExams} onOpenSeatMap={handleOpenSeatMap} />

            {/* Card 3: Granular Assessment Marks & Weightages */}
            <MarksCard grades={initialSubjectGrades} onOpenDetails={handleOpenMarksDetail} />

            {/* Card 4: Academic Calendar & Instructional Days */}
            <CalendarCard />
          </div>
        </section>

        {/* 4. SCREENS SHOWCASE */}
        <ScreensShowcase screens={appScreens} onScreenClick={handleOpenLightbox} />

        {/* 5. BOTTOM DOWNLOAD BANNER */}
        <DownloadSection onDownloadClick={() => setIsDownloadModalOpen(true)} />
      </main>

      {/* 6. FOOTER */}
      <Footer />

      {/* MODALS */}
      <DownloadModal
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
      />

      <SeatMapModal
        isOpen={isSeatMapOpen}
        onClose={() => setIsSeatMapOpen(false)}
        exam={selectedExam}
      />

      <MarksDetailModal
        isOpen={isMarksDetailOpen}
        onClose={() => setIsMarksDetailOpen(false)}
        selectedSubject={selectedGrade}
        allSubjects={initialSubjectGrades}
      />

      <ImageLightboxModal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        screens={appScreens}
        currentIndex={lightboxIndex}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
};

export default App;
