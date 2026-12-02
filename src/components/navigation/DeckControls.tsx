import React, { useState } from 'react';
import { ChevronUp, ChevronDown, ListFilter } from 'lucide-react';
import { SectionId } from '../../types';

interface DeckControlsProps {
  currentSection: SectionId;
  sectionIndex: number;
  totalSections: number;
  onNavigateIndex: (index: number) => void;
  scrollProgress?: number;
  audioEnabled?: boolean;
  onToggleAudio?: () => void;
}

const SECTION_TITLES: { id: SectionId; title: string }[] = [
  { id: 'hero', title: 'Overview' },
  { id: 'services', title: 'Our Services' },
  { id: 'goals', title: 'Campaign Goals' },
  { id: 'how-it-works', title: 'How We Work' },
  { id: 'why-unithix', title: 'Why UNITHIX' },
  { id: 'measurement', title: 'Campaign Measurement' },
  { id: 'pricing', title: 'Campaign Pricing' },
  { id: 'faq', title: 'Frequently Asked Questions' },
  { id: 'inquiry', title: 'Plan a Campaign' },
  { id: 'final', title: 'Epilogue' },
];

export const DeckControls: React.FC<DeckControlsProps> = ({
  currentSection,
  sectionIndex,
  totalSections,
  onNavigateIndex,
  scrollProgress,
}) => {
  const [showChapterMenu, setShowChapterMenu] = useState(false);

  const formattedCurrent = String(sectionIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalSections).padStart(2, '0');
  const currentTitle = SECTION_TITLES[sectionIndex]?.title || 'Overview';

  const effectiveProgress =
    typeof scrollProgress === 'number'
      ? Math.min(100, Math.max(0, scrollProgress * 100))
      : totalSections > 1
      ? Math.round((sectionIndex / (totalSections - 1)) * 100)
      : 0;

  const isHero = sectionIndex === 0;

  return (
    <>
      {/* 1px Hairline Reading Depth Line at Top */}
      <div
        className="fixed top-[76px] left-0 right-0 h-[1.5px] bg-neutral-200/60 z-40 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-neutral-900 transition-all duration-150"
          style={{ width: `${effectiveProgress}%` }}
        />
      </div>

      {/* Floating Quiet Deck Index HUD on bottom right */}
      {!isHero && (
        <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
          {/* Chapter Quick Switcher Menu */}
          {showChapterMenu && (
            <div className="absolute bottom-12 right-0 w-64 bg-white/95 backdrop-blur-md border border-neutral-200 rounded-[2px] shadow-xl p-2 space-y-0.5 max-h-[70vh] overflow-y-auto">
              <div className="px-3 py-1.5 text-[9px] font-mono uppercase tracking-[0.16em] text-neutral-400 border-b border-neutral-100 flex items-center justify-between">
                <span>CHAPTER INDEX</span>
                <span>{formattedTotal} TOTAL</span>
              </div>
              {SECTION_TITLES.map((sec, idx) => (
                <button
                  key={sec.id}
                  onClick={() => {
                    onNavigateIndex(idx);
                    setShowChapterMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-[2px] text-xs font-mono transition-colors flex items-center justify-between cursor-pointer ${
                    sectionIndex === idx
                      ? 'bg-neutral-900 text-white font-semibold'
                      : 'text-neutral-600 hover:bg-neutral-100 hover:text-black'
                  }`}
                >
                  <span className="truncate">{sec.title}</span>
                  <span className="text-[10px] opacity-60">0{idx + 1}</span>
                </button>
              ))}
            </div>
          )}

          {/* Compact Deck HUD Pill */}
          <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md border border-neutral-200/80 px-3 py-1.5 rounded-[2px] shadow-sm text-neutral-800">
            <button
              onClick={() => setShowChapterMenu(!showChapterMenu)}
              className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider hover:text-black transition-colors cursor-pointer"
              title="Open Chapter Index"
            >
              <ListFilter className="w-3.5 h-3.5 text-neutral-500" />
              <span className="font-semibold text-black">{formattedCurrent}</span>
              <span className="text-neutral-400">/</span>
              <span className="text-neutral-400">{formattedTotal}</span>
              <span className="hidden md:inline-block text-[11px] text-neutral-500 max-w-[120px] truncate border-l border-neutral-200 pl-2 ml-1">
                {currentTitle}
              </span>
            </button>

            <div className="flex items-center gap-0.5 border-l border-neutral-200 pl-1.5">
              <button
                onClick={() => onNavigateIndex(Math.max(0, sectionIndex - 1))}
                disabled={sectionIndex === 0}
                className="p-1 hover:text-black disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                aria-label="Previous Chapter"
              >
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() =>
                  onNavigateIndex(Math.min(totalSections - 1, sectionIndex + 1))
                }
                disabled={sectionIndex === totalSections - 1}
                className="p-1 hover:text-black disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                aria-label="Next Chapter"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
