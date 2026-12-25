"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AttendanceCard } from "@/components/AttendanceCard";
import { ExamCard } from "@/components/ExamCard";
import { MarksCard } from "@/components/MarksCard";
import { CalendarCard } from "@/components/CalendarCard";
import { TimetableProfileCard } from "@/components/TimetableProfileCard";
import { ScreensShowcase } from "@/components/ScreensShowcase";
import { InstallGuide } from "@/components/InstallGuide";
import { SecuritySection } from "@/components/SecuritySection";
import { ReleasesSection } from "@/components/ReleasesSection";
import { FaqSection } from "@/components/FaqSection";
import { DownloadSection } from "@/components/DownloadSection";
import { Footer } from "@/components/Footer";
import { DownloadModal } from "@/components/DownloadModal";
import { ImageLightboxModal } from "@/components/ImageLightboxModal";
import { MarksDetailModal } from "@/components/MarksDetailModal";
import { SeatMapModal } from "@/components/SeatMapModal";
import {
  initialAttendanceCourses,
  mockExams,
  initialSubjectGrades,
  appScreens,
} from "@/data/mockData";
import { ExamDetail, SubjectGrade } from "@/types";

export function App() {
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isMarksModalOpen, setIsMarksModalOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<SubjectGrade | undefined>(undefined);
  const [seatMapExam, setSeatMapExam] = useState<ExamDetail | null>(null);

  const handleOpenMarksDetails = (grade?: SubjectGrade) => {
    setSelectedSubject(grade);
    setIsMarksModalOpen(true);
  };

  return (
    <div className="relative w-full bg-[#F4F7FB] min-h-screen font-sans selection:bg-[#1E3453] selection:text-white overflow-x-hidden">
      <main className="relative w-full bg-[#F4F7FB] text-[#0F172A]">
        <Navbar onDownloadClick={() => setIsDownloadModalOpen(true)} />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 space-y-16 sm:space-y-20">
          <Hero
            onDownloadClick={() => setIsDownloadModalOpen(true)}
            onScreenClick={(idx) => setLightboxIndex(idx)}
          />

          {/* Interactive Features Bento Grid */}
          <section className="scroll-mt-24" id="features">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7">
                <AttendanceCard courses={initialAttendanceCourses} />
              </div>
              <div className="lg:col-span-5">
                <ExamCard
                  exams={mockExams}
                  onOpenSeatMap={(exam) => setSeatMapExam(exam)}
                />
              </div>
              <div className="lg:col-span-6">
                <MarksCard
                  grades={initialSubjectGrades}
                  onOpenDetails={handleOpenMarksDetails}
                />
              </div>
              <CalendarCard />
              <TimetableProfileCard />
            </div>
          </section>

          <ScreensShowcase
            screens={appScreens}
            onScreenClick={(idx) => setLightboxIndex(idx)}
          />

          <InstallGuide onDownloadClick={() => setIsDownloadModalOpen(true)} />

          <SecuritySection />

          <ReleasesSection />

          <FaqSection />

          <DownloadSection onDownloadClick={() => setIsDownloadModalOpen(true)} />
        </div>

        <Footer />
      </main>

      {/* Interactive Modals */}
      <DownloadModal
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
      />

      <ImageLightboxModal
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        screens={appScreens}
        currentIndex={lightboxIndex ?? 0}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />

      <MarksDetailModal
        key={selectedSubject?.code ?? "default"}
        isOpen={isMarksModalOpen}
        onClose={() => setIsMarksModalOpen(false)}
        selectedSubject={selectedSubject}
        allSubjects={initialSubjectGrades}
      />

      <SeatMapModal
        isOpen={seatMapExam !== null}
        onClose={() => setSeatMapExam(null)}
        exam={seatMapExam ?? mockExams[0]}
      />
    </div>
  );
}

export default App;
