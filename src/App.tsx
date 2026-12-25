"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
import { LegalRevealSection, LegalPageType } from "@/components/LegalRevealSection";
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

  const [activeLegalPage, setActiveLegalPage] = useState<LegalPageType | null>(null);
  const returnScrollYRef = useRef<number>(0);
  const isTransitioningRef = useRef<boolean>(false);
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }
      if (scrollCleanupRef.current) {
        scrollCleanupRef.current();
      }
    };
  }, []);

  const handleOpenLegal = useCallback(
    (page: LegalPageType) => {
      if (isTransitioningRef.current) return;

      if (activeLegalPage === null) {
        returnScrollYRef.current = window.scrollY;
      }

      isTransitioningRef.current = true;
      setActiveLegalPage(page);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          window.scrollTo({
            top: document.documentElement.scrollHeight - window.innerHeight,
            behavior: "smooth",
          });
        });
      });

      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = setTimeout(() => {
        isTransitioningRef.current = false;
      }, 600);
    },
    [activeLegalPage]
  );

  const handleCloseLegal = useCallback(() => {
    if (isTransitioningRef.current || activeLegalPage === null) return;

    isTransitioningRef.current = true;
    const targetY = Math.max(0, returnScrollYRef.current);

    const finalizeClose = () => {
      if (scrollCleanupRef.current) {
        scrollCleanupRef.current();
        scrollCleanupRef.current = null;
      }
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }
      setActiveLegalPage(null);
      isTransitioningRef.current = false;
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    const onScroll = () => {
      if (Math.abs(window.scrollY - targetY) <= 4) {
        finalizeClose();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    scrollCleanupRef.current = () => window.removeEventListener("scroll", onScroll);

    window.scrollTo({
      top: targetY,
      behavior: "smooth",
    });

    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = setTimeout(finalizeClose, 1000);
  }, [activeLegalPage]);

  const handleOpenMarksDetails = (grade?: SubjectGrade) => {
    setSelectedSubject(grade);
    setIsMarksModalOpen(true);
  };

  return (
    <div className="relative w-full bg-[#F4F7FB] min-h-screen font-sans selection:bg-[#1E3453] selection:text-white overflow-x-hidden">
      <main className="relative z-10 w-full bg-[#F4F7FB] text-[#0F172A] border-b border-[#DCE4EE] shadow-md rounded-b-3xl pb-16">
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

        <Footer
          onOpenPrivacy={() => handleOpenLegal("privacy")}
          onOpenTerms={() => handleOpenLegal("terms")}
        />
      </main>

      {activeLegalPage && (
        <LegalRevealSection page={activeLegalPage} onClose={handleCloseLegal} />
      )}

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
