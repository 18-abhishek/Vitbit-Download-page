"use client";

import { CinematicFooter } from "@/components/ui/motion-footer";

export function App() {
  return (
    <div className="relative w-full bg-[#F4F7FB] min-h-screen font-sans selection:bg-[#1E3453] selection:text-white overflow-x-hidden">
      {/* 
        MAIN CONTENT AREA 
        We use a high z-index and minimum height to allow the user 
        to scroll down and reveal the footer securely underneath.
      */}
      <main className="relative z-10 w-full min-h-[120vh] bg-[#F4F7FB] flex flex-col items-center justify-center text-[#0F172A] border-b border-[#DCE4EE] shadow-md rounded-b-3xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(30,52,83,0.05)_0%,transparent_60%)] pointer-events-none" />
        
        <h1 className="text-4xl md:text-5xl font-light tracking-[0.2em] text-[#52647A] mb-8 uppercase text-center px-4 font-display">
          Scroll down to reveal
        </h1>
        
        <div className="w-[1px] h-32 bg-gradient-to-b from-[#52647A]/40 to-transparent" />
      </main>

      {/* The Cinematic Footer is injected here */}
      <CinematicFooter />
    </div>
  );
}

export default App;
