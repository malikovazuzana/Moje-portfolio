import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { HobbyItem } from '../types/portfolio';
import { MiniFlower } from './MiniFlower';

interface HobbyModalProps {
  hobby: HobbyItem | null;
  onClose: () => void;
}

export const HobbyModal: React.FC<HobbyModalProps> = ({ hobby, onClose }) => {
  useEffect(() => {
    if (!hobby) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hobby, onClose]);

  if (!hobby) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2B1820]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hobby-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#FFF9FB] border border-[#EED4DE] shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Zavřít detail záliby"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-lg bg-[#FFF9FB]/95 border border-[#EED4DE] text-[#2B1820] hover:bg-[#FCE8F0] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B53363]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-full py-10 bg-gradient-to-br from-[#FBE9F0] to-[#F7DAE5] border-b border-[#EED4DE] flex flex-col items-center justify-center shrink-0">
          <MiniFlower size="md" />
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto">
          <h3
            id="hobby-modal-title"
            className="font-display text-2xl sm:text-3xl font-semibold text-[#2B1820] text-balance"
          >
            {hobby.title}
          </h3>

          <p className="mt-4 text-[15px] text-[#472B36] leading-relaxed">
            {hobby.summary}
          </p>
          {hobby.story && (
            <p className="mt-3 text-[15px] text-[#6E4B59] leading-relaxed">
              {hobby.story}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
