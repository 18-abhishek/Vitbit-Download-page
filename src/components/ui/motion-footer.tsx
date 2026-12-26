"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { trackApkDownloadClick } from "@/lib/analytics";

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

/* Dual-Layer Social Icon Animations */
@keyframes social-outer-float {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-2.5px) scale(1.03); }
}

@keyframes social-wa-pulse {
  0%, 100% { transform: scale(1); opacity: 0.96; }
  50% { transform: scale(1.045); opacity: 1; }
}

@keyframes social-wa-handset {
  0%, 60%, 100% { transform: rotate(0deg); }
  68% { transform: rotate(-10deg); }
  76% { transform: rotate(8deg); }
  84% { transform: rotate(-6deg); }
  92% { transform: rotate(4deg); }
}

@keyframes social-tg-plane {
  0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
  50% { transform: translate(1.6px, -1.4px) rotate(-4deg); }
}

@keyframes social-gmail-flap {
  0%, 100% { transform: scaleY(1) translateY(0px); }
  50% { transform: scaleY(0.9) translateY(-0.5px); }
}

.social-icon-outer-wa {
  animation: social-outer-float 4.6s ease-in-out infinite;
}

.social-icon-outer-tg {
  animation: social-outer-float 5.1s ease-in-out -1.4s infinite;
}

.social-icon-outer-gm {
  animation: social-outer-float 4.3s ease-in-out -0.7s infinite;
}

.btn-float-download {
  animation: social-outer-float 4.8s ease-in-out -0.4s infinite;
}

.btn-float-privacy {
  animation: social-outer-float 4.5s ease-in-out -1.1s infinite;
}

.btn-float-terms {
  animation: social-outer-float 5.0s ease-in-out -2.2s infinite;
}

.btn-float-support {
  animation: social-outer-float 4.6s ease-in-out -0.8s infinite;
}

.social-wa-bg {
  transform-origin: center;
  animation: social-wa-pulse 3.6s ease-in-out infinite;
}

.social-wa-handset {
  transform-origin: 16px 16px;
  animation: social-wa-handset 3.2s ease-in-out infinite;
}

.social-tg-plane {
  transform-origin: 16px 16px;
  animation: social-tg-plane 3.4s ease-in-out infinite;
}

.social-gmail-flap {
  transform-origin: 12px 6.5px;
  animation: social-gmail-flap 3.1s ease-in-out infinite;
}

.social-link:hover .social-wa-handset {
  animation-duration: 1.8s;
}

.social-link:hover .social-tg-plane {
  transform: translate(2.4px, -2px) rotate(-6deg);
}

.social-link:hover .social-gmail-flap {
  animation-duration: 1.7s;
}

@media (prefers-reduced-motion: reduce) {
  .social-icon-outer-wa,
  .social-icon-outer-tg,
  .social-icon-outer-gm,
  .btn-float-download,
  .btn-float-privacy,
  .btn-float-terms,
  .btn-float-support,
  .social-wa-bg,
  .social-wa-handset,
  .social-tg-plane,
  .social-gmail-flap {
    animation: none !important;
    transition: none !important;
    transform: none !important;
  }
}

/* Mobile-only (<640px) one-screen 100dvh composition; desktop/tablet untouched */
@media (max-width: 639px) {
  .vitbit-watermark {
    bottom: max(0.5rem, env(safe-area-inset-bottom, 0px));
    padding-left: 0.75rem;
    padding-right: 0.75rem;
  }

  .vitbit-watermark span {
    font-size: clamp(3.75rem, 19vw, 5.25rem);
    line-height: 0.88;
  }

  .vitbit-marquee {
    top: calc(1.5rem + env(safe-area-inset-top, 0px));
    padding-top: 0.625rem;
    padding-bottom: 0.625rem;
  }

  .vitbit-hero-content {
    justify-content: center;
    padding-top: calc(4.25rem + env(safe-area-inset-top, 0px));
    padding-bottom: clamp(0.5rem, calc(9dvh - 2.5rem), 2rem);
    padding-left: 1rem;
    padding-right: 1rem;
  }

  .vitbit-cta-group {
    padding-top: 2.5rem;
  }

  .vitbit-headline {
    font-size: clamp(2.5rem, 8.5vw, 3.5rem);
    line-height: 1.08;
    height: 3.36em;
    min-height: 3.36em;
    margin-bottom: clamp(2rem, 4.2dvh, 2.5rem);
  }

  .vitbit-subtitle {
    font-size: clamp(0.875rem, 3.6vw, 0.96875rem);
    margin-bottom: clamp(1.5rem, 3.2dvh, 1.875rem);
  }

  .vitbit-download-wrap {
    margin-bottom: 1.5rem;
  }

  .vitbit-download-btn {
    padding: 0.875rem 2rem;
    font-size: 0.9375rem;
  }

  .vitbit-pills-group {
    display: grid;
    grid-template-columns: repeat(2, max-content);
    justify-content: center;
    gap: 0.875rem 0.75rem;
    margin-bottom: 1.375rem;
  }

  .vitbit-pills-group > :nth-child(3) {
    grid-column: 1 / -1;
    justify-self: center;
  }

  .vitbit-pill-btn {
    padding: 0.75rem 1.375rem;
    font-size: 0.8125rem;
    line-height: 1.2;
    white-space: nowrap;
  }

  .vitbit-pills-group > :nth-child(3) .vitbit-pill-btn {
    padding: 0.75rem 1.75rem;
  }

  .vitbit-social-row {
    height: auto;
    gap: 1.75rem;
  }

  .vitbit-social-link {
    padding: 0.375rem;
  }

  .vitbit-social-svg {
    width: 3rem;
    height: 3rem;
  }

  .vitbit-bottom-bar {
    padding-top: 0;
    padding-bottom: max(0.5rem, env(safe-area-inset-bottom, 0px));
    padding-left: max(1rem, env(safe-area-inset-left, 0px));
    padding-right: max(1rem, env(safe-area-inset-right, 0px));
  }
}

/* Short-height Android viewports (e.g. 360x740 with browser chrome) */
@media (max-width: 639px) and (max-height: 700px) {
  .vitbit-watermark {
    bottom: max(0.25rem, env(safe-area-inset-bottom, 0px));
  }

  .vitbit-watermark span {
    font-size: clamp(3.25rem, 17.5vw, 4.5rem);
    line-height: 0.88;
  }

  .vitbit-marquee {
    top: calc(1.125rem + env(safe-area-inset-top, 0px));
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
  }

  .vitbit-hero-content {
    justify-content: center;
    padding-top: calc(3.75rem + env(safe-area-inset-top, 0px));
    padding-bottom: 0.5rem;
  }

  .vitbit-cta-group {
    padding-top: 2.25rem;
  }

  .vitbit-headline {
    font-size: clamp(2.05rem, 7.6vw, 2.75rem);
    line-height: 1.08;
    height: 3.36em;
    min-height: 3.36em;
    margin-bottom: 1.5rem;
  }

  .vitbit-subtitle {
    margin-bottom: 1.25rem;
  }

  .vitbit-download-wrap {
    margin-bottom: 1.125rem;
  }

  .vitbit-download-btn {
    padding: 0.75rem 1.75rem;
    font-size: 0.875rem;
  }

  .vitbit-pills-group {
    gap: 0.5rem 0.625rem;
    margin-bottom: 0.65rem;
  }

  .vitbit-pill-btn {
    padding: 0.625rem 1.25rem;
    font-size: 0.78125rem;
  }

  .vitbit-pills-group > :nth-child(3) .vitbit-pill-btn {
    padding: 0.625rem 1.5rem;
  }

  .vitbit-social-svg {
    width: 2.75rem;
    height: 2.75rem;
  }

  .vitbit-bottom-bar {
    padding-bottom: max(0.375rem, env(safe-area-inset-bottom, 0px));
  }
}
`;

// -------------------------------------------------------------------------
// 2. MAGNETIC BUTTON PRIMITIVE (Zero Dependency)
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
      if (window.matchMedia?.("(pointer: coarse)").matches) return;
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
    }, []);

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

export interface CinematicFooterProps {
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
  hasCurtainAbove?: boolean;
}

export function CinematicFooter({
  onOpenPrivacy,
  onOpenTerms,
  hasCurtainAbove = false,
}: CinematicFooterProps = {}) {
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

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!hasCurtainAbove || !wrapperRef.current) return;

    // React strict mode compatible GSAP context cleanup (original curtain-reveal animation)
    const ctx = gsap.context(() => {
      // Background Parallax
      gsap.fromTo(
        giantTextRef.current,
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

      // Staggered Content Reveal
      gsap.fromTo(
        [headingRef.current, linksRef.current],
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
    }, wrapperRef);

    return () => ctx.revert();
  }, [hasCurtainAbove]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isAndroid =
    typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent);

  const supportDesktopUrl =
    "https://mail.google.com/mail/?view=cm&fs=1&to=vitbit.helpdesk@gmail.com";

  const supportAndroidIntentUrl =
    "intent://compose?to=vitbit.helpdesk@gmail.com#Intent;scheme=mailto;package=com.google.android.gm;S.browser_fallback_url=" +
    encodeURIComponent(supportDesktopUrl) +
    ";end";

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
        className={hasCurtainAbove ? "relative h-[100dvh] w-full" : "relative min-h-[100dvh] w-full"}
        style={
          hasCurtainAbove
            ? { clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }
            : undefined
        }
      >
        {/* The actual footer stays fixed to the viewport underneath the curtain when active */}
        <footer
          className={
            hasCurtainAbove
              ? "fixed bottom-0 left-0 flex h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#F4F7FB] text-[#0F172A] cinematic-footer-wrapper"
              : "relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#F4F7FB] text-[#0F172A] cinematic-footer-wrapper"
          }
        >

          {/* Ambient Grid Background */}
          <div className="footer-bg-grid absolute inset-0 z-0 pointer-events-none" />

          {/* Giant background text */}
          <div
            ref={giantTextRef}
            className="vitbit-watermark footer-giant-bg-text absolute -bottom-[2vh] md:-bottom-[3vh] inset-x-0 w-full px-4 sm:px-8 md:px-12 pointer-events-none select-none z-0"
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
            className="vitbit-marquee absolute top-14 md:top-18 -left-[5%] w-[110%] overflow-hidden bg-[#0F172A] py-3.5 md:py-4 z-10 shadow-xl"
            style={{ transform: "rotate(-2.5deg)" }}
          >
            <div className="flex w-max animate-footer-scroll-marquee text-xs md:text-sm font-bold tracking-[0.25em] text-white uppercase">
              <MarqueeItem />
              <MarqueeItem />
              <MarqueeItem />
            </div>
          </div>

          {/* 2. Main Center Content */}
          <div className="vitbit-hero-content relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-28 sm:pt-32 md:pt-36 pb-4 w-full max-w-5xl mx-auto">
            {/* Ambient Light Aurora Glow - Centered behind heading & primary CTA */}
            <div className="footer-aurora animate-footer-breathe pointer-events-none" />

            <h2
              ref={headingRef}
              className="vitbit-headline text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-[#0F172A] tracking-tight mb-[clamp(18px,2.2vw,32px)] text-center relative z-10 min-h-[2.4em] flex flex-col justify-center px-4"
            >
              <span className="inline-block max-w-full">
                {displayText}
                <span className="typewriter-cursor inline-block w-[3px] md:w-[4px] h-[0.85em] bg-[#1D4ED8] ml-1.5 translate-y-[1px] align-baseline rounded-full select-none pointer-events-none" />
              </span>
            </h2>

            {/* Interactive Magnetic Pills Layout */}
            <div ref={linksRef} className="vitbit-cta-group flex flex-col items-center w-full">
              {/* Subtitle above CTA */}
              <p className="vitbit-subtitle text-sm md:text-md font-bold tracking-wide text-[#52647A] text-center mb-[clamp(14px,1.5vw,20px)]">
                All combined solutions in one single app
              </p>

              {/* Primary CTA (Download Android) */}
              <div className="vitbit-download-wrap flex justify-center w-full mb-[clamp(18px,1.8vw,24px)]">
                <span className="btn-float-download inline-flex">
                  <MagneticButton
                    as="a"
                    href="/api/download"
                    onClick={trackApkDownloadClick}
                    className="vitbit-download-btn footer-primary-glass-pill px-9 py-4 md:px-12 md:py-4.5 rounded-full font-bold text-base md:text-lg flex items-center gap-3.5 group cursor-pointer"
                  >
                    <svg className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0004.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0004.5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0222 3.503C15.5902 8.242 13.8533 7.85 12 7.85c-1.8533 0-3.5902.392-5.1369 1.1004L4.841 5.4475a.416.416 0 00-.5676-.1521.416.416 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3436-4.1021-2.6893-7.5743-6.1185-9.4396" />
                    </svg>
                    <span>Download Android</span>
                  </MagneticButton>
                </span>
              </div>

              {/* Secondary Text Links */}
              <div className="vitbit-pills-group flex flex-wrap justify-center gap-3 md:gap-4 w-full mb-[clamp(16px,1.6vw,22px)]">
                <span className="btn-float-privacy inline-flex">
                  <MagneticButton
                    as="button"
                    type="button"
                    onClick={onOpenPrivacy}
                    className="vitbit-pill-btn footer-glass-pill px-7 py-3 md:px-8 md:py-3.5 rounded-full font-semibold text-xs md:text-sm cursor-pointer"
                  >
                    Privacy Policy
                  </MagneticButton>
                </span>
                <span className="btn-float-terms inline-flex">
                  <MagneticButton
                    as="button"
                    type="button"
                    onClick={onOpenTerms}
                    className="vitbit-pill-btn footer-glass-pill px-7 py-3 md:px-8 md:py-3.5 rounded-full font-semibold text-xs md:text-sm cursor-pointer"
                  >
                    Terms of Service
                  </MagneticButton>
                </span>
                <span className="btn-float-support inline-flex">
                  <MagneticButton
                    as="a"
                    href={isAndroid ? supportAndroidIntentUrl : supportDesktopUrl}
                    target={isAndroid ? undefined : "_blank"}
                    rel={isAndroid ? undefined : "noopener noreferrer"}
                    aria-label="Email VITBIT Support via Gmail"
                    className="vitbit-pill-btn footer-glass-pill px-7 py-3 md:px-8 md:py-3.5 rounded-full font-semibold text-xs md:text-sm cursor-pointer inline-flex items-center gap-2 group"
                  >
                    <svg
                      className="w-4 h-4 md:w-4.5 md:h-4.5 shrink-0 transition-transform duration-300 group-hover:scale-110"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path fill="#4285F4" d="M2 6.8v10.4c0 1 .8 1.8 1.8 1.8H6V11.2L2 8.2V6.8z" />
                      <path fill="#34A853" d="M18 19h2.2c1 0 1.8-.8 1.8-1.8V6.8l-4 3v9.2z" />
                      <g className="social-gmail-flap">
                        <path fill="#FBBC04" d="M18 11.2V6.5l3.2-2.4c.5-.4 1.3 0 1.3.7v2L18 11.2z" />
                        <path fill="#EA4335" d="M6 11.2V6.5l6 4.5 6-4.5v4.7l-6 4.5-6-4.5z" />
                        <path fill="#C5221F" d="M2 6.8v-2c0-.7.8-1.1 1.3-.7L6 6.5v4.7L2 8.2V6.8z" />
                      </g>
                    </svg>
                    <span>Support</span>
                  </MagneticButton>
                </span>
              </div>

              {/* Social Links (WhatsApp + Telegram) */}
              <div className="vitbit-social-row flex items-center justify-center gap-[clamp(22px,2.2vw,30px)] h-[44px] md:h-[46px]">
                {/* WhatsApp - Official Green with independent handset + outer pulse */}
                <MagneticButton
                  as="a"
                  href="https://whatsapp.com/channel/0029Vb9m5de5q08kDrEOXw1a"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Channel"
                  title="WhatsApp"
                  className="vitbit-social-link social-link inline-flex items-center justify-center bg-transparent p-1.5 rounded-full opacity-90 hover:opacity-100 transition-opacity duration-300 group"
                >
                  <span className="social-icon-outer-wa inline-flex items-center justify-center">
                    <svg
                      className="vitbit-social-svg w-11 h-11 md:w-14 md:h-14 drop-shadow-[0_6px_12px_rgba(37,211,102,0.24)] transition-all duration-300 ease-out group-hover:drop-shadow-[0_10px_20px_rgba(37,211,102,0.48)]"
                      viewBox="0 0 32 32"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        className="social-wa-bg"
                        fill="#25D366"
                        d="M16 2.5C8.55 2.5 2.5 8.55 2.5 16c0 2.48.67 4.8 1.84 6.8L2.6 29.4l6.78-1.72A13.44 13.44 0 0 0 16 29.5c7.45 0 13.5-6.05 13.5-13.5S23.45 2.5 16 2.5z"
                      />
                      <path
                        className="social-wa-bg"
                        fill="#FFFFFF"
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M16 4.7C9.76 4.7 4.7 9.76 4.7 16c0 2.18.62 4.22 1.7 5.95l-1.12 4.08 4.18-1.1A11.24 11.24 0 0 0 16 27.3c6.24 0 11.3-5.06 11.3-11.3S22.24 4.7 16 4.7zm0 21.1a9.76 9.76 0 0 1-5-1.37l-.36-.21-3.71.97.99-3.62-.23-.37A9.77 9.77 0 0 1 6.2 16c0-5.41 4.39-9.8 9.8-9.8s9.8 4.39 9.8 9.8-4.39 9.8-9.8 9.8z"
                      />
                      <path
                        className="social-wa-handset"
                        fill="#FFFFFF"
                        d="M21.37 18.43c-.29-.15-1.74-.86-2.01-.96-.27-.1-.47-.15-.66.15-.2.29-.76.96-.93 1.15-.17.2-.34.22-.64.07-.29-.15-1.24-.46-2.37-1.46-.87-.78-1.46-1.74-1.64-2.03-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.51-.07-.15-.66-1.6-.91-2.19-.24-.58-.48-.5-.66-.51h-.56c-.2 0-.51.07-.78.37-.27.29-1.03 1-1.03 2.45s1.05 2.84 1.2 3.04c.15.2 2.07 3.16 5.02 4.43.7.3 1.25.48 1.67.62.7.22 1.34.19 1.85.12.56-.08 1.74-.71 1.98-1.4.25-.69.25-1.28.17-1.4-.07-.12-.27-.2-.56-.34z"
                      />
                    </svg>
                  </span>
                </MagneticButton>

                {/* Telegram - Official Blue with independent tilting/gliding paper plane */}
                <MagneticButton
                  as="a"
                  href="https://t.me/+FV7h_3sjyocyMGFl"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram Channel"
                  title="Telegram"
                  className="vitbit-social-link social-link inline-flex items-center justify-center bg-transparent p-1.5 rounded-full opacity-90 hover:opacity-100 transition-opacity duration-300 group"
                >
                  <span className="social-icon-outer-tg inline-flex items-center justify-center">
                    <svg
                      className="vitbit-social-svg w-11 h-11 md:w-14 md:h-14 drop-shadow-[0_6px_12px_rgba(42,171,238,0.24)] transition-all duration-300 ease-out group-hover:drop-shadow-[0_10px_20px_rgba(42,171,238,0.48)]"
                      viewBox="0 0 32 32"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle cx="16" cy="16" r="14" fill="#2AABEE" />
                      <path
                        className="social-tg-plane"
                        fill="#FFFFFF"
                        d="M22.5 10.6l-2.3 11.1c-.2.8-.6 1-1.3.6l-3.6-2.7-1.7 1.7c-.2.2-.4.3-.7.3l.3-3.7 6.8-6.1c.3-.3-.1-.4-.5-.2l-8.4 5.3-3.6-1.1c-.8-.2-.8-.8.2-1.2l14-5.4c.6-.2 1.2.2 1 1.1z"
                      />
                    </svg>
                  </span>
                </MagneticButton>

              </div>
            </div>
          </div>

          {/* 3. Bottom Bar */}
          <div className="vitbit-bottom-bar relative z-20 w-full pt-2 pb-6 px-6 md:px-12 flex items-center justify-end gap-2">
            {/* Back to top */}
            <MagneticButton
              as="button"
              onClick={scrollToTop}
              className="hidden sm:flex w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full footer-glass-pill items-center justify-center cursor-pointer group shrink-0"
              aria-label="Back to top"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 transform group-hover:-translate-y-1.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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