import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HobbyCategory, HobbyItem } from '../types/portfolio';
import { MiniFlower } from './MiniFlower';

interface HobbiesSectionProps {
  intro: string;
  hobbies: HobbyItem[];
  onSelectHobby: (hobby: HobbyItem) => void;
}

const FILTERS: { id: HobbyCategory; label: string }[] = [
  { id: 'all', label: 'Vše' },
  { id: 'odpocinek', label: 'Odpočinek' },
  { id: 'tvorba', label: 'Tvorba' },
  { id: 'objevovani', label: 'Objevování' },
];

export const HobbiesSection: React.FC<HobbiesSectionProps> = ({
  intro,
  hobbies,
  onSelectHobby,
}) => {
  const [activeFilter, setActiveFilter] = useState<HobbyCategory>('all');

  const filteredHobbies =
    activeFilter === 'all'
      ? hobbies
      : hobbies.filter((item) => item.category === activeFilter);

  return (
    <section
      id="zaliby"
      className="py-16 sm:py-20 border-b border-[#EED4DE]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#9A2E57] mb-2">
              02. Záliby a koníčky
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#2B1820] text-balance">
              Co mě baví ve volném čase
            </h2>
            <p className="mt-3 text-[15px] text-[#6E4B59] leading-relaxed">
              {intro}
            </p>
          </div>

          {/* Interactive segmented filter bar */}
          <div
            role="group"
            aria-label="Filtrovat záliby podle zaměření"
            className="inline-flex items-center gap-1 p-1 bg-[#F7E2EB] rounded-lg border border-[#EED4DE] self-start md:self-auto"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B53363] ${
                    isActive
                      ? 'bg-[#FFF9FB] text-[#2B1820] shadow-xs'
                      : 'text-[#6E4B59] hover:text-[#2B1820]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Symmetric 2x2 grid */}
        {filteredHobbies.length === 0 ? (
          <div className="rounded-2xl border border-[#EED4DE] bg-[#FFF9FB] p-10 text-center">
            <p className="text-sm text-[#6E4B59]">
              V této kategorii zatím nejsou žádné záliby.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredHobbies.map((hobby) => (
              <button
                key={hobby.id}
                type="button"
                onClick={() => onSelectHobby(hobby)}
                className="group text-left rounded-2xl border border-[#EED4DE] bg-[#FFF9FB] hover:border-[#D49BB0] transition-colors overflow-hidden flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B53363]"
              >
                <div className="w-full h-32 sm:h-36 bg-gradient-to-br from-[#FBE9F0] to-[#F7DAE5] border-b border-[#F2DCE5] flex items-center justify-center p-6">
                  <MiniFlower
                    size="md"
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#2B1820] group-hover:text-[#9A2E57] transition-colors text-balance">
                      {hobby.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#6E4B59] leading-relaxed">
                      {hobby.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#F4E1E9] flex items-center justify-between text-xs font-medium text-[#9A2E57]">
                    <span>Přečíst více</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
