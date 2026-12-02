import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { NetworkNode } from '../../types';

interface NetworkSectionProps {
  onScrollNext: () => void;
}

export const NetworkSection: React.FC<NetworkSectionProps> = ({ onScrollNext }) => {
  const [activeNodeId, setActiveNodeId] = useState<string>('ambassadors');

  const nodes: NetworkNode[] = [
    {
      id: 'ambassadors',
      title: 'CAMPUS AMBASSADORS',
      role: 'Peer Evangelism & Direct Dialogue',
      description:
        'Vetted, influential students stationed within key faculties who drive word-of-mouth conversations, distribute product samples, and spark peer adoption.',
      responsibilities: [
        'Peer-to-peer product demonstrations and sampling in residential dorms',
        'Distributing customized QR codes and tracking conversion links',
        'Facilitating brand introductions inside campus social circles',
      ],
      reachScope: 'Direct personal influence across dorms and lecture halls',
    },
    {
      id: 'creators',
      title: 'STUDENT CREATORS',
      role: 'Native Campus UGC & Short-Form Video',
      description:
        'Authentic content creators who live on campus and understand the humor, culture, and aesthetics that resonate with fellow students.',
      responsibilities: [
        'Producing high-velocity Reels, TikToks, and Shorts filmed on campus',
        'Participating in structured brand storytelling prompts',
        'Driving digital traffic to localized campus landing pages',
      ],
      reachScope: 'Campus-wide viral distribution via vertical video feeds',
    },
    {
      id: 'events',
      title: 'EVENT TEAMS',
      role: 'Experiential Crew & Production Support',
      description:
        'Trained on-ground operational teams responsible for staging pop-up booths, managing crowd flow, and handling giveaways.',
      responsibilities: [
        'Rapid setup and takedown of pop-up booths and experiential staging',
        'Managing crowd flow, inventory tracking, and giveaway handoffs',
        'Assisting with on-site app download verification and badge checks',
      ],
      reachScope: 'High-footfall central student plazas and sporting areas',
    },
    {
      id: 'communities',
      title: 'CAMPUS COMMUNITIES',
      role: 'Societies, Clubs & Interest Collectives',
      description:
        'Direct alignments with university tech clubs, sports fraternities, business societies, and cultural organizations to embed campaigns into trusted hubs.',
      responsibilities: [
        'Integrating brand challenges into scheduled club hackathons and mixers',
        'Sponsoring university student community projects and social events',
        'Reaching highly niche audiences (e.g. CS majors, athletes, designers)',
      ],
      reachScope: 'Engaged, high-intent interest-based student groups',
    },
    {
      id: 'leaders',
      title: 'STUDENT LEADERS',
      role: 'Student Government & Resident Advisors',
      description:
        'Respected student representatives with credibility and organizational leverage across residential hostels and departmental councils.',
      responsibilities: [
        'Advising on campus cultural sensitivities and optimal timing',
        'Connecting campaigns with hostel floor representatives',
        'Facilitating official campus clearance protocols',
      ],
      reachScope: 'Institutional credibility and administrative alignment',
    },
  ];

  const selected = nodes.find((n) => n.id === activeNodeId) || nodes[0];

  return (
    <section
      id="network"
      className="relative min-h-screen w-full flex flex-col justify-between py-24 px-8 sm:px-12 max-w-[1400px] mx-auto bg-white"
    >
      {/* Chapter Marker */}
      <div className="flex items-center justify-between border-b border-neutral-200/80 pb-4 text-[11px] font-mono tracking-[0.14em] text-neutral-400 uppercase">
        <div className="flex items-center gap-3">
          <span className="text-black font-semibold">05 / 12</span>
          <span className="text-neutral-300">·</span>
          <span className="text-neutral-500 font-medium">CAMPUS NETWORK</span>
        </div>
        <span className="text-neutral-400">CHAPTER 05</span>
      </div>

      <div className="my-auto py-14 space-y-12">
        {/* Headline */}
        <div className="max-w-4xl space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-medium">
            04 / CAMPUS NETWORK
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-black tracking-[-0.05em] leading-[1.04]">
            THE PEOPLE WHO MAKE <br />
            <span className="text-neutral-400 font-normal">THE CAMPUS MOVE.</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-600 max-w-2xl font-normal leading-relaxed">
            Brands don&apos;t just need impressions. They need people on the ground who can activate attention, spark conversations, and build trust.
          </p>
        </div>

        {/* Minimal Swiss Tabs & Content Grid */}
        <div className="border-t border-neutral-200/80 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Node selection list */}
          <div className="lg:col-span-5 divide-y divide-neutral-200/80 border-t border-b border-neutral-200/80">
            {nodes.map((node) => {
              const isSelected = node.id === activeNodeId;
              return (
                <button
                  key={node.id}
                  onClick={() => setActiveNodeId(node.id)}
                  className={`w-full py-4 px-3 text-left transition-all cursor-pointer flex items-center justify-between ${
                    isSelected ? 'bg-neutral-50 font-semibold' : 'hover:bg-neutral-50/60'
                  }`}
                >
                  <div>
                    <div className="text-sm font-bold text-black tracking-[-0.02em]">
                      {node.title}
                    </div>
                    <div className="text-xs text-neutral-500 mt-0.5">
                      {node.role}
                    </div>
                  </div>
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      isSelected ? 'bg-black' : 'bg-neutral-300'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Node detail display */}
          <div className="lg:col-span-7 bg-neutral-50 border border-neutral-200 rounded-[4px] p-6 sm:p-8 space-y-6">
            <div className="border-b border-neutral-200 pb-4">
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-400">
                CAMPUS NETWORK
              </span>
              <h3 className="text-2xl font-bold text-black tracking-[-0.03em] mt-1">
                {selected.title}
              </h3>
              <p className="text-xs font-mono text-neutral-600 mt-0.5">
                {selected.role}
              </p>
            </div>

            <p className="text-sm text-neutral-700 leading-relaxed font-normal">
              {selected.description}
            </p>

            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase text-neutral-400 tracking-[0.14em] block">
                OPERATIONAL TASKS ON CAMPUS:
              </span>
              <div className="space-y-2">
                {selected.responsibilities.map((resp: string, i: number) => (
                  <div key={i} className="flex items-start gap-3 text-xs text-neutral-700">
                    <span className="w-1 h-1 rounded-full bg-black mt-1.5 shrink-0" />
                    <span>{resp}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-200 flex items-center justify-between text-xs text-neutral-500 font-mono">
              <span className="uppercase text-[10px]">Scope:</span>
              <span className="text-black font-medium">{selected.reachScope}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="flex items-center justify-between pt-4 border-t border-neutral-200/80 text-[11px] font-mono text-neutral-400">
        <span className="uppercase tracking-[0.14em]">05 · Campus Network</span>
        <button
          onClick={onScrollNext}
          className="hover:text-black transition-colors cursor-pointer flex items-center gap-1.5 uppercase tracking-[0.14em]"
        >
          <span>See What A Brand Can Activate</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </section>
  );
};
