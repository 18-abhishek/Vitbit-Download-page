import React from 'react';
import { AppScreen } from '../types';

interface ScreensShowcaseProps {
  screens: AppScreen[];
  onScreenClick: (index: number) => void;
}

export const ScreensShowcase: React.FC<ScreensShowcaseProps> = ({ screens, onScreenClick }) => {
  const getBadgeClasses = (color: string) => {
    switch (color) {
      case 'pink':
        return 'text-accent-pink bg-pink-50 border border-pink-100';
      case 'indigo':
        return 'text-indigo-700 bg-indigo-50 border border-indigo-100';
      case 'emerald':
        return 'text-emerald-600 bg-emerald-50 border border-emerald-100';
      case 'cyan':
        return 'text-cyan-700 bg-cyan-50 border border-cyan-100';
      default:
        return 'text-brand-700 bg-brand-50 border border-brand-100';
    }
  };

  return (
    <section className="scroll-mt-24" id="screens">
      <div className="bg-white/85 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-10 border border-brand-100/90 shadow-card">
        {/* Header */}
        <div className="mb-8 pb-4 border-b border-brand-100">
          <span className="text-xs font-extrabold tracking-widest text-brand-600 uppercase mb-1 block">
            Visual Walkthrough
          </span>
          <h2 className="text-3xl font-extrabold font-display text-brand-900">
            Application Screens Showcase
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Curated interface flow optimized for speed, precision, and quick reference.
          </p>
        </div>

        {/* Curated 4-Screen Showcase with matching dark-bezel phone frames */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {screens.map((screen, idx) => (
            <div
              key={screen.id}
              onClick={() => onScreenClick(idx)}
              className="bg-brand-50/50 rounded-3xl p-4 border border-brand-100 hover:border-brand-300 hover:shadow-card transition-all flex flex-col justify-between group cursor-pointer"
            >
              {/* Dark-bezel phone container */}
              <div className="rounded-[32px] p-2 bg-gradient-to-b from-brand-700 via-brand-800 to-slate-900 shadow-md mb-4 group-hover:shadow-lg transition-shadow">
                <div className="w-12 h-1 bg-white/25 rounded-full mx-auto mb-1.5"></div>
                <div className="rounded-[24px] overflow-hidden bg-white border border-brand-900/30">
                  <img
                    alt={screen.alt}
                    className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-300 select-none"
                    src={screen.image}
                    onError={(e) => {
                      // Fallback images if needed
                      const fallbacks = [
                        'https://lh3.googleusercontent.com/aida-public/AB6AXuA3VceLtgC2ud0_itJR6Sq7-VjeZ1Z0BYp70qzOeleVBSxkGcBMxCJMiibspe3KBMJlDBg5LtMkEg3Ib7T-TWCvIRfd-QxQ0elmMg7zjrQMSwSU7LISnLwtFmmYcTxbHUmBbqG9Cv8sbQu1ZwG-fokn06GBru0L6K15_tDYutJrPfI4gRoXu9vAOgr2wvdqRMLL0ls-p24EJqgzokiICC906WP94xvZ_-21haOkn8exv7XKDJ7GBukyLw',
                        'https://lh3.googleusercontent.com/aida-public/AB6AXuA_yi6pGXW0d7-XZdOfaVACZfJ-e6Dklmd35VSNkWTdY5TejDR6tRlmZcJHzvzeD4GT1sUrMBk-45372pc6pOlQ9pCVXwcu1hpbe-A9cegyzC4tf7hhAAiXdRH91WjIP1MPGGIzrwDDPbMb8uWjmhq5DynQNUM43ZFzCKzg--Wtdd7XanHKdin6t7B5Bj2glKan9V3ydt3HB5wmTdI-HV3Gq8F5Ql0Ui7Q3PrlTbLhib_Vq4H5ntviKBA',
                        'https://lh3.googleusercontent.com/aida-public/AB6AXuBrmjJ42NIoGIgrzDfjSWTNfxP3kuB4Edmg5h_xJoH63R67Tj7-7wEsVMnq-Qsy8Jw18QUh9_OZnwz-lwxA_Ccm22EJnfccxyr7_OsKTxGcsuoE09zqbwsBpEPh5TzJwhGVyXDvehYH6m67F9bzoJcROCqeZuWXDktiYNVG3DYmztnMxPSjglbiLLizgHIw7Ao8vJE4wGXShH8CldnZUGUSN8J4XzzBrzNqIM696sihN7A8cwwe7VjdCg',
                        'https://lh3.googleusercontent.com/aida-public/AB6AXuCqhYj58j2I_AnpoTjCe_PdyxzP0ABoEDBbZ-DFTwrcah88_GV0mPQNzX6rOCvMcpZfG9nnnrQJCUJaPvWWil3gHB8sYhu0Z58TEVKzawnezm796GiYjE-kOQpyMqshAAJAmQd3BREaSYlbOTmPcwxaSqIG0PivbG6gNrPoxcGfzDuIZNa0ybOm-6F66G_wq4VAclY2rWAmcv-ZlV1VHgxmcZhLEDfDlpmcnLlNNpvp4PMa-RNdfH8p9w',
                      ];
                      (e.target as HTMLImageElement).src = fallbacks[idx % 4];
                    }}
                  />
                </div>
              </div>

              {/* Caption metadata */}
              <div className="px-1 text-left">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-bold text-brand-900 group-hover:text-brand-600 transition-colors">
                    {screen.title}
                  </h4>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getBadgeClasses(
                      screen.badgeColor
                    )}`}
                  >
                    {screen.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-500">{screen.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
