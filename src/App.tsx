"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Analytics } from "@vercel/analytics/react";
import { CinematicFooter } from "@/components/ui/motion-footer";

type LegalPageType = "privacy" | "terms";

interface LegalSectionItem {
  heading: string;
  body?: string;
  paragraphs?: string[];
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
    paragraphs: [
      "Firebase Cloud Messaging (FCM) is used to deliver campus broadcasts, academic notices, and urgent alerts. FCM generates a unique app/instance registration token associated with your specific device installation. This token acts as a routing address for message delivery through Google Play Services and does not inherently contain your student registration number, password, or academic profile. However, Google infrastructure processes device technical identifiers and message transmission metadata in accordance with Google's privacy policies.",
      "In release and private beta builds, Firebase Crashlytics (operated by Google LLC) is enabled to collect crash stack traces, device hardware models, and operating system versions strictly to identify and fix stability defects. Crashlytics collection is disabled in local debug builds. VITBIT explicitly avoids attaching student credentials, authentication cookies, CSRF tokens, session tokens, CAPTCHA contents, or academic records to crash reports.",
    ],
  },
  {
    heading: "6. Updates & Distribution",
    body: "Private beta updates are delivered via GitHub Releases with SHA-256 cryptographic checksum validation prior to APK package installation.",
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

export function App() {
  const [activeLegalPage, setActiveLegalPage] = useState<LegalPageType | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const curtainRef = useRef<HTMLElement | null>(null);
  const isAnimatingRef = useRef(false);

  const handleOpenLegal = useCallback((page: LegalPageType) => {
    if (isAnimatingRef.current) return;
    if (window.history.state?.legal !== page) {
      window.history.pushState({ legal: page }, "");
    }
    setIsClosing(false);
    setActiveLegalPage(page);
  }, []);

  const handleCloseWithCurtain = useCallback(() => {
    if (activeLegalPage === null || isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsClosing(true);

    const el = curtainRef.current;
    if (!el) {
      isAnimatingRef.current = false;
      setIsClosing(false);
      setActiveLegalPage(null);
      return;
    }

    gsap.to(el, {
      yPercent: -100,
      duration: 0.65,
      ease: "power3.inOut",
      onComplete: () => {
        isAnimatingRef.current = false;
        setIsClosing(false);
        if (window.history.state?.legal) {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }
        setActiveLegalPage(null);
      },
    });
  }, [activeLegalPage]);

  // Animate curtain entering when legal page opens
  useLayoutEffect(() => {
    if (activeLegalPage === null || !curtainRef.current) return;
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        curtainRef.current,
        { yPercent: -100 },
        { yPercent: 0, duration: 0.65, ease: "power3.out" }
      );
    }, curtainRef);

    return () => ctx.revert();
  }, [activeLegalPage]);

  useEffect(() => {
    if (activeLegalPage === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleCloseWithCurtain();
      }
    };

    const onPopState = () => {
      handleCloseWithCurtain();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
    };
  }, [activeLegalPage, handleCloseWithCurtain]);

  const legalTitle = activeLegalPage === "privacy" ? "Privacy Policy" : "Terms of Service";
  const legalSections = activeLegalPage === "privacy" ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  return (
    <div className="relative w-full bg-[#F4F7FB] min-h-[100dvh] font-sans antialiased selection:bg-[#1E3453] selection:text-white overflow-x-hidden">
      {/* Underlying Homepage: visible directly when no legal page is open, or behind the rising curtain on close */}
      {(activeLegalPage === null || isClosing) && (
        <div className={isClosing ? "fixed inset-0 z-0" : "relative z-0"}>
          <CinematicFooter
            onOpenPrivacy={() => handleOpenLegal("privacy")}
            onOpenTerms={() => handleOpenLegal("terms")}
          />
        </div>
      )}

      {/* Full-Screen Legal Curtain Page (no scroll-exit) */}
      {activeLegalPage !== null && (
        <main
          ref={curtainRef}
          className="relative z-10 w-full min-h-screen bg-[#F4F7FB] flex flex-col items-center justify-start text-[#0F172A] pt-8 sm:pt-10 pb-14 shadow-md rounded-b-3xl"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(30,52,83,0.05)_0%,transparent_60%)] pointer-events-none" />

          <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8">
            <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-[#DCE4EE]">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0F172A]">
                {legalTitle}
              </h1>
              <button
                type="button"
                onClick={handleCloseWithCurtain}
                aria-label={`Close ${legalTitle}`}
                className="group p-2.5 text-[#52647A] hover:text-[#0F172A] transition-colors cursor-pointer shrink-0"
              >
                <svg className="w-8 h-8 transition-transform duration-300 ease-out group-hover:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-5">
              {legalSections.map((section) => (
                <section key={section.heading} className="space-y-2">
                  <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#0F172A]">
                    {section.heading}
                  </h2>
                  {section.body && (
                    <p className="text-[15px] sm:text-base leading-[1.75] text-[#475569]">
                      {section.body}
                    </p>
                  )}
                  {section.paragraphs?.map((paragraph, idx) => (
                    <p key={idx} className="text-[15px] sm:text-base leading-[1.75] text-[#475569]">
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </main>
      )}
      <Analytics />
    </div>
  );
}

export default App;
