import React from 'react';

interface HowItWorksSectionProps {
  onScrollNext?: () => void;
  onPlanCampaign?: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = () => {
  const steps = [
    {
      number: '01',
      title: 'Share Your Brief',
      description: 'Tell us about your brand, audience, goals, and budget.',
    },
    {
      number: '02',
      title: 'Build the Strategy',
      description: 'Identify the right channels and campaign approach.',
    },
    {
      number: '03',
      title: 'Execute the Campaign',
      description: 'Coordinate the agreed activities and execution partners.',
    },
    {
      number: '04',
      title: 'Measure the Results',
      description:
        'Review the available performance data and campaign deliverables.',
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-28 lg:py-36 w-full bg-[#FFFFFF] border-b border-[#111111]/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div className="max-w-2xl space-y-4 mb-20">
          <div className="text-xs font-mono tabular-nums text-[#168BFF]">
            04 — Process
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] leading-[1.08]">
            From brief to execution<span className="text-[#168BFF]">.</span>
          </h2>
        </div>

        {/* 4 Simple Steps: Horizontal on Desktop, Vertical on Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
          {steps.map((step) => (
            <div
              key={step.number}
              className="pt-6 border-t border-[#111111]/15 space-y-4"
            >
              <div className="text-xs font-mono tabular-nums text-[#168BFF]">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-[#111111] tracking-tight">
                {step.title}
              </h3>
              <p className="text-sm text-[#111111]/65 leading-relaxed font-normal">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
