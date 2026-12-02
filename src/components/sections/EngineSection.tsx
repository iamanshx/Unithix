import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface EngineSectionProps {
  onScrollNext: () => void;
}

interface PipelineStep {
  name: string;
  role: string;
  desc: string;
}

export const EngineSection: React.FC<EngineSectionProps> = ({ onScrollNext }) => {
  const [activeStep, setActiveStep] = useState(1);

  const steps: PipelineStep[] = [
    {
      name: 'BRAND',
      role: 'Strategic Brief',
      desc: 'Provides target student demographic, product offering, key message, and desired performance KPIs.',
    },
    {
      name: 'UNITHIX',
      role: 'Campaign Execution',
      desc: 'Coordinates the full campus activation: university administrative clearances, talent recruitment, physical staging, and tracking pipelines.',
    },
    {
      name: 'CAMPUS',
      role: 'Campus Presence',
      desc: 'High-density university quads, dormitories, dining halls, and academic departments.',
    },
    {
      name: 'STUDENTS',
      role: 'Peer Ambassadors',
      desc: 'Vetted on-ground students initiating word-of-mouth conversations, product sampling, and peer handshakes.',
    },
    {
      name: 'CREATORS',
      role: 'Authentic Campus UGC',
      desc: 'Collegiate creators capturing native vertical video filmed directly in authentic campus environments.',
    },
    {
      name: 'CONVERSIONS',
      role: 'Attributable Action',
      desc: 'Closed-loop tracking via personalized QR codes, app downloads, lead captures, and verified redemptions.',
    },
  ];

  return (
    <section
      id="engine"
      className="relative min-h-screen w-full flex flex-col justify-between py-24 px-8 sm:px-12 max-w-[1400px] mx-auto bg-white"
    >
      {/* Chapter Marker */}
      <div className="flex items-center justify-between border-b border-neutral-200/80 pb-4 text-[11px] font-mono tracking-[0.14em] text-neutral-400 uppercase">
        <div className="flex items-center gap-3">
          <span className="text-black font-semibold">03 / 12</span>
          <span className="text-neutral-300">·</span>
          <span className="text-neutral-500 font-medium">UNIFIED CAMPAIGN</span>
        </div>
        <span className="text-neutral-400">CHAPTER 03</span>
      </div>

      <div className="my-auto py-14 space-y-12">
        {/* Headline */}
        <div className="max-w-4xl space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-medium">
            02 / UNIFIED CAMPAIGN
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-black tracking-[-0.05em] leading-[1.04]">
            ONE BRAND. <br />
            ONE CAMPUS. <br />
            <span className="text-neutral-400 font-normal">ONE UNIFIED CAMPAIGN.</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-600 max-w-2xl font-normal leading-relaxed">
            We bridge the gap between corporate marketing objectives and hyper-localized student culture through an end-to-end coordinated flow.
          </p>
        </div>

        {/* Minimalist Flow: BRAND ↓ UNITHIX ↓ CAMPUS ↓ STUDENTS ↓ CREATORS ↓ CONVERSIONS */}
        <div className="border-t border-b border-neutral-200/80 py-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 relative">
            {steps.map((s, idx) => {
              const isSelected = activeStep === idx;
              const isUnithix = idx === 1;

              return (
                <button
                  key={s.name}
                  onClick={() => setActiveStep(idx)}
                  className={`text-left p-4 transition-all cursor-pointer border rounded-[4px] relative flex flex-col justify-between min-h-[140px] ${
                    isSelected
                      ? 'border-black bg-neutral-50'
                      : isUnithix
                      ? 'border-neutral-300 bg-white hover:border-black'
                      : 'border-neutral-200 bg-white hover:border-neutral-400'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                      <span className={isSelected ? 'text-black font-bold' : 'text-neutral-400'}>
                        0{idx + 1}
                      </span>
                      {idx < steps.length - 1 && (
                        <ArrowRight className="w-3 h-3 text-neutral-300 hidden lg:block" />
                      )}
                    </div>

                    <div className="font-bold text-base tracking-[-0.02em] text-black">
                      {s.name}
                    </div>

                    <div className="text-[11px] text-neutral-500 mt-1 font-mono">
                      {s.role}
                    </div>
                  </div>

                  {isSelected && (
                    <div className="w-full h-[2px] bg-black mt-4" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Flow Inspection Details */}
          <div className="mt-8 bg-neutral-50 border border-neutral-200 rounded-[4px] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-400">
                STAGE 0{activeStep + 1} SPECIFICATION
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-black tracking-[-0.03em]">
                {steps[activeStep].name} — {steps[activeStep].role}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                {steps[activeStep].desc}
              </p>
            </div>

            <div className="border-t md:border-t-0 md:border-l border-neutral-200 pt-4 md:pt-0 md:pl-8 shrink-0">
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-400 block mb-1">
                HOW WE OPERATE
              </span>
              <span className="text-xs font-semibold text-black tracking-wider uppercase">
                Managed Turnkey by UNITHIX
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="flex items-center justify-between pt-4 border-t border-neutral-200/80 text-[11px] font-mono text-neutral-400">
        <span className="uppercase tracking-[0.14em]">03 · Unified Campaign</span>
        <button
          onClick={onScrollNext}
          className="hover:text-black transition-colors cursor-pointer flex items-center gap-1.5 uppercase tracking-[0.14em]"
        >
          <span>See 30-Day Campus Takeover</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </section>
  );
};
