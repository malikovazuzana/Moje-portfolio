import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { KiskSemester } from '../types/portfolio';
import { MiniFlower } from './MiniFlower';
import { RibbonBow } from './RibbonBow';

interface KiskSectionProps {
  intro: string;
  description: string;
  semesters: KiskSemester[];
}

function getCategoryStyle(type: string): string {
  const normalized = type.toLowerCase();
  if (normalized.includes('povinně volitelný')) {
    return 'text-[#7A496A] decoration-[#DFC1D5]';
  }
  if (normalized.includes('povinný')) {
    return 'text-[#A62D5B] decoration-[#F3B6CD]';
  }
  if (normalized.includes('volitelný')) {
    return 'text-[#4F645B] decoration-[#C5DDD2]';
  }
  if (normalized.includes('celouniverzitní')) {
    return 'text-[#875243] decoration-[#E9C9BF]';
  }
  return 'text-[#9A2E57] decoration-[#ECC6D4]';
}

export const KiskSection: React.FC<KiskSectionProps> = ({
  intro,
  description,
  semesters,
}) => {
  const [activeSemesterId, setActiveSemesterId] = useState<string>(
    semesters[0]?.id || 'sem-1'
  );

  const currentSemester =
    semesters.find((sem) => sem.id === activeSemesterId) || semesters[0];

  return (
    <section id="kisk" className="py-16 sm:py-20 border-t border-[#EED4DE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#9A2E57] mb-2">
            04. KISK a předměty
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#2B1820] text-balance">
            Studium na KISKu
            <RibbonBow
              size="md"
              className="ml-3 -translate-y-0.5 align-middle"
            />
          </h2>
          <p className="mt-3 text-[15px] text-[#6E4B59] leading-relaxed">
            {intro}
          </p>
        </div>

        {/* Pár vět o KISKu */}
        <div className="rounded-2xl border border-[#EED4DE] bg-[#FFF9FB] p-6 sm:p-8 mb-10 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#FBE9F0] to-[#F7DAE5] border border-[#F2DCE5] flex items-center justify-center shrink-0">
            <MiniFlower size="sm" />
          </div>
          <p className="text-[15px] sm:text-base text-[#472B36] leading-relaxed">
            {description}
          </p>
        </div>

        {/* Předměty rozdělené na 6 semestrů */}
        <div className="pt-8 border-t border-[#F2DCE5] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="font-display text-2xl font-semibold text-[#2B1820]">
              Předměty podle semestrů
            </h3>
            <span className="text-xs font-medium text-[#8C5A6D]">
              Bakalářské studium · 6 semestrů
            </span>
          </div>

          {/* 6-semester segmented tab bar with subtle hairline dividers between semesters */}
          <div
            role="tablist"
            aria-label="Výběr semestru na KISKu"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#F7E2EB] rounded-xl border border-[#EED4DE] max-w-full"
          >
            {semesters.map((semester, index) => {
              const isSelected = semester.id === currentSemester?.id;
              return (
                <React.Fragment key={semester.id}>
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="hidden sm:inline-block h-4 w-px bg-[#DFBCCB] mx-0.5 shrink-0"
                    />
                  )}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveSemesterId(semester.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B53363] ${
                      isSelected
                        ? 'bg-[#FFF9FB] text-[#2B1820] shadow-xs'
                        : semester.subjects.length > 0
                          ? 'text-[#472B36] hover:text-[#2B1820]'
                          : 'text-[#8C5A6D] hover:text-[#2B1820]'
                    }`}
                  >
                    {semester.label}
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          {/* Active semester panel */}
          {currentSemester && (
            <div role="tabpanel" aria-label={currentSemester.label}>
              <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#F2DCE5] text-xs text-[#8C5A6D]">
                <span className="font-medium text-[#9A2E57]">
                  {currentSemester.label} · {currentSemester.statusLabel}
                </span>
                <span className="tabular-nums">
                  {currentSemester.subjects.length > 0
                    ? `${currentSemester.subjects.length} předmětů`
                    : 'Zatím bez zapsaných předmětů'}
                </span>
              </div>

              {currentSemester.subjects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentSemester.subjects.map((subject, idx) => {
                    const isFullWidthLast =
                      currentSemester.subjects.length % 2 === 1 &&
                      idx === currentSemester.subjects.length - 1;

                    return (
                      <article
                        key={subject.id}
                        className={`rounded-2xl border border-[#EED4DE] bg-[#FFF9FB] p-5 sm:p-6 flex items-start gap-4 ${
                          isFullWidthLast ? 'md:col-span-2' : ''
                        }`}
                      >
                        <span className="font-display text-xl font-semibold text-[#B53363] tabular-nums shrink-0 mt-0.5">
                          0{idx + 1}.
                        </span>
                        <div className="flex-1">
                          <h4 className="font-display text-lg sm:text-xl font-semibold text-[#2B1820] leading-snug text-balance">
                            {subject.name}
                          </h4>
                          <p
                            className={`mt-1.5 text-[11px] font-semibold tracking-wide underline decoration-2 underline-offset-4 ${getCategoryStyle(
                              subject.type
                            )}`}
                          >
                            {subject.type}
                          </p>
                          {subject.note && (
                            <p className="mt-3 text-sm text-[#472B36] leading-relaxed">
                              {subject.note}
                            </p>
                          )}
                          <div className="mt-3.5 pt-3 border-t border-[#F4E1E9]">
                            <p className="text-[11px] font-semibold text-[#8C5A6D]">
                              Výstupy
                            </p>
                            <p className="mt-1 text-xs text-[#6E4B59] leading-relaxed">
                              {subject.learningOutcome || 'Postupně doplňuji…'}
                            </p>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-2xl border border-[#EED4DE] bg-[#FFF9FB] p-8 sm:p-10 text-center flex flex-col items-center">
                  <div className="w-11 h-11 rounded-xl bg-[#FDF2F6] border border-[#EED4DE] flex items-center justify-center text-[#B53363] mb-3">
                    <BookOpen className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                  <p className="font-display text-xl font-semibold text-[#2B1820] mb-1.5">
                    {currentSemester.label} mě teprve čeká
                  </p>
                  <p className="text-sm text-[#6E4B59] max-w-md leading-relaxed">
                    Předměty pro tento semestr sem postupně doplním, jakmile do něj nastoupím.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
