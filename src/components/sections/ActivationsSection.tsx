import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface ActivationsSectionProps {
  onScrollNext: () => void;
}

interface ActivationItem {
  id: string;
  name: string;
  category: string;
  description: string;
  impact: string;
}

export const ActivationsSection: React.FC<ActivationsSectionProps> = ({ onScrollNext }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(0);

  const items: ActivationItem[] = [
    {
      id: 'branding',
      name: 'CAMPUS BRANDING',
      category: 'Physical',
      description:
        'Dominant branding across major university thoroughfares, library entrances, sports complexes, and faculty archways with institutional approvals.',
      impact: 'High-density daily student foot traffic impressions',
    },
    {
      id: 'ambassadors',
      name: 'STUDENT AMBASSADORS',
      category: 'Human',
      description:
        'Vetted student reps who talk to peers, answer real questions, demo products live, and share customized tracking links directly inside class chats.',
      impact: 'Unmatched peer trust and authentic word-of-mouth credibility',
    },
    {
      id: 'creators',
      name: 'STUDENT CREATORS',
      category: 'Digital',
      description:
        'Collegiate creators recording relatable short-form content in recognizable lecture halls, courtyards, and hostel corridors that Gen-Z feeds prioritize.',
      impact: 'Organic algorithmic distribution across local youth feeds',
    },
    {
      id: 'events',
      name: 'EVENTS & POP-UPS',
      category: 'Experiential',
      description:
        'Branded gaming stations, pop-up lounges, interactive photo booths, and quad lawn festival takeovers staged directly on campus grounds.',
      impact: 'Concentrated physical footfall and high-buzz viral energy',
    },
    {
      id: 'sampling',
      name: 'SAMPLING',
      category: 'Physical',
      description:
        'Organized product distributions during peak moments: morning class rush, library exam study sessions, and hostel evening common hours.',
      impact: 'Immediate physical trial with direct conversion hooks',
    },
    {
      id: 'ugc',
      name: 'UGC CHALLENGES',
      category: 'Viral',
      description:
        'Structured digital prompts that motivate students across departments to create and post their own videos in exchange for perks and status.',
      impact: 'Exponential user-generated content volume from authentic students',
    },
    {
      id: 'qr',
      name: 'QR CAMPAIGNS',
      category: 'Digital',
      description:
        'High-contrast scan portals embedded across flyers, stickers, food court table cards, and booth backdrops linking straight to instant app flows.',
      impact: '100% attributable, timestamped physical-to-digital scan data',
    },
    {
      id: 'referrals',
      name: 'REFERRALS & LEADERBOARDS',
      category: 'Viral',
      description:
        'Gamified referral loops where hostels and fraternities compete on live leaderboards for exclusive rewards, driving exponential peer invites.',
      impact: 'Organic viral coefficient multiplier across student housing',
    },
  ];

  const active = hoveredIdx !== null ? items[hoveredIdx] : items[0];

  return (
    <section
      id="activations"
      className="relative min-h-screen w-full flex flex-col justify-between py-24 px-8 sm:px-12 max-w-[1400px] mx-auto bg-white"
    >
      {/* Chapter Marker */}
      <div className="flex items-center justify-between border-b border-neutral-200/80 pb-4 text-[11px] font-mono tracking-[0.14em] text-neutral-400 uppercase">
        <div className="flex items-center gap-3">
          <span className="text-black font-semibold">06 / 12</span>
          <span className="text-neutral-300">·</span>
          <span className="text-neutral-500 font-medium">ACTIVATION SUITE</span>
        </div>
        <span className="text-neutral-400">CHAPTER 06</span>
      </div>

      <div className="my-auto py-14 space-y-12">
        {/* Headline */}
        <div className="max-w-4xl space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-medium">
            05 / WHAT WE ACTIVATE
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-black tracking-[-0.05em] leading-[1.04]">
            WHAT A BRAND CAN <br />
            <span className="text-neutral-400 font-normal">ACTIVATE ON CAMPUS.</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-600 max-w-2xl font-normal leading-relaxed">
            Every layer of the university environment can be orchestrated into a cohesive, branded journey.
          </p>
        </div>

        {/* Clean Editorial Layout */}
        <div className="border-t border-neutral-200/80 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Numbered Editorial List */}
          <div className="lg:col-span-7 divide-y divide-neutral-200/80 border-t border-b border-neutral-200/80">
            {items.map((item, idx) => {
              const isActive = hoveredIdx === idx;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onClick={() => setHoveredIdx(idx)}
                  className={`py-4 sm:py-5 px-3 flex items-center justify-between cursor-pointer transition-colors ${
                    isActive ? 'bg-neutral-50' : 'hover:bg-neutral-50/50'
                  }`}
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-xs text-neutral-400">
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-base sm:text-lg font-bold tracking-[-0.02em] transition-colors ${
                        isActive ? 'text-black' : 'text-neutral-700'
                      }`}
                    >
                      {item.name}
                    </span>
                  </div>

                  <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-400">
                    {item.category}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Sticky Details Pane */}
          <div className="lg:col-span-5 bg-neutral-50 border border-neutral-200 rounded-[4px] p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-400">
                CAMPAIGN ACTIVITY
              </span>
              <h3 className="text-2xl font-bold text-black tracking-[-0.03em] mt-1">
                {active.name}
              </h3>
              <span className="inline-block mt-1 text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                Category: {active.category}
              </span>
            </div>

            <p className="text-sm text-neutral-600 leading-relaxed font-normal">
              {active.description}
            </p>

            <div className="pt-4 border-t border-neutral-200 space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-400 block">
                BRAND MEASURABLE IMPACT
              </span>
              <p className="text-sm font-semibold text-black">
                {active.impact}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="flex items-center justify-between pt-4 border-t border-neutral-200/80 text-[11px] font-mono text-neutral-400">
        <span className="uppercase tracking-[0.14em]">06 · What We Activate</span>
        <button
          onClick={onScrollNext}
          className="hover:text-black transition-colors cursor-pointer flex items-center gap-1.5 uppercase tracking-[0.14em]"
        >
          <span>See Creators & UGC</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </section>
  );
};
