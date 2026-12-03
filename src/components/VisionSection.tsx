import React from 'react';
import { VisionGoal } from '../types/portfolio';
import { MiniFlower } from './MiniFlower';
import { RibbonBow } from './RibbonBow';

interface VisionSectionProps {
  intro: string;
  statement: string;
  goals: VisionGoal[];
}

export const VisionSection: React.FC<VisionSectionProps> = ({
  intro,
  statement,
  goals,
}) => {
  return (
    <section id="cile" className="py-16 sm:py-20 border-t border-[#EED4DE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#9A2E57] mb-2">
            05. Cíle a vize do budoucna
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#2B1820] text-balance">
            Co si přeji, aby se vyplnilo
            <RibbonBow
              size="md"
              className="ml-3 -translate-y-0.5 align-middle"
            />
          </h2>
          <p className="mt-3 text-[15px] text-[#6E4B59] leading-relaxed">
            {intro}
          </p>
        </div>

        {/* Main personal wish / reflection card */}
        <div className="rounded-2xl border border-[#EED4DE] bg-[#FFF9FB] p-6 sm:p-8 mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#FBE9F0] to-[#F7DAE5] border border-[#F2DCE5] flex items-center justify-center shrink-0">
            <MiniFlower size="sm" />
          </div>
          <p className="font-display text-lg sm:text-xl italic text-[#472B36] leading-relaxed text-balance">
            „{statement}“
          </p>
        </div>

        {/* Grid of future goals and wishes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {goals.map((goal, index) => {
            const isFullWidthLast =
              goals.length % 2 === 1 && index === goals.length - 1;

            return (
              <article
                key={goal.id}
                className={`rounded-2xl border border-[#EED4DE] bg-[#FFF9FB] p-6 sm:p-7 flex flex-col justify-between ${
                  isFullWidthLast ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="font-display text-2xl font-semibold text-[#B53363] tabular-nums">
                      {goal.order}
                    </span>
                    {goal.horizon && (
                      <span className="text-xs font-medium text-[#8C5A6D]">
                        {goal.horizon}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#2B1820] mb-2.5 text-balance">
                    {goal.title}
                  </h3>

                  <p className="text-sm text-[#6E4B59] leading-relaxed">
                    {goal.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
