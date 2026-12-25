"use client";

import * as React from "react";
import { useEffect } from "react";
import { X } from "lucide-react";
import { CurtainRevealContainer } from "@/components/ui/motion-footer";

export type LegalPageType = "privacy" | "terms";

interface LegalSectionItem {
  heading: string;
  body?: string;
}

const PRIVACY_SECTIONS: LegalSectionItem[] = [
  {
    heading: "1. Overview & Architecture",
    body: "VITBIT operates on a client-first, privacy-by-design architecture. The application connects directly to official VTOP servers (vtop.vitbhopal.ac.in) over encrypted HTTPS/TLS. There is NO intermediate application server or backend database storing your academic records, attendance, marks, or timetable.",
  },
  {
    heading: "2. Credentials & Keystore Security",
    body: "If you choose 'Remember Me', your student registration number and password are encrypted on-device using the hardware-backed Android KeyStore system with AES-256-GCM encryption and authenticated data tags. Your plaintext credentials never leave your physical device under any circumstances.",
  },
  {
    heading: "3. Local Caching & Data Control",
    body: "Academic data (attendance, timetable, marks, grades, exam schedules) is stored strictly on your local device using encrypted/private application sandboxed storage. You can clear this data at any time via App Settings or by signing out.",
  },
  {
    heading: "4. CAPTCHA Handling",
    body: "When automated OCR is unavailable, CAPTCHA image challenges from VTOP are rendered directly to your screen for manual verification. No credentials or personal data are ever transmitted during CAPTCHA challenge processing.",
  },
  {
    heading: "5. Push Notifications & Crash Diagnostics",
  },
];

const TERMS_SECTIONS: LegalSectionItem[] = [
  {
    heading: "1. Academic Companion Disclaimer",
    body: "VITBIT is an independent student companion tool created to enhance access to academic schedules, attendance, and grades. It is not an official product of VIT Bhopal University. Official records on the web portal remain authoritative.",
  },
  {
    heading: "2. Permitted Use",
    body: "The application is provided solely for personal, non-commercial educational use by enrolled students. Users must not attempt to reverse engineer or use automated scripts to abuse university servers.",
  },
  {
    heading: "3. Account Responsibility",
    body: "You are solely responsible for keeping your device secure and managing your credentials. Always sign out or clear saved credentials when transferring device possession.",
  },
  {
    heading: "4. Limitation of Liability",
    body: "The developers provide this application on an 'AS-IS' basis without warranties of any kind. We are not liable for scheduling discrepancies, server downtimes, or attendance miscalculations.",
  },
];

interface LegalRevealSectionProps {
  page: LegalPageType;
  onClose: () => void;
}

export const LegalRevealSection: React.FC<LegalRevealSectionProps> = ({ page, onClose }) => {
  const isPrivacy = page === "privacy";
  const title = isPrivacy ? "Privacy Policy" : "Terms of Service";
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <CurtainRevealContainer ariaLabel={title} contentClassName="px-4 py-6 sm:px-6 md:px-10" deps={[page]}>
      <div className="w-full max-w-3xl max-h-[86vh] flex flex-col bg-white rounded-3xl border border-[#DCE4EE] shadow-card overflow-hidden">
        {/* Header with Title & Close Button */}
        <div className="flex items-center justify-between gap-4 px-6 py-5 sm:px-8 sm:py-6 border-b border-[#DCE4EE] bg-white shrink-0">
          <div>
            <span className="text-[11px] font-bold tracking-widest uppercase text-[#1D4ED8] block mb-1">
              VITBIT Legal
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[#0F172A] tracking-tight">
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full footer-glass-pill text-xs sm:text-sm font-semibold cursor-pointer shrink-0"
            aria-label={`Close ${title}`}
          >
            <X className="w-4 h-4" />
            <span>Close</span>
          </button>
        </div>

        {/* Independently Scrollable Legal Content */}
        <div className="overflow-y-auto custom-scrollbar flex-1 px-6 py-6 sm:px-8 sm:py-7 space-y-6">
          {sections.map((section) => (
            <div key={section.heading} className="space-y-2">
              <h3 className="text-base sm:text-lg font-bold font-display text-[#0F172A]">
                {section.heading}
              </h3>
              {section.body && (
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#52647A]">
                  {section.body}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </CurtainRevealContainer>
  );
};

export default LegalRevealSection;
