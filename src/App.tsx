/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import { HobbyItem, PortfolioData } from './types/portfolio';
import { Header } from './components/Header';
import { AboutSection } from './components/AboutSection';
import { HobbiesSection } from './components/HobbiesSection';
import { EducationSection } from './components/EducationSection';
import { VisionSection } from './components/VisionSection';
import { HobbyModal } from './components/HobbyModal';
import { EditPortfolioDrawer } from './components/EditPortfolioDrawer';
import { RibbonBow } from './components/RibbonBow';

const STORAGE_KEY = 'zuzana_portfolio_v1';

function migratePortfolioData(parsed: PortfolioData): PortfolioData {
  let next = { ...parsed };

  if (!next.schools || !next.schools.some((s) => s.id === 'school-zakladni-2')) {
    const first = next.schools?.[0]
      ? { ...next.schools[0], order: '01.', status: '' }
      : DEFAULT_PORTFOLIO.schools[0];
    const second = DEFAULT_PORTFOLIO.schools[1];
    const rest = (next.schools || []).slice(1).map((s, idx) => ({
      ...s,
      order: `0${idx + 3}.`,
    }));

    next = {
      ...next,
      schools: [first, second, ...rest],
    };
  }

  if (!next.visionGoals) {
    next = {
      ...next,
      visionIntro: DEFAULT_PORTFOLIO.visionIntro,
      visionStatement: DEFAULT_PORTFOLIO.visionStatement,
      visionGoals: DEFAULT_PORTFOLIO.visionGoals,
    };
  } else if (!next.visionGoals.some((g) => g.id === 'vision-5')) {
    next = {
      ...next,
      visionGoals: [...next.visionGoals, DEFAULT_PORTFOLIO.visionGoals[4]],
    };
  }

  return next;
}

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return migratePortfolioData(JSON.parse(saved) as PortfolioData);
      }
    } catch {
      // Fallback to default data if storage is unavailable
    }
    return DEFAULT_PORTFOLIO;
  });

  const [selectedHobby, setSelectedHobby] = useState<HobbyItem | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  useEffect(() => {
    document.title = `${portfolio.name} — Osobní portfolio`;
  }, [portfolio.name]);

  const handleSavePortfolio = (updated: PortfolioData) => {
    setPortfolio(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleResetPortfolio = () => {
    setPortfolio(DEFAULT_PORTFOLIO);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setIsEditorOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FDF2F6] text-[#2B1820] flex flex-col">
      <Header
        name={portfolio.name}
        onOpenEditor={() => setIsEditorOpen(true)}
      />

      <main className="flex-1">
        <AboutSection
          data={portfolio}
          onOpenEditor={() => setIsEditorOpen(true)}
        />

        <HobbiesSection
          intro={portfolio.hobbiesIntro}
          hobbies={portfolio.hobbies}
          onSelectHobby={(hobby) => setSelectedHobby(hobby)}
        />

        <EducationSection
          intro={portfolio.schoolsIntro}
          schools={portfolio.schools}
        />

        <VisionSection
          intro={portfolio.visionIntro}
          statement={portfolio.visionStatement}
          goals={portfolio.visionGoals}
          onOpenEditor={() => setIsEditorOpen(true)}
        />
      </main>

      <footer className="border-t border-[#EED4DE] bg-[#FBEAF0]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E4B59]">
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-medium text-[#2B1820]">
              {portfolio.name}
            </span>
            <RibbonBow size="sm" />
            <span aria-hidden="true">·</span>
            <span>Osobní portfolio</span>
          </div>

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

      <EditPortfolioDrawer
        isOpen={isEditorOpen}
        data={portfolio}
        onClose={() => setIsEditorOpen(false)}
        onSave={handleSavePortfolio}
        onReset={handleResetPortfolio}
      />
    </div>
  );
}
