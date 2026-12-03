import React from 'react';
import { RibbonBow } from './RibbonBow';

interface HeaderProps {
  name: string;
}

export const Header: React.FC<HeaderProps> = ({ name }) => {
  return (
    <header className="sticky top-0 z-30 bg-[#FDF2F6]/92 backdrop-blur-md border-b border-[#EED4DE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark with satin bow next to name */}
        <a
          href="#o-mne"
          className="inline-flex items-center gap-2.5 text-[#2B1820] hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B53363] rounded-md px-1"
        >
          <span className="font-display text-lg sm:text-xl font-semibold tracking-tight">
            {name}
          </span>
          <RibbonBow size="sm" />
        </a>

        {/* Clean single-line text navigation links */}
        <nav
          aria-label="Hlavní navigace"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6E4B59]"
        >
          <a
            href="#o-mne"
            className="hover:text-[#2B1820] transition-colors py-1 border-b border-transparent hover:border-[#B53363] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B53363] rounded-sm"
          >
            O mně
          </a>
          <a
            href="#zaliby"
            className="hover:text-[#2B1820] transition-colors py-1 border-b border-transparent hover:border-[#B53363] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B53363] rounded-sm"
          >
            Záliby
          </a>
          <a
            href="#skola"
            className="hover:text-[#2B1820] transition-colors py-1 border-b border-transparent hover:border-[#B53363] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B53363] rounded-sm"
          >
            Škola
          </a>
          <a
            href="#kisk"
            className="hover:text-[#2B1820] transition-colors py-1 border-b border-transparent hover:border-[#B53363] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B53363] rounded-sm"
          >
            KISK
          </a>
          <a
            href="#cile"
            className="hover:text-[#2B1820] transition-colors py-1 border-b border-transparent hover:border-[#B53363] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B53363] rounded-sm"
          >
            Cíle
          </a>
        </nav>
      </div>

      {/* Compact mobile jump links — total sticky bar stays within 15% mobile height */}
      <nav
        aria-label="Mobilní navigace"
        className="md:hidden border-t border-[#F3DCE5] px-5 py-2 flex items-center justify-center gap-4 text-xs font-medium text-[#6E4B59]"
      >
        <a
          href="#o-mne"
          className="hover:text-[#2B1820] whitespace-nowrap shrink-0 py-0.5"
        >
          O mně
        </a>
        <span aria-hidden="true" className="text-[#D4A7B8]">
          ·
        </span>
        <a
          href="#zaliby"
          className="hover:text-[#2B1820] whitespace-nowrap shrink-0 py-0.5"
        >
          Záliby
        </a>
        <span aria-hidden="true" className="text-[#D4A7B8]">
          ·
        </span>
        <a
          href="#skola"
          className="hover:text-[#2B1820] whitespace-nowrap shrink-0 py-0.5"
        >
          Škola
        </a>
        <span aria-hidden="true" className="text-[#D4A7B8]">
          ·
        </span>
        <a
          href="#kisk"
          className="hover:text-[#2B1820] whitespace-nowrap shrink-0 py-0.5"
        >
          KISK
        </a>
        <span aria-hidden="true" className="text-[#D4A7B8]">
          ·
        </span>
        <a
          href="#cile"
          className="hover:text-[#2B1820] whitespace-nowrap shrink-0 py-0.5"
        >
          Cíle
        </a>
      </nav>
    </header>
  );
};
