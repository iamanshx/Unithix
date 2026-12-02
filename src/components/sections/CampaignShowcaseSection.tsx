import React from 'react';
import { CampaignType, CampaignObjectiveOption } from '../../types';

interface CampaignShowcaseSectionProps {
  onSelectConcept: (
    campaignType: CampaignType,
    objective?: CampaignObjectiveOption
  ) => void;
}

interface ShowcaseConcept {
  code: string;
  title: string;
  campaignType: CampaignType;
  objective: CampaignObjectiveOption;
  channels: string[];
  description: string;
  blueprintTag: string;
  scopeBadge: string;
  imageUrl: string;
  imageAlt: string;
  touchpointsFooter: string;
}

export const CampaignShowcaseSection: React.FC<CampaignShowcaseSectionProps> = ({
  onSelectConcept,
}) => {
  const concepts: ShowcaseConcept[] = [
    {
      code: 'CONCEPT A',
      title: 'Campus Product Launch',
      campaignType: 'Campus & Youth Marketing',
      objective: 'Drive Trials & Engagement',
      channels: ['Campus Activations', 'Student Sampling', 'Ambassador Seeding'],
      description:
        'Connects physical product sampling and interactive booths across college campuses with student ambassador participation and campus festival touchpoints.',
      blueprintTag: 'ON-CAMPUS ACTIVATION',
      scopeBadge: 'TRIAL + ENGAGEMENT',
      imageUrl:
        'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=80',
      imageAlt:
        'College students participating in an outdoor campus brand activation and product launch experience',
      touchpointsFooter: 'COLLEGES · SOCIETIES · FESTS',
    },
    {
      code: 'CONCEPT B',
      title: 'Social & Meme Distribution',
      campaignType: 'Social & Meme Marketing',
      objective: 'Reach New Audiences',
      channels: ['Instagram Meme Pages', 'Creator Reels', 'Regional Feeds'],
      description:
        'Pairs culturally relevant meme page placements with short-form creator Reels and regional community pages for coordinated social conversation.',
      blueprintTag: 'DIGITAL DISTRIBUTION',
      scopeBadge: 'SOCIAL + CREATORS',
      imageUrl:
        'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1000&q=80',
      imageAlt:
        'Close-up mobile content production and short-form social media distribution setup',
      touchpointsFooter: 'MEME PAGES · REELS · COMMUNITIES',
    },
    {
      code: 'CONCEPT C',
      title: 'City-Wide Brand Activation',
      campaignType: 'Outdoor & Transit Advertising',
      objective: 'Build Brand Awareness',
      channels: ['Outdoor Hoardings', 'Transit Branding', 'Local Activations'],
      description:
        'Combines high-visibility billboards and transit media along key commuter routes with on-ground pop-up activations in commercial hubs.',
      blueprintTag: 'URBAN VISIBILITY',
      scopeBadge: 'OOH + EXPERIENTIAL',
      imageUrl:
        'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80',
      imageAlt:
        'High-visibility city commercial hub and urban brand activation environment',
      touchpointsFooter: 'BILLBOARDS · TRANSIT · POP-UPS',
    },
  ];

  return (
    <section
      id="showcase"
      className="py-28 lg:py-36 w-full bg-[#FFFFFF] border-t border-[#111111]/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#168BFF]">
              <span>02 — Illustrative Campaign Concepts</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] leading-[1.08]">
              Marketing beyond a single channel<span className="text-[#168BFF]">.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#111111]/65 font-normal leading-relaxed max-w-2xl">
              Explore how different channels can work together around a brand’s campaign objective.
            </p>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-xs text-[#111111]/50 max-w-sm lg:ml-auto leading-relaxed">
              The examples below are illustrative campaign concepts showing how channels can be combined—not completed client case studies.
            </p>
          </div>
        </div>

        {/* 3 Illustrative Campaign Concepts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {concepts.map((concept, index) => (
            <div
              key={concept.code}
              className="border border-[#111111]/15 bg-[#FFFFFF] hover:border-[#111111] transition-colors flex flex-col justify-between group"
            >
              <div>
                {/* Realistic Editorial Campaign Visual Header */}
                <div className="relative h-56 w-full bg-[#111111] border-b border-[#111111]/10 overflow-hidden">
                  <img
                    src={concept.imageUrl}
                    alt={concept.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center grayscale contrast-125 brightness-90 group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  {/* Editorial Gradient Overlay for Legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/25 to-[#111111]/45 pointer-events-none" />

                  {/* Top Electric-Blue Accent Bar */}
                  <div className="absolute top-0 left-0 w-12 h-1 bg-[#168BFF]" />

                  {/* Top Metadata Bar */}
                  <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[10px] font-mono">
                    <span className="bg-[#111111]/85 text-[#FFFFFF] px-2.5 py-1 border border-[#FFFFFF]/15">
                      {concept.blueprintTag}
                    </span>
                    <span className="bg-[#168BFF] text-[#FFFFFF] px-2 py-0.5 font-medium">
                      {concept.scopeBadge}
                    </span>
                  </div>

                  {/* Bottom Touchpoint Bar */}
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-[#FFFFFF]/85">
                    <span>{concept.touchpointsFooter}</span>
                    <span className="text-[#168BFF] font-medium">
                      0{index + 1}
                    </span>
                  </div>
                </div>

                {/* Concept Copy & Channel Tags */}
                <div className="p-6 sm:p-7 space-y-4">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[#168BFF] font-medium">
                      {concept.code}
                    </span>
                    <span className="text-[#111111]/45">
                      Illustrative Concept
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#111111] tracking-tight">
                    {concept.title}
                  </h3>

                  <p className="text-sm text-[#111111]/65 leading-relaxed font-normal">
                    {concept.description}
                  </p>

                  {/* Channel Mix */}
                  <div className="pt-2 flex flex-wrap gap-2">
                    {concept.channels.map((ch) => (
                      <span
                        key={ch}
                        className="text-[11px] font-mono text-[#111111]/75 bg-[#F5F5F5] px-2.5 py-1 border border-[#111111]/10"
                      >
                        {ch}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Action Footer */}
              <div className="px-6 sm:px-7 py-4 border-t border-[#111111]/10 flex items-center justify-between">
                <span className="text-xs text-[#111111]/50">
                  Objective: {concept.objective}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onSelectConcept(concept.campaignType, concept.objective)
                  }
                  className="text-xs font-medium text-[#111111] group-hover:text-[#168BFF] transition-colors cursor-pointer"
                >
                  Explore concept →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
