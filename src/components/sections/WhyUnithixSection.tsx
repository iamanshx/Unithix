import React from 'react';

interface WhyUnithixSectionProps {
  onPlanCampaign?: () => void;
  onScrollNext?: () => void;
}

export const WhyUnithixSection: React.FC<WhyUnithixSectionProps> = () => {
  return (
    <section
      id="why-unithix"
      className="py-28 lg:py-36 w-full bg-[#F5F5F5] border-b border-[#111111]/10"
    >
      <div id="about" className="max-w-7xl mx-auto px-6 lg:px-12 space-y-20">
        {/* Top Row: Brand Statement & Coordination Architecture Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading & Core Statement (6 Columns) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-mono tabular-nums text-[#168BFF]">
              05 — About UNITHIX
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] leading-[1.08]">
              One connected approach to marketing<span className="text-[#168BFF]">.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#111111]/70 font-normal leading-relaxed max-w-xl">
              UNITHIX brings together digital distribution, creator networks, campus outreach, outdoor media, and on-ground activations through a coordinated campaign approach.
            </p>
          </div>

          {/* Right Column: Minimal Coordination Flow Diagram (6 Columns) */}
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#111111]/12 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-[#111111]/10 pb-4">
              <span className="text-xs font-mono text-[#111111] font-medium">
                CAMPAIGN COORDINATION MODEL
              </span>
              <span className="text-[11px] font-mono text-[#168BFF]">
                UNIFIED WORKFLOW
              </span>
            </div>

            {/* 3-Tier Editorial Flow Schematic */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
              <div className="bg-[#F5F5F5] border border-[#111111]/10 p-4 flex flex-col justify-between space-y-3">
                <span className="text-[10px] font-mono text-[#111111]/50">
                  STEP 01
                </span>
                <div>
                  <div className="text-xs font-bold text-[#111111]">
                    Brand Brief
                  </div>
                  <div className="text-[11px] text-[#111111]/60 mt-0.5">
                    Objectives, audience, location &amp; budget
                  </div>
                </div>
              </div>

              <div className="bg-[#111111] text-[#FFFFFF] p-4 flex flex-col justify-between space-y-3">
                <span className="text-[10px] font-mono text-[#168BFF]">
                  STEP 02 · UNITHIX
                </span>
                <div>
                  <div className="text-xs font-bold text-[#FFFFFF]">
                    Central Planning
                  </div>
                  <div className="text-[11px] text-[#FFFFFF]/65 mt-0.5">
                    Strategy, briefing, scheduling &amp; tracking
                  </div>
                </div>
              </div>

              <div className="bg-[#F5F5F5] border border-[#111111]/10 p-4 flex flex-col justify-between space-y-3">
                <span className="text-[10px] font-mono text-[#111111]/50">
                  STEP 03
                </span>
                <div>
                  <div className="text-xs font-bold text-[#111111]">
                    Channel Rollout
                  </div>
                  <div className="text-[11px] text-[#111111]/60 mt-0.5">
                    Coordinated partner &amp; media execution
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Clear Distinction Between Directly Managed Work & External Partners */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 pt-12 border-t border-[#111111]/15">
          <div className="space-y-4">
            <div className="text-xs font-mono tabular-nums text-[#168BFF]">
              01 — Directly Managed by UNITHIX
            </div>
            <h3 className="text-2xl font-bold text-[#111111] tracking-tight">
              Strategy, Planning &amp; Campaign Coordination
            </h3>
            <p className="text-sm sm:text-base text-[#111111]/65 leading-relaxed font-normal">
              We directly manage campaign strategy, channel selection, creative briefing, rollout scheduling, and deliverable tracking through a single point of accountability.
            </p>
          </div>

          <div className="space-y-4">
            <div className="text-xs font-mono tabular-nums text-[#111111]/55">
              02 — Delivered via Execution Partners
            </div>
            <h3 className="text-2xl font-bold text-[#111111] tracking-tight">
              Specialized Channel &amp; On-Ground Execution
            </h3>
            <p className="text-sm sm:text-base text-[#111111]/65 leading-relaxed font-normal">
              Channel-specific activities—including outdoor media placements, regional social distribution, creator production, campus activations, and retail setups—are executed in coordination with vetted channel partners.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
