"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

// Register ScrollTrigger safely for React
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// -------------------------------------------------------------------------
// 1. THEME-ADAPTIVE INLINE STYLES (VITBIT Core Palette)
// -------------------------------------------------------------------------
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap');

.cinematic-footer-wrapper {
  font-family: 'Plus Jakarta Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
  
  /* Core VITBIT Light Tokens */
  --pill-bg-1: #FFFFFF;
  --pill-bg-2: #EBF1F8;
  --pill-shadow: rgba(30, 52, 83, 0.08);
  --pill-highlight: rgba(255, 255, 255, 0.95);
  --pill-inset-shadow: rgba(220, 228, 238, 0.5);
  --pill-border: #DCE4EE;
  
  --pill-bg-1-hover: #FFFFFF;
  --pill-bg-2-hover: #DCE7F3;
  --pill-border-hover: #1E3453;
  --pill-shadow-hover: rgba(30, 52, 83, 0.16);
  --pill-highlight-hover: #FFFFFF;
}

@keyframes footer-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.7; }
  100% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
}

@keyframes footer-scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@keyframes footer-heartbeat {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 4px rgba(220, 38, 38, 0.4)); }
  15%, 45% { transform: scale(1.2); filter: drop-shadow(0 0 8px rgba(220, 38, 38, 0.6)); }
  30% { transform: scale(1); }
}

.animate-footer-breathe {
  animation: footer-breathe 8s ease-in-out infinite alternate;
}

.animate-footer-scroll-marquee {
  animation: footer-scroll-marquee 40s linear infinite;
}

.animate-footer-heartbeat {
  animation: footer-heartbeat 2s cubic-bezier(0.25, 1, 0.5, 1) infinite;
}

/* Theme Grid Background */
.footer-bg-grid {
  background-size: 60px 60px;
  background-image: 
    linear-gradient(to right, #E2E8F0 1px, transparent 1px),
    linear-gradient(to bottom, #E2E8F0 1px, transparent 1px);
}

/* High-Contrast Royal Blue & Indigo Aurora */
.footer-aurora {
  position: absolute;
  left: 50%;
  top: 40%;
  transform: translate(-50%, -50%);
  width: 640px;
  height: 380px;
  max-width: 90vw;
  border-radius: 50%;
  background: radial-gradient(
    ellipse at 50% 50%, 
    rgba(139, 92, 246, 0.30) 0%, 
    rgba(37, 99, 235, 0.45) 45%, 
    rgba(59, 130, 246, 0.20) 65%,
    transparent 75%
  );
  filter: blur(95px);
  -webkit-filter: blur(95px);
  pointer-events: none;
  z-index: 0;
}

/* Glass Pill Theming (Secondary Buttons & Controls) */
.footer-glass-pill {
  background: rgba(255, 255, 255, 0.72);
  box-shadow: 
      0 12px 32px -8px rgba(30, 52, 83, 0.12), 
      inset 0 1.5px 2px rgba(255, 255, 255, 0.95), 
      inset 0 -1.5px 2px rgba(220, 228, 238, 0.5);
  border: 1px solid rgba(220, 228, 238, 0.9);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  color: #334155;
}

.footer-glass-pill:hover {
  background: rgba(255, 255, 255, 0.92);
  border-color: rgba(30, 52, 83, 0.25);
  box-shadow: 
      0 18px 38px -8px rgba(30, 52, 83, 0.18), 
      inset 0 1.5px 2px rgba(255, 255, 255, 1);
  color: #0F172A;
}

/* Primary Royal Blue Glass Pill */
.footer-primary-glass-pill {
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.92) 0%, rgba(29, 78, 216, 0.96) 100%);
  box-shadow: 
      0 16px 36px -8px rgba(37, 99, 235, 0.45), 
      inset 0 1.5px 2px rgba(255, 255, 255, 0.45), 
      inset 0 -1.5px 2px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  color: #FFFFFF;
}

.footer-primary-glass-pill:hover {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.95) 0%, rgba(30, 64, 175, 0.98) 100%);
  box-shadow: 
      0 22px 46px -6px rgba(37, 99, 235, 0.55), 
      inset 0 1.5px 2px rgba(255, 255, 255, 0.65);
  border-color: rgba(255, 255, 255, 0.5);
}

/* Translucent Accent Text / Background Watermark ("VITBIT") */
.footer-giant-bg-text {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.footer-giant-bg-text span {
  display: inline-block;
  font-size: clamp(5rem, 21vw, 25vw);
  line-height: 0.72;
  font-weight: 900;
  color: #E2E8F0;
  -webkit-text-stroke: 1px #CBD5E1;
  user-select: none;
}

/* Metallic Text Glow */
.footer-text-glow {
  color: #0F172A;
}

/* Crisp Terminal Typewriter Cursor Blink */
@keyframes typewriter-blink {
  0%, 49% {
    opacity: 1;
  }
  50%, 100% {
    opacity: 0;
  }
}

.typewriter-cursor {
  animation: typewriter-blink 0.8s step-start infinite;
}
`;

// -------------------------------------------------------------------------
// 2. REUSABLE CURTAIN REVEAL ANIMATION INFRASTRUCTURE
// -------------------------------------------------------------------------
export interface UseCurtainRevealOptions {
  wrapperRef: React.RefObject<HTMLDivElement | null>;
  revealRefs: Array<React.RefObject<HTMLElement | null>>;
  parallaxRef?: React.RefObject<HTMLElement | null>;
  deps?: React.DependencyList;
}

export function useCurtainReveal({
  wrapperRef,
  revealRefs,
  parallaxRef,
  deps = [],
}: UseCurtainRevealOptions) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!wrapperRef.current) return;

    // React strict mode compatible GSAP context cleanup
    const ctx = gsap.context(() => {
      if (parallaxRef?.current) {
        gsap.fromTo(
          parallaxRef.current,
          { y: "10vh", scale: 0.85, opacity: 0, transformOrigin: "center bottom" },
          {
            y: "0vh",
            scale: 1,
            opacity: 1,
            ease: "power1.out",
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: "top 80%",
              end: "bottom bottom",
              scrub: 1,
            },
          }
        );
      }

      const targets = revealRefs
        .map((r) => r.current)
        .filter((el): el is HTMLElement => el !== null);

      if (targets.length > 0) {
        gsap.fromTo(
          targets,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: "top 40%",
              end: "bottom bottom",
              scrub: 1,
            },
          }
        );
      }
    }, wrapperRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export interface CurtainRevealContainerProps {
  children: React.ReactNode;
  ariaLabel?: string;
  contentClassName?: string;
  deps?: React.DependencyList;
}

export function CurtainRevealContainer({
  children,
  ariaLabel,
  contentClassName,
  deps = [],
}: CurtainRevealContainerProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useCurtainReveal({
    wrapperRef,
    revealRefs: [contentRef],
    deps,
  });

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      <div
        ref={wrapperRef}
        className="relative h-screen w-full"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
        aria-label={ariaLabel}
      >
        <section className="fixed bottom-0 left-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#F4F7FB] text-[#0F172A] cinematic-footer-wrapper">
          {/* Ambient Grid Background */}
          <div className="footer-bg-grid absolute inset-0 z-0 pointer-events-none" />
          {/* Ambient Light Aurora Glow */}
          <div className="footer-aurora animate-footer-breathe pointer-events-none" />

          <div
            ref={contentRef}
            className={cn("relative z-10 w-full flex flex-col items-center justify-center", contentClassName)}
          >
            {children}
          </div>
        </section>
      </div>
    </>
  );
}

// -------------------------------------------------------------------------
// 3. MAGNETIC BUTTON PRIMITIVE (Zero Dependency)
// -------------------------------------------------------------------------
export type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & 
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: React.ElementType;
  };

export const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
    const localRef = useRef<HTMLElement>(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      const element = localRef.current;
      if (!element) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const h = rect.width / 2;
          const w = rect.height / 2;
          const x = e.clientX - rect.left - h;
          const y = e.clientY - rect.top - w;

          gsap.to(element, {
            x: x * 0.65,
            y: y * 0.65,
            rotationX: -y * 0.25,
            rotationY: x * 0.25,
            scale: 1.1,
            ease: "power2.out",
            duration: 0.35,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1.1, 0.35)",
            duration: 1.3,
          });
        };

        element.addEventListener("mousemove", handleMouseMove as any);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener("mousemove", handleMouseMove as any);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    },[]);

    return (
      <Component
        ref={(node: HTMLElement) => {
          (localRef as any).current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) (forwardedRef as any).current = node;
        }}
        className={cn("cursor-pointer", className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

// -------------------------------------------------------------------------
// 3. MAIN COMPONENT
// -------------------------------------------------------------------------
const QUESTIONS = [
  "Tired of VTOP login & captchas?",
  "Which classroom is next?",
  "Last-minute exam seating?",
  "How many classes can I skip?",
];

const MarqueeItem = () => (
  <div className="flex items-center space-x-8 md:space-x-12 px-6">
    <span className="text-white">ON-DEVICE CREDENTIALS</span> <span className="text-[#2563EB]">✦</span>
    <span className="text-white">DIRECT VTOP SYNC</span> <span className="text-[#2563EB]">✦</span>
    <span className="text-white">ZERO ADS</span> <span className="text-[#2563EB]">✦</span>
    <span className="text-white">ZERO TRACKING</span> <span className="text-[#2563EB]">✦</span>
    <span className="text-white">STUDENT BUILT</span> <span className="text-[#2563EB]">✦</span>
    <span className="text-white">AUTO LOGIN</span> <span className="text-[#2563EB]">✦</span>
  </div>
);

export function CinematicFooter() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  const [questionIndex, setQuestionIndex] = React.useState(0);
  const [displayText, setDisplayText] = React.useState("");
  const [isDeleting, setIsDeleting] = React.useState(false);

  useEffect(() => {
    const currentFullText = QUESTIONS[questionIndex];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setQuestionIndex((prev) => (prev + 1) % QUESTIONS.length);
    } else {
      const speed = isDeleting ? 25 : 55;
      timer = setTimeout(() => {
        setDisplayText((prev) =>
          isDeleting
            ? currentFullText.substring(0, prev.length - 1)
            : currentFullText.substring(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, questionIndex]);

  useCurtainReveal({
    wrapperRef,
    parallaxRef: giantTextRef,
    revealRefs: [headingRef, linksRef],
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      
      {/* 
        The "Curtain Reveal" Wrapper:
        It sits in standard flow. Because it has clip-path, its contents
        are ONLY visible within its bounding box. 
      */}
      <div
        ref={wrapperRef}
        className="relative h-screen w-full"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        {/* The actual footer stays fixed to the viewport underneath everything */}
        <footer className="fixed bottom-0 left-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-[#F4F7FB] text-[#0F172A] cinematic-footer-wrapper">
          
          {/* Ambient Grid Background */}
          <div className="footer-bg-grid absolute inset-0 z-0 pointer-events-none" />

          {/* Giant background text */}
          <div
            ref={giantTextRef}
            className="footer-giant-bg-text absolute -bottom-[2vh] md:-bottom-[3vh] inset-x-0 w-full px-4 sm:px-8 md:px-12 pointer-events-none select-none z-0"
          >
            <span>V</span>
            <span>I</span>
            <span>T</span>
            <span>B</span>
            <span>I</span>
            <span>T</span>
          </div>

          {/* 1. Diagonal Sleek Marquee (Top of footer) */}
          <div 
            className="absolute top-14 md:top-18 -left-[5%] w-[110%] overflow-hidden bg-[#0F172A] py-3.5 md:py-4 z-10 shadow-xl"
            style={{ transform: "rotate(-2.5deg)" }}
          >
            <div className="flex w-max animate-footer-scroll-marquee text-xs md:text-sm font-bold tracking-[0.25em] text-white uppercase">
              <MarqueeItem />
              <MarqueeItem />
              <MarqueeItem />
            </div>
          </div>

          {/* 2. Main Center Content */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 mt-16 w-full max-w-5xl mx-auto">
            {/* Ambient Light Aurora Glow - Centered behind heading & primary CTA */}
            <div className="footer-aurora animate-footer-breathe pointer-events-none" />

            <h2
              ref={headingRef}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-[#0F172A] tracking-tight mb-1 text-center relative z-10 min-h-[2.4em] flex flex-col justify-center px-4"
            >
              <span className="inline-block max-w-full">
                {displayText}
                <span className="typewriter-cursor inline-block w-[3px] md:w-[4px] h-[0.85em] bg-[#1D4ED8] ml-1.5 translate-y-[1px] align-baseline rounded-full select-none pointer-events-none" />
              </span>
            </h2>

            {/* Interactive Magnetic Pills Layout */}
            <div ref={linksRef} className="flex flex-col items-center gap-4 w-full">
              {/* Subtitle above CTA */}
              <p className="text-sm md:text-md font-bold tracking-wide text-[#52647A] text-center -mb-1">
                All combined solutions in one single app
              </p>

              {/* Primary CTA (Download Android) */}
              <div className="flex justify-center w-full">
                <MagneticButton
                  as="a"
                  href="https://github.com/18-abhishek/Vitbit-Download-page/releases/download/v1.0.0/vitbit-v1.0.0.apk"
                  download
                  className="footer-primary-glass-pill px-9 py-4 md:px-12 md:py-4.5 rounded-full font-bold text-base md:text-lg flex items-center gap-3.5 group cursor-pointer"
                >
                  <svg className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0004.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0004.5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0222 3.503C15.5902 8.242 13.8533 7.85 12 7.85c-1.8533 0-3.5902.392-5.1369 1.1004L4.841 5.4475a.416.416 0 00-.5676-.1521.416.416 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3436-4.1021-2.6893-7.5743-6.1185-9.4396" />
                  </svg>
                  <span>Download Android</span>
                </MagneticButton>
              </div>

              {/* Secondary Text Links */}
              <div className="flex flex-wrap justify-center gap-3 md:gap-4 w-full mt-1">
                <MagneticButton as="a" href="#" className="footer-glass-pill px-7 py-3 md:px-8 md:py-3.5 rounded-full font-semibold text-xs md:text-sm cursor-pointer">
                  Privacy Policy
                </MagneticButton>
                <MagneticButton as="a" href="#" className="footer-glass-pill px-7 py-3 md:px-8 md:py-3.5 rounded-full font-semibold text-xs md:text-sm cursor-pointer">
                  Terms of Service
                </MagneticButton>
                <MagneticButton as="a" href="#" className="footer-glass-pill px-7 py-3 md:px-8 md:py-3.5 rounded-full font-semibold text-xs md:text-sm cursor-pointer">
                  Support
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* 3. Bottom Bar / Credits */}
          <div className="relative z-20 w-full pb-6 px-6 md:px-12 flex items-center justify-between">
            {/* Left Spacer so center copyright is truly centered */}
            <div className="w-13 h-13 md:w-14 md:h-14 hidden sm:block pointer-events-none" />

            {/* Copyright */}
            <div className="text-[#52647A] text-[10px] md:text-xs font-semibold tracking-widest uppercase text-center flex-1">
              © 2026 VITBIT. ALL RIGHTS RESERVED.
            </div>

            {/* Back to top */}
            <MagneticButton
              as="button"
              onClick={scrollToTop}
              className="w-13 h-13 md:w-14 md:h-14 rounded-full footer-glass-pill flex items-center justify-center cursor-pointer group shrink-0"
              aria-label="Back to top"
            >
              <svg className="w-5 h-5 md:w-6 md:h-6 transform group-hover:-translate-y-1.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
              </svg>
            </MagneticButton>
          </div>
        </footer>
      </div>
    </>
  );
}

export default CinematicFooter;