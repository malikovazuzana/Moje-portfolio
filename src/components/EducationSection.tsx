import React from 'react';
import { GraduationCap } from 'lucide-react';
import { SchoolStage } from '../types/portfolio';
import { RibbonBow } from './RibbonBow';

interface EducationSectionProps {
  intro: string;
  schools: SchoolStage[];
}

export const EducationSection: React.FC<EducationSectionProps> = ({
  intro,
  schools,
}) => {
  return (
    <section id="skola" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#9A2E57] mb-2">
            03. Škola a vzdělání
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#2B1820] text-balance">
            Od základní školy až po vysokou
            <RibbonBow
              size="md"
              className="ml-3 -translate-y-0.5 align-middle"
            />
          </h2>
          <p className="mt-3 text-[15px] text-[#6E4B59] leading-relaxed">
            {intro}
          </p>
        </div>

        {/* 4-stage progression (2x2): 2x Základní -> Střední -> Vysoká */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {schools.map((school) => (
            <article
              key={school.id}
              className={`rounded-2xl border p-6 sm:p-7 transition-colors flex flex-col ${
                school.isCurrent
                  ? 'bg-[#FFFDFD] border-[#D07F9E] shadow-xs'
                  : 'bg-[#FFF9FB] border-[#EED4DE]'
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <span className="font-display text-2xl font-semibold text-[#B53363] tabular-nums">
                  {school.order}
                </span>
                {school.status && (
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#7D4159]">
                    {school.isCurrent && (
                      <GraduationCap className="w-3.5 h-3.5 text-[#B53363]" />
                    )}
                    <span>{school.status}</span>
                  </div>
                )}
              </div>

              <h3 className="font-display text-2xl font-semibold text-[#2B1820] mb-1">
                {school.levelTitle}
              </h3>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#8C5A6D] mb-4 tabular-nums">
                <span>{school.period}</span>
                <span aria-hidden="true">·</span>
                <span>{school.location}</span>
              </div>

              <p className="text-sm font-medium text-[#472B36] mb-1.5">
                {school.schoolName}
              </p>
              <p className="text-xs text-[#9A2E57] mb-4">{school.focus}</p>

              <p className="text-sm text-[#6E4B59] leading-relaxed">
                {school.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

