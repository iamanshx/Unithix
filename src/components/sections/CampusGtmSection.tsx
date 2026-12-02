import React from 'react';
import { ArrowRight } from 'lucide-react';

interface CampusGtmSectionProps {
  onScrollNext: () => void;
}

interface ServicePoint {
  number: string;
  title: string;
  description: string;
}

export const CampusGtmSection: React.FC<CampusGtmSectionProps> = ({ onScrollNext }) => {
  const points: ServicePoint[] = [
    {
      number: '01',
      title: 'CAMPUS ENTRY',
      description: 'Connect brands with relevant colleges, student communities and campus networks.',
    },
    {
      number: '02',
      title: 'PRODUCT ADOPTION',
      description: 'Drive product discovery through workshops, demos, trials, campus experiences and student-led activities.',
    },
    {
      number: '03',
      title: 'STUDENT ACQUISITION',
      description: 'Run measurable QR, referral, registration and conversion campaigns designed to acquire student users.',
    },
    {
      number: '04',
      title: 'EXECUTION & REPORTING',
      description: 'Handle on-ground execution, student engagement, feedback collection and campaign reporting.',
    },
  ];

  return (
    <section
      id="campus-gtm"
      className="relative min-h-screen w-full flex flex-col justify-between py-24 px-8 sm:px-12 bg-black text-white selection:bg-white selection:text-black"
    >
      <div className="max-w-[1400px] mx-auto w-full flex-1 flex flex-col justify-between">
        {/* Chapter Marker */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-4 text-[11px] font-mono tracking-[0.14em] text-neutral-400 uppercase">
          <div className="flex items-center gap-3">
            <span className="text-white font-semibold">CAMPUS GTM</span>
            <span className="text-neutral-700">·</span>
            <span className="text-neutral-400 font-medium">FULL-FUNNEL ADOPTION</span>
          </div>
          <span className="text-neutral-500 uppercase tracking-widest font-mono">INFRASTRUCTURE</span>
        </div>

        {/* Center Editorial Showcase */}
        <div className="my-auto py-12 sm:py-16 space-y-12 sm:space-y-16">
          {/* Main Headline & Positioning */}
          <div className="max-w-4xl space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-400 font-medium">
              CAMPUS GO-TO-MARKET
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-[-0.05em] leading-[1.0] uppercase">
              FROM PRODUCT AWARENESS <br />
              <span className="text-neutral-400 font-normal">TO STUDENT ADOPTION.</span>
            </h2>

            <p className="text-base sm:text-xl text-neutral-400 max-w-3xl font-normal leading-relaxed pt-1">
              UNITHIX helps brands enter college campuses, reach relevant student communities and turn awareness into measurable product adoption.
            </p>

            {/* Supporting Line */}
            <div className="pt-2">
              <span className="inline-block text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em] text-neutral-300 border-l border-neutral-700 pl-3">
                BUILT FOR BRANDS THAT WANT MORE THAN REACH.
              </span>
            </div>
          </div>

          {/* Clean 4-Column Grid with Hairline Dividers */}
          <div className="border-t border-b border-neutral-800 divide-y sm:divide-y-0 sm:divide-x divide-neutral-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {points.map((point, idx) => (
              <div
                key={point.number}
                className={`py-8 sm:py-10 space-y-4 ${
                  idx === 0
                    ? 'sm:pr-6 lg:pr-8'
                    : idx === points.length - 1
                    ? 'sm:pl-6 lg:pl-8'
                    : 'sm:px-6 lg:px-8'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono text-neutral-500">
                  <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-mono">
                    {point.number}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-neutral-600">
                    STAGE {point.number}
                  </span>
                </div>

                <div className="text-sm sm:text-base font-bold uppercase tracking-wider text-white">
                  {point.title}
                </div>

                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-normal">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Nav */}
        <div className="flex items-center justify-between pt-6 border-t border-neutral-800 text-[11px] font-mono text-neutral-500">
          <span className="uppercase tracking-[0.14em]">UNITHIX · Campus Go-To-Market</span>
          <button
            onClick={onScrollNext}
            className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 uppercase tracking-[0.14em]"
          >
            <span>Next: How It Works</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </section>
  );
};
