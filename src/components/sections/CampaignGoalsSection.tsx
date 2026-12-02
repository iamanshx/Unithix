import React from 'react';
import { CampaignType, CampaignObjectiveOption } from '../../types';

interface CampaignGoalsSectionProps {
  onPlanGoalCampaign: (
    campaignType: CampaignType,
    objective?: CampaignObjectiveOption
  ) => void;
  onScrollNext?: () => void;
}

interface SolutionObjective {
  number: string;
  title: CampaignObjectiveOption;
  focus: string;
  description: string;
  defaultCategory: CampaignType;
}

export const CampaignGoalsSection: React.FC<CampaignGoalsSectionProps> = ({
  onPlanGoalCampaign,
}) => {
  const objectives: SolutionObjective[] = [
    {
      number: '01',
      title: 'Build Brand Awareness',
      focus: 'Reach & Recall',
      description:
        'Establish broad familiarity across social feeds, creator networks, campuses, and high-traffic city corridors.',
      defaultCategory: 'Integrated Campaign',
    },
    {
      number: '02',
      title: 'Launch a Product',
      focus: 'Coordinated Rollout',
      description:
        'Synchronize digital distribution, creator content, and real-world launch moments around a new release.',
      defaultCategory: 'Integrated Campaign',
    },
    {
      number: '03',
      title: 'Reach New Audiences',
      focus: 'Market Expansion',
      description:
        'Connect with student communities, regional markets, or daily commuters through targeted channel selection.',
      defaultCategory: 'Social & Meme Marketing',
    },
    {
      number: '04',
      title: 'Drive Trials & Engagement',
      focus: 'First-Hand Experience',
      description:
        'Put products directly into people’s hands through campus sampling, retail demos, and experiential activations.',
      defaultCategory: 'Retail & Product Marketing',
    },
  ];

  return (
    <section
      id="solutions"
      className="py-28 lg:py-36 w-full bg-[#F5F5F5] border-y border-[#111111]/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header with Improved Visual Hierarchy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-end">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-mono tabular-nums text-[#168BFF]">
              03 — Solutions
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] leading-[1.08]">
              Built around your next move<span className="text-[#168BFF]">.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg text-[#111111]/65 font-normal leading-relaxed">
              UNITHIX helps select suitable channels based on your brand’s objective, target audience, location, and budget.
            </p>
          </div>
        </div>

        {/* 4 Minimal Campaign Objectives with Strong Editorial Hierarchy */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-14">
          {objectives.map((item) => (
            <div
              key={item.number}
              className="pt-6 border-t border-[#111111]/20 hover:border-[#111111] transition-colors flex flex-col justify-between space-y-10 group"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-mono tabular-nums font-bold text-[#168BFF]">
                    {item.number}
                  </span>
                  <span className="text-[11px] font-mono text-[#111111]/45">
                    {item.focus}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#111111] tracking-tight leading-snug">
                  {item.title}
                </h3>

                <p className="text-sm text-[#111111]/65 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#111111]/10">
                <button
                  onClick={() =>
                    onPlanGoalCampaign(item.defaultCategory, item.title)
                  }
                  className="text-xs font-medium text-[#111111] group-hover:text-[#168BFF] transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span>Plan for this objective →</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
