import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CampaignType } from '../../types';

interface PricingSectionProps {
  onPlanCampaign: (campaignType?: CampaignType | string) => void;
  onScrollNext?: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onPlanCampaign,
}) => {
  const tiers = [
    {
      title: 'Targeted Activation',
      tagline: 'Single-channel or localized campaign',
      indicativeRange: 'Starting from ₹50,000',
      description:
        'Ideal for focused initiatives such as single-campus sampling, a high-impact local billboard, or targeted creator promotion in one locality.',
      deliverables: [
        'Single marketing channel focus (e.g. campus or street outdoor)',
        'Specific college campus, transit hub, or city neighborhood',
        'Direct sampling setup, print production, or outdoor placement',
        'Field supervisor documentation & proof-of-posting report',
      ],
      associatedType: 'Campus & Youth Marketing' as CampaignType,
      turnaround: '7–10 Days lead time',
    },
    {
      title: 'Integrated Campaign',
      tagline: 'Multi-channel city or campus campaign',
      indicativeRange: 'Starting from ₹1.5 Lakh',
      description:
        'A synchronized multi-channel presence combining outdoor media, on-ground activations, and localized digital creators.',
      deliverables: [
        'Coordinated physical and digital channel rollout',
        'Arterial billboard placements or multi-campus university presence',
        'On-ground field teams, product demonstration booths, or sampling hubs',
        'Regional creator coverage and unified attribution report',
      ],
      associatedType: 'Integrated / Multi-Channel' as CampaignType,
      highlighted: true,
      turnaround: '14–21 Days lead time',
    },
    {
      title: 'Multi-City Rollout',
      tagline: 'Comprehensive regional presence',
      indicativeRange: 'Custom Enterprise Scope',
      description:
        'Designed for brands scaling visibility across multiple cities with centralized planning and localized on-ground execution.',
      deliverables: [
        'Synchronized multi-city campaign calendar across urban hubs',
        'Premium outdoor arterial hoardings & transit advertising packages',
        'Regional campus ambassador network & multi-venue experiential tour',
        'Centralized campaign oversight, daily photo audits & executive debrief',
      ],
      associatedType: 'City-Wide Marketing' as CampaignType,
      turnaround: '21–30 Days lead time',
    },
  ];

  return (
    <section
      id="pricing"
      className="py-24 lg:py-32 px-6 lg:px-12 max-w-7xl mx-auto border-t border-neutral-100"
    >
      {/* 12-Column Editorial Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              06 // Investment &amp; Planning
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950">
            Campaign Budgets<span className="text-[#0284c7]">.</span>
          </h2>
          <p className="text-base sm:text-xl text-neutral-600 font-normal max-w-2xl">
            Campaign budgets vary based on channels, cities, duration, and execution requirements.
          </p>
        </div>

        <div className="lg:col-span-5 lg:text-right">
          <p className="text-xs text-neutral-500 max-w-sm ml-auto">
            Transparent cost modeling with itemized fabrication, media leasing, staffing, and compliance fees.
          </p>
        </div>
      </div>

      {/* 3 Columns in a 12-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {tiers.map((tier, idx) => (
          <div
            key={idx}
            className={`p-7 sm:p-8 rounded-xl flex flex-col justify-between transition-all ${
              tier.highlighted
                ? 'border-2 border-neutral-950 bg-neutral-950 text-white shadow-md relative'
                : 'border border-neutral-200 bg-white text-neutral-900 hover:border-neutral-400 shadow-2xs'
            }`}
          >
            {tier.highlighted && (
              <div className="absolute -top-3.5 left-8 bg-[#0284c7] text-white text-[10px] font-mono uppercase tracking-wider px-3 py-0.5 rounded-full font-bold">
                Most Selected Package
              </div>
            )}

            <div className="space-y-6">
              <div className="space-y-1.5">
                <span
                  className={`text-xs font-mono block ${
                    tier.highlighted ? 'text-[#38bdf8]' : 'text-neutral-400'
                  }`}
                >
                  Tier 0{idx + 1}
                </span>
                <h3 className="text-2xl font-bold tracking-tight">
                  {tier.title}
                </h3>
                <p
                  className={`text-xs font-medium ${
                    tier.highlighted ? 'text-neutral-300' : 'text-neutral-500'
                  }`}
                >
                  {tier.tagline}
                </p>
              </div>

              <div
                className={`py-3 px-4 rounded-lg border ${
                  tier.highlighted
                    ? 'bg-neutral-900 border-neutral-800'
                    : 'bg-neutral-50 border-neutral-200/80'
                }`}
              >
                <span
                  className={`text-[10px] font-mono uppercase tracking-wider block ${
                    tier.highlighted ? 'text-neutral-400' : 'text-neutral-500'
                  }`}
                >
                  Indicative Budget
                </span>
                <span
                  className={`text-lg font-bold ${
                    tier.highlighted ? 'text-white' : 'text-neutral-950'
                  }`}
                >
                  {tier.indicativeRange}
                </span>
              </div>

              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  tier.highlighted ? 'text-neutral-300' : 'text-neutral-600'
                }`}
              >
                {tier.description}
              </p>

              <div
                className={`pt-5 border-t space-y-2.5 ${
                  tier.highlighted ? 'border-neutral-800' : 'border-neutral-100'
                }`}
              >
                <span
                  className={`text-[10px] font-mono uppercase tracking-wider block ${
                    tier.highlighted ? 'text-neutral-400' : 'text-neutral-400'
                  }`}
                >
                  Scope &amp; Inclusions
                </span>
                <ul className="space-y-2">
                  {tier.deliverables.map((item, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2 text-xs leading-relaxed">
                      <Check
                        className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                          tier.highlighted ? 'text-[#38bdf8]' : 'text-[#0284c7]'
                        }`}
                      />
                      <span
                        className={
                          tier.highlighted ? 'text-neutral-200' : 'text-neutral-700'
                        }
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-8 mt-6 border-t border-neutral-100/20 space-y-3">
              <button
                onClick={() => onPlanCampaign(tier.associatedType)}
                className={`w-full py-3 text-xs font-semibold rounded-full transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                  tier.highlighted
                    ? 'bg-white text-neutral-950 hover:bg-neutral-100'
                    : 'bg-neutral-950 text-white hover:bg-black'
                }`}
              >
                <span>Request Proposal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <div
                className={`text-[11px] text-center font-mono ${
                  tier.highlighted ? 'text-neutral-400' : 'text-neutral-400'
                }`}
              >
                {tier.turnaround}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Note */}
      <div className="mt-14 p-6 rounded-xl bg-neutral-50 border border-neutral-200 text-center max-w-2xl mx-auto space-y-1">
        <p className="text-xs font-semibold text-neutral-900">
          Every campaign is custom planned.
        </p>
        <p className="text-xs text-neutral-600 font-normal">
          Contact us with your target city and objectives for an itemized proposal and real-time inventory availability.
        </p>
      </div>
    </section>
  );
};
