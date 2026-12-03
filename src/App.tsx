/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import { HobbyItem } from './types/portfolio';
import { Header } from './components/Header';
import { AboutSection } from './components/AboutSection';
import { HobbiesSection } from './components/HobbiesSection';
import { EducationSection } from './components/EducationSection';
import { KiskSection } from './components/KiskSection';
import { VisionSection } from './components/VisionSection';
import { HobbyModal } from './components/HobbyModal';
import { RibbonBow } from './components/RibbonBow';

const LIKE_STORAGE_KEY = 'zuzana_portfolio_liked_v1';

export default function App() {
  const portfolio = DEFAULT_PORTFOLIO;

  const [selectedHobby, setSelectedHobby] = useState<HobbyItem | null>(null);
  const [isLiked, setIsLiked] = useState<boolean>(() => {
    try {
      return localStorage.getItem(LIKE_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const handleToggleLike = () => {
    setIsLiked((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(LIKE_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    document.title = `${portfolio.name} — Osobní portfolio`;
  }, [portfolio.name]);

  return (
    <div className="min-h-screen bg-[#FDF2F6] text-[#2B1820] flex flex-col">
      <Header name={portfolio.name} />

      <main className="flex-1">
        <AboutSection data={portfolio} />

        <HobbiesSection
          intro={portfolio.hobbiesIntro}
          hobbies={portfolio.hobbies}
          onSelectHobby={(hobby) => setSelectedHobby(hobby)}
        />

        <EducationSection
          intro={portfolio.schoolsIntro}
          schools={portfolio.schools}
        />

        <KiskSection
          intro={portfolio.kiskIntro}
          description={portfolio.kiskDescription}
          semesters={portfolio.kiskSemesters}
        />

        <VisionSection
          intro={portfolio.visionIntro}
          statement={portfolio.visionStatement}
          goals={portfolio.visionGoals}
        />
      </main>

      <footer className="border-t border-[#EED4DE] bg-[#FBEAF0]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col lg:flex-row items-center justify-between gap-5 text-xs text-[#6E4B59]">
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-medium text-[#2B1820]">
              {portfolio.name}
            </span>
            <RibbonBow size="sm" />
            <span aria-hidden="true">·</span>
            <span>Osobní portfolio</span>
          </div>

          <button
            type="button"
            onClick={handleToggleLike}
            aria-pressed={isLiked}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-medium transition-all duration-150 active:scale-95 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B53363] ${
              isLiked
                ? 'bg-[#FCE8F0] border-[#D07F9E] text-[#9A2E57]'
                : 'bg-[#FFF9FB] border-[#E7C6D4] text-[#2B1820] hover:bg-[#FCE8F0]'
            }`}
          >
            <Heart
              className={`w-4 h-4 transition-transform duration-150 ${
                isLiked
                  ? 'fill-[#B53363] text-[#B53363] scale-110'
                  : 'text-[#B53363]'
              }`}
            />
            <span>{isLiked ? 'Děkuji za srdíčko' : 'Líbí se ti? Dej srdíčko'}</span>
          </button>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href="#o-mne"
              className="hover:text-[#2B1820] transition-colors whitespace-nowrap shrink-0"
            >
              O mně
            </a>
            <a
              href="#zaliby"
              className="hover:text-[#2B1820] transition-colors whitespace-nowrap shrink-0"
            >
              Záliby
            </a>
            <a
              href="#skola"
              className="hover:text-[#2B1820] transition-colors whitespace-nowrap shrink-0"
            >
              Škola
            </a>
            <a
              href="#kisk"
              className="hover:text-[#2B1820] transition-colors whitespace-nowrap shrink-0"
            >
              KISK
            </a>
            <a
              href="#cile"
              className="hover:text-[#2B1820] transition-colors whitespace-nowrap shrink-0"
            >
              Cíle
            </a>
            {portfolio.contactEmail && (
              <a
                href={`mailto:${portfolio.contactEmail}`}
                className="text-[#9A2E57] hover:underline whitespace-nowrap shrink-0"
              >
                {portfolio.contactEmail}
              </a>
            )}
          </div>
        </div>
      </footer>

      <HobbyModal
        hobby={selectedHobby}
        onClose={() => setSelectedHobby(null)}
      />
    </div>
  );
}
