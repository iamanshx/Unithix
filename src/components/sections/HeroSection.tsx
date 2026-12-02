import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CampaignType } from '../../types';

interface HeroSectionProps {
  onPlanCampaign: (type?: CampaignType) => void;
  onExploreServices: () => void;
  onScrollNext?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onPlanCampaign,
  onExploreServices,
}) => {
  return (
    <section
      id="hero"
      className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 w-full bg-[#FFFFFF] border-b border-[#111111]/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* LEFT COLUMN: 6 Columns — Brand Positioning & Primary CTAs */}
          <div className="lg:col-span-6 space-y-8">
            {/* Small Eyebrow Text */}
            <p className="text-xs sm:text-sm font-medium text-[#111111]/60 tracking-tight">
              Integrated Marketing &amp; Campaign Execution
            </p>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-[#111111] leading-[1.04]">
              <span className="block">One Brand.</span>
              <span className="block">
                Every Marketing Possibility<span className="text-[#168BFF]">.</span>
              </span>
            </h1>

            {/* Supporting Headline & Subheadline */}
            <div className="space-y-3 max-w-xl pt-1">
              <p className="text-xl sm:text-2xl font-medium text-[#111111] tracking-tight">
                From digital reach to real-world impact.
              </p>
              <p className="text-base sm:text-lg text-[#111111]/65 font-normal leading-relaxed">
                We help brands plan and execute campaigns across digital channels, creator networks, campuses, and real-world experiences.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                onClick={() => onPlanCampaign('Integrated Campaign')}
                className="px-7 py-4 bg-[#111111] hover:bg-[#168BFF] text-white font-medium text-sm transition-colors inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <span>Plan a Campaign</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreServices}
                className="px-7 py-4 bg-transparent hover:bg-[#F5F5F5] text-[#111111] border border-[#111111]/20 font-medium text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                Explore Services
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: 6 Columns — 3D Integrated Marketing Ecosystem Visual */}
          <div className="lg:col-span-6">
            <figure className="relative w-full bg-[#FFFFFF]">
              <div className="relative overflow-hidden bg-[#FFFFFF]">
                <img
                  src="/assets/aistudio/image_2d71cdd0.png"
                  alt="3D integrated marketing ecosystem connecting an outdoor advertising billboard, creator content on a smartphone, a college campus activation booth, and a branded retail product display with electric blue lines"
                  className="w-full h-auto object-contain select-none"
                  loading="eager"
                />
              </div>

              {/* Restrained Editorial Caption Bar */}
              <figcaption className="mt-4 pt-3.5 border-t border-[#111111]/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#111111]/55">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#168BFF] inline-block" />
                  <span>CAMPUS · CREATORS · SOCIAL · OUTDOOR · RETAIL</span>
                </div>
                <span className="text-[#111111]/45">INTEGRATED ECOSYSTEM</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
