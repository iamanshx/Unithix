import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface TimelineSectionProps {
  onScrollNext: () => void;
}

interface TimelinePhase {
  day: string;
  title: string;
  subtitle: string;
  description: string;
  operations: string[];
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({ onScrollNext }) => {
  const [selectedPhase, setSelectedPhase] = useState(0);

  const phases: TimelinePhase[] = [
    {
      day: '01',
      title: 'LAUNCH',
      subtitle: 'Strategy & Administrative Permissions',
      description:
        'Campaign objectives are locked, campus permits and university clearances are finalized, and physical collateral is manufactured and dispatched.',
      operations: [
        'Administrative permits verified with university authorities',
        'Physical collateral printed and shipped to local campus hubs',
        'Target student clusters mapped across academic wings',
      ],
    },
    {
      day: '07',
      title: 'AMBASSADORS',
      subtitle: 'On-Ground Briefing & Staging',
      description:
        'Selected campus ambassadors are briefed, equipped with customized physical sampling kits and personalized QR attribution codes.',
      operations: [
        'Campus ambassador briefing & product distribution',
        'Approved bulletin poster placements across halls',
        'Campus peer group chat introductions begin',
      ],
    },
    {
      day: '15',
      title: 'CREATORS',
      subtitle: 'Hyper-Local Campus UGC Wave',
      description:
        'Collegiate creators record and publish high-retention short-form videos filmed in recognizable campus hotspots.',
      operations: [
        'Creators filming at student cafeterias, quad lawns, and libraries',
        'Reels & TikTok videos tag campus location handles',
        'Peer challenges invite organic student participation',
      ],
    },
    {
      day: '21',
      title: 'ACTIVATION',
      subtitle: 'Physical Pop-Up & High-Footfall Staging',
      description:
        'The main experiential event kicks off in the central university plaza with interactive sampling, live games, and QR reward drops.',
      operations: [
        'Experiential pop-up booth erected at central student quad',
        'High-volume product sampling with instant digital QR signups',
        'Live games and peer interactions generate peak foot traffic',
      ],
    },
    {
      day: '30',
      title: 'REPORT',
      subtitle: 'Analytics & Attribution Readout',
      description:
        'Audit-ready campaign performance readout delivered, tracking physical impressions, scan rate, verified leads, and conversion velocity.',
      operations: [
        'Attribution data consolidated across ambassador referral links',
        'Engagement metrics audited across all creator UGC assets',
        'Post-campaign brand sentiment check amongst student groups',
      ],
    },
  ];

  const current = phases[selectedPhase];

  return (
    <section
      id="timeline"
      className="relative min-h-screen w-full flex flex-col justify-between py-24 px-8 sm:px-12 max-w-[1400px] mx-auto bg-white"
    >
      {/* Chapter Marker */}
      <div className="flex items-center justify-between border-b border-neutral-200/80 pb-4 text-[11px] font-mono tracking-[0.14em] text-neutral-400 uppercase">
        <div className="flex items-center gap-3">
          <span className="text-black font-semibold">04 / 12</span>
          <span className="text-neutral-300">·</span>
          <span className="text-neutral-500 font-medium">EXECUTION TIMELINE</span>
        </div>
        <span className="text-neutral-400">CHAPTER 04</span>
      </div>

      <div className="my-auto py-14 space-y-12">
        {/* Headline */}
        <div className="max-w-4xl space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-medium">
            03 / THE 30-DAY TAKEOVER
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-black tracking-[-0.05em] leading-[1.04]">
            FROM BRAND BRIEF TO <br />
            <span className="text-neutral-400 font-normal">CAMPUS TAKEOVER.</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-600 max-w-2xl font-normal leading-relaxed">
            UNITHIX coordinates the people, content, activations and tracking required to execute a campus campaign.
          </p>
        </div>

        {/* Minimalist Timeline Line & Milestones */}
        <div className="border-t border-neutral-200/80 pt-8 space-y-8">
          {/* Timeline Bar Navigation */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {phases.map((p, idx) => {
              const isSelected = idx === selectedPhase;
              return (
                <button
                  key={p.day}
                  onClick={() => setSelectedPhase(idx)}
                  className={`text-left p-4 border transition-all cursor-pointer rounded-[4px] ${
                    isSelected
                      ? 'border-black bg-neutral-50'
                      : 'border-neutral-200 hover:border-neutral-400 bg-white'
                  }`}
                >
                  <div className="text-[11px] font-mono text-neutral-500 mb-1">
                    DAY {p.day}
                  </div>
                  <div className="text-base sm:text-lg font-bold text-black tracking-[-0.02em]">
                    {p.title}
                  </div>
                  <div className="w-full h-[1.5px] mt-3 bg-neutral-200 relative overflow-hidden">
                    {isSelected && <div className="absolute inset-0 bg-black" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Minimalist Selected Phase Details */}
          <div className="border-t border-b border-neutral-200/80 py-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500">
                PHASE DAY {current.day} — {current.title}
              </span>
              <h3 className="text-2xl font-bold text-black tracking-[-0.03em]">
                {current.subtitle}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                {current.description}
              </p>
            </div>

            <div className="md:col-span-7 space-y-3 md:border-l md:border-neutral-200/80 md:pl-8">
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500 block">
                ON-GROUND ACTIONS
              </span>
              <div className="space-y-2">
                {current.operations.map((op, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs text-neutral-700">
                    <span className="w-1 h-1 rounded-full bg-black mt-1.5 shrink-0" />
                    <span>{op}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="flex items-center justify-between pt-4 border-t border-neutral-200/80 text-[11px] font-mono text-neutral-400">
        <span className="uppercase tracking-[0.14em]">04 · 30-Day Campus Takeover</span>
        <button
          onClick={onScrollNext}
          className="hover:text-black transition-colors cursor-pointer flex items-center gap-1.5 uppercase tracking-[0.14em]"
        >
          <span>Explore The Student Network</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </section>
  );
};
