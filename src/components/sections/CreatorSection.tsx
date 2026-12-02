import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface CreatorSectionProps {
  onScrollNext: () => void;
}

export const CreatorSection: React.FC<CreatorSectionProps> = ({ onScrollNext }) => {
  const [selectedFormat, setSelectedFormat] = useState(0);

  const formats = [
    {
      id: 'reels',
      name: 'CAMPUS REELS',
      platform: 'Instagram / TikTok',
      hook: '"Asking engineering students to rate this blindfolded"',
      setting: 'Filmed on the campus quad lawn during mid-day break',
      distribution: 'Shared directly into batch chats and class forums',
    },
    {
      id: 'shorts',
      name: 'MICRO SHORTS',
      platform: 'YouTube Shorts',
      hook: '"How to survive 8 AM finals with one product"',
      setting: 'Filmed inside university library study cubicles',
      distribution: 'Algorithmic collegiate search discovery',
    },
    {
      id: 'stories',
      name: 'DAY-IN-THE-LIFE STORIES',
      platform: 'Snapchat & Instagram',
      hook: '"Backpack essentials before midterms"',
      setting: 'Filmed inside student dorm rooms & campus cafes',
      distribution: 'Direct swipe-up link tracking with conversion UTMs',
    },
    {
      id: 'ugc',
      name: 'STUDENT PEER UGC',
      platform: 'Organic Student Submissions',
      hook: '"Reaction to the pop-up booth on the lawn"',
      setting: 'Candid event crowd footage & unboxing reactions',
      distribution: 'Authentic peer-to-peer social proof',
    },
  ];

  const current = formats[selectedFormat];

  return (
    <section
      id="creators"
      className="relative min-h-screen w-full flex flex-col justify-between py-24 px-8 sm:px-12 max-w-[1400px] mx-auto bg-white"
    >
      {/* Chapter Marker */}
      <div className="flex items-center justify-between border-b border-neutral-200/80 pb-4 text-[11px] font-mono tracking-[0.14em] text-neutral-400 uppercase">
        <div className="flex items-center gap-3">
          <span className="text-black font-semibold">07 / 12</span>
          <span className="text-neutral-300">·</span>
          <span className="text-neutral-500 font-medium">CONTENT AMPLIFICATION</span>
        </div>
        <span className="text-neutral-400">CHAPTER 07</span>
      </div>

      <div className="my-auto py-14 space-y-12">
        {/* Headline */}
        <div className="max-w-4xl space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-medium">
            06 / CREATORS + UGC
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-black tracking-[-0.05em] leading-[1.04]">
            TURN CAMPUS ATTENTION <br />
            <span className="text-neutral-400 font-normal">INTO CONTENT PEOPLE SHARE.</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-600 max-w-2xl font-normal leading-relaxed">
            Student creators make native, relatable content that feels like peer advice rather than a corporate ad.
          </p>
        </div>

        {/* Content Flow Line */}
        <div className="border-t border-b border-neutral-200/80 py-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-neutral-600">
            <span className="font-semibold text-black">BRAND BRIEF</span>
            <span className="text-neutral-300">→</span>
            <span className="font-semibold text-black">STUDENT CREATOR</span>
            <span className="text-neutral-300">→</span>
            <span className="font-semibold text-black">NATIVE CONTENT</span>
            <span className="text-neutral-300">→</span>
            <span className="font-semibold text-black">CAMPUS DISTRIBUTION</span>
            <span className="text-neutral-300">→</span>
            <span className="font-semibold text-black">CONVERSION</span>
          </div>
        </div>

        {/* Format Selector & Line Viewport */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-6 space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-400 block">
              VERTICAL VIDEO FORMATS
            </span>
            <div className="divide-y divide-neutral-200/80 border-t border-b border-neutral-200/80">
              {formats.map((fmt, idx) => {
                const isSelected = selectedFormat === idx;
                return (
                  <button
                    key={fmt.id}
                    onClick={() => setSelectedFormat(idx)}
                    className={`w-full py-4 text-left flex items-center justify-between cursor-pointer transition-colors px-2 ${
                      isSelected ? 'bg-neutral-50 font-semibold' : 'hover:bg-neutral-50/50'
                    }`}
                  >
                    <div>
                      <div className="text-base font-bold text-black tracking-[-0.02em]">
                        {fmt.name}
                      </div>
                      <div className="text-xs text-neutral-500 font-mono">
                        {fmt.platform}
                      </div>
                    </div>
                    <span className="text-xs font-mono text-neutral-400">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Editorial Preview Panel */}
          <div className="md:col-span-6 bg-neutral-50 border border-neutral-200 rounded-[4px] p-6 sm:p-8 space-y-6">
            <div className="border-b border-neutral-200 pb-4">
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-400">
                FORMAT BRIEFING
              </span>
              <h3 className="text-2xl font-bold text-black tracking-[-0.03em] mt-1">
                {current.name}
              </h3>
              <p className="text-xs font-mono text-neutral-500 mt-0.5">
                {current.platform}
              </p>
            </div>

            <div className="space-y-4 text-xs font-mono">
              <div>
                <span className="text-neutral-400 uppercase tracking-wider block mb-1">Authentic Hook Angle:</span>
                <p className="text-sm font-sans font-medium text-black">
                  {current.hook}
                </p>
              </div>

              <div>
                <span className="text-neutral-400 uppercase tracking-wider block mb-1">Campus Ground Setting:</span>
                <p className="text-sm font-sans text-neutral-700">
                  {current.setting}
                </p>
              </div>

              <div>
                <span className="text-neutral-400 uppercase tracking-wider block mb-1">Audience Distribution:</span>
                <p className="text-sm font-sans text-neutral-700">
                  {current.distribution}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="flex items-center justify-between pt-4 border-t border-neutral-200/80 text-[11px] font-mono text-neutral-400">
        <span className="uppercase tracking-[0.14em]">07 · Creators + UGC</span>
        <button
          onClick={onScrollNext}
          className="hover:text-black transition-colors cursor-pointer flex items-center gap-1.5 uppercase tracking-[0.14em]"
        >
          <span>See Campaign Measurement</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </section>
  );
};
