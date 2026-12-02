import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ProblemSectionProps {
  onScrollNext: () => void;
}

export const ProblemSection: React.FC<ProblemSectionProps> = ({ onScrollNext }) => {
  const channels = [
    {
      label: 'DIGITAL ADS',
      issue: 'LOW ATTENTION',
      text: 'Ad-blockers, scroll fatigue, and saturated social feeds result in passive, fleeting impressions with zero campus root.',
    },
    {
      label: 'INFLUENCERS',
      issue: 'FRAGMENTED',
      text: 'One-off sponsored stories lack physical footprint and peer-to-peer credibility inside daily campus micro-communities.',
    },
    {
      label: 'TRADITIONAL MARKETING',
      issue: 'OPERATIONAL BOTTLENECK',
      text: 'Navigating university administration, unorganized clubs, and physical distribution creates friction with zero trackable attribution.',
    },
  ];

  return (
    <section
      id="problem"
      className="relative min-h-screen w-full flex flex-col justify-between py-24 px-8 sm:px-12 max-w-[1400px] mx-auto bg-white"
    >
      {/* Chapter Marker */}
      <div className="flex items-center justify-between border-b border-neutral-200/80 pb-4 text-[11px] font-mono tracking-[0.14em] text-neutral-400 uppercase">
        <div className="flex items-center gap-3">
          <span className="text-black font-semibold">02 / 12</span>
          <span className="text-neutral-300">·</span>
          <span className="text-neutral-500 font-medium">THE PROBLEM</span>
        </div>
        <span className="text-neutral-400">CHAPTER 02</span>
      </div>

      <div className="my-auto py-14 space-y-16">
        {/* Core Headline */}
        <div className="max-w-4xl space-y-4">
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-medium">
            01 / THE PROBLEM
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-black tracking-[-0.05em] leading-[1.04]">
            BRANDS CAN REACH STUDENTS. <br />
            <span className="text-neutral-400 font-normal">BUT REACHING THE CAMPUS IS DIFFERENT.</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-600 max-w-2xl font-normal leading-relaxed pt-1">
            Youth attention is won inside dining halls, lecture corridors, dorm rooms, and peer conversations — not isolated banner impressions.
          </p>
        </div>

        {/* Minimal Editorial Breakdown Table */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-neutral-200/80 divide-y md:divide-y-0 md:divide-x divide-neutral-200/80">
          {channels.map((ch, idx) => (
            <div key={idx} className="py-8 md:px-8 first:pl-0 last:pr-0 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-500 uppercase tracking-wider">{ch.label}</span>
                <span className="text-neutral-400">0{idx + 1}</span>
              </div>
              <div className="text-lg font-bold text-black tracking-[-0.03em]">
                {ch.issue}
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                {ch.text}
              </p>
            </div>
          ))}
        </div>

        {/* Positioning Statement */}
        <div className="max-w-3xl pl-6 border-l-2 border-black py-1 space-y-1.5">
          <p className="text-xl sm:text-2xl font-bold text-black tracking-[-0.03em] leading-snug">
            THE CAMPUS IS STILL ONE OF THE MOST POWERFUL PLACES TO CREATE REAL-WORLD ATTENTION.
          </p>
          <p className="text-xs sm:text-sm text-neutral-500 font-normal">
            A high-density physical environment where thousands of daily cultural and buying habits form simultaneously.
          </p>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="flex items-center justify-between pt-4 border-t border-neutral-200/80 text-[11px] font-mono text-neutral-400">
        <span className="uppercase tracking-[0.14em]">02 · The Problem</span>
        <button
          onClick={onScrollNext}
          className="hover:text-black transition-colors cursor-pointer flex items-center gap-1.5 uppercase tracking-[0.14em]"
        >
          <span>See Unified Campaign</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </section>
  );
};
