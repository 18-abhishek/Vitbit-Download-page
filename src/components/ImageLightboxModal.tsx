import React from 'react';
import { X, ChevronLeft, ChevronRight, Smartphone } from 'lucide-react';
import { AppScreen } from '../types';

interface ImageLightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  screens: AppScreen[];
  currentIndex: number;
  onNavigate: (newIndex: number) => void;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({
  isOpen,
  onClose,
  screens,
  currentIndex,
  onNavigate,
}) => {
  if (!isOpen) return null;

  const currentScreen = screens[currentIndex] || screens[0];

  const handlePrev = () => {
    onNavigate((currentIndex - 1 + screens.length) % screens.length);
  };

  const handleNext = () => {
    onNavigate((currentIndex + 1) % screens.length);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative max-w-3xl w-full flex flex-col items-center">
        {/* Top bar controls */}
        <div className="w-full flex items-center justify-between text-white mb-4 px-2">
          <div>
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-sky-400" />
              {currentScreen.title}
            </h4>
            <p className="text-xs text-sky-200">{currentScreen.description}</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-300">
              {currentIndex + 1} / {screens.length}
            </span>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
              aria-label="Close fullscreen image"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Central Display with Prev/Next arrows */}
        <div className="relative w-full flex items-center justify-center">
          <button
            onClick={handlePrev}
            className="absolute left-2 sm:-left-12 z-10 p-3 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur transition cursor-pointer"
            aria-label="Previous screen"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* High-fidelity Phone Frame */}
          <div className="w-full max-w-[360px] rounded-[44px] p-3 bg-gradient-to-b from-brand-700 via-brand-800 to-slate-950 shadow-2xl ring-4 ring-white/10">
            <div className="w-20 h-1.5 bg-white/30 rounded-full mx-auto mb-2"></div>
            <div className="rounded-[32px] overflow-hidden bg-white max-h-[70vh] flex items-center justify-center">
              <img
                src={currentScreen.image}
                alt={currentScreen.alt}
                className="w-full h-auto object-contain select-none"
                onError={(e) => {
                  const fallbacks = [
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuA3VceLtgC2ud0_itJR6Sq7-VjeZ1Z0BYp70qzOeleVBSxkGcBMxCJMiibspe3KBMJlDBg5LtMkEg3Ib7T-TWCvIRfd-QxQ0elmMg7zjrQMSwSU7LISnLwtFmmYcTxbHUmBbqG9Cv8sbQu1ZwG-fokn06GBru0L6K15_tDYutJrPfI4gRoXu9vAOgr2wvdqRMLL0ls-p24EJqgzokiICC906WP94xvZ_-21haOkn8exv7XKDJ7GBukyLw',
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuA_yi6pGXW0d7-XZdOfaVACZfJ-e6Dklmd35VSNkWTdY5TejDR6tRlmZcJHzvzeD4GT1sUrMBk-45372pc6pOlQ9pCVXwcu1hpbe-A9cegyzC4tf7hhAAiXdRH91WjIP1MPGGIzrwDDPbMb8uWjmhq5DynQNUM43ZFzCKzg--Wtdd7XanHKdin6t7B5Bj2glKan9V3ydt3HB5wmTdI-HV3Gq8F5Ql0Ui7Q3PrlTbLhib_Vq4H5ntviKBA',
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuBrmjJ42NIoGIgrzDfjSWTNfxP3kuB4Edmg5h_xJoH63R67Tj7-7wEsVMnq-Qsy8Jw18QUh9_OZnwz-lwxA_Ccm22EJnfccxyr7_OsKTxGcsuoE09zqbwsBpEPh5TzJwhGVyXDvehYH6m67F9bzoJcROCqeZuWXDktiYNVG3DYmztnMxPSjglbiLLizgHIw7Ao8vJE4wGXShH8CldnZUGUSN8J4XzzBrzNqIM696sihN7A8cwwe7VjdCg',
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuCqhYj58j2I_AnpoTjCe_PdyxzP0ABoEDBbZ-DFTwrcah88_GV0mPQNzX6rOCvMcpZfG9nnnrQJCUJaPvWWil3gHB8sYhu0Z58TEVKzawnezm796GiYjE-kOQpyMqshAAJAmQd3BREaSYlbOTmPcwxaSqIG0PivbG6gNrPoxcGfzDuIZNa0ybOm-6F66G_wq4VAclY2rWAmcv-ZlV1VHgxmcZhLEDfDlpmcnLlNNpvp4PMa-RNdfH8p9w',
                  ];
                  (e.target as HTMLImageElement).src = fallbacks[currentIndex % 4];
                }}
              />
            </div>
          </div>

          <button
            onClick={handleNext}
            className="absolute right-2 sm:-right-12 z-10 p-3 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur transition cursor-pointer"
            aria-label="Next screen"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Thumbnail Selector */}
        <div className="flex items-center gap-2 mt-4">
          {screens.map((screen, idx) => (
            <button
              key={screen.id}
              onClick={() => onNavigate(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                idx === currentIndex ? 'w-8 bg-sky-400' : 'bg-white/30 hover:bg-white/60'
              }`}
              aria-label={`View ${screen.title}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
