import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';
import { RibbonBow } from './RibbonBow';

interface AboutSectionProps {
  data: PortfolioData;
  onOpenEditor: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ data, onOpenEditor }) => {
  return (
    <section
      id="o-mne"
      className="pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#EED4DE]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#9A2E57] tracking-wide mb-4">
            01. O mně · {data.heroKicker}
          </p>

          {/* Name with bow right next to it */}
          <div className="flex flex-wrap items-center gap-3.5 mb-5">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-[#2B1820] leading-[1.08] text-balance">
              {data.name}
            </h1>
            <RibbonBow size="lg" className="translate-y-0.5" />
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-normal italic text-[#5B3544] leading-snug mb-6 max-w-2xl text-balance">
            {data.heroHeadline}
          </h2>

          <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[#472B36] max-w-2xl">
            <p>{data.aboutLead}</p>
            <p className="text-[#6E4B59]">{data.aboutParagraph}</p>
          </div>

          <div className="mt-8 pt-4 flex flex-wrap items-center gap-4">
            <a
              href="#zaliby"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#B53363] hover:bg-[#96254F] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B53363]"
            >
              <span>Prohlédnout záliby</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onOpenEditor}
              className="px-5 py-2.5 text-sm font-medium text-[#2B1820] bg-[#FFF9FB] hover:bg-[#FCE8F0] border border-[#E7C6D4] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B53363]"
            >
              Doplnit vlastní text
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

