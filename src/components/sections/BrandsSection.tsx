import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BrandCategory } from '../../types';

interface BrandsSectionProps {
  onPlanCampaign: () => void;
  onScrollNext: () => void;
}

export const BrandsSection: React.FC<BrandsSectionProps> = ({
  onPlanCampaign,
  onScrollNext,
}) => {
  const [activeCatId, setActiveCatId] = useState('tech');

  const categories: BrandCategory[] = [
    {
      id: 'tech',
      name: 'TECH & SAAS',
      exampleGoal: 'Student acquisition, product trials, app installs and campus adoption.',
      recommendedActivations: ['Campus Ambassadors', 'Hackathon Sponsoring', 'UGC Demos', 'QR Install Portals'],
      tactics: [
        'Host student developer workshops in computer science department labs',
        'Student ambassadors demo workflow shortcuts in library study lounges',
        'Incentivize sign-ups with student-tier credits and referral bounties',
      ],
      deliverables: 'Verified student actions such as sign-ups, app installs, QR scans, registrations or qualified leads.',
    },
    {
      id: 'fnb',
      name: 'FOOD & BEVERAGE',
      exampleGoal: 'Mass trial, study-break hydration, and cafeteria snack displacement.',
      recommendedActivations: ['High-Volume Sampling', 'Exam Night Stations', 'Quad Pop-Up Bars', 'Hostel Drops'],
      tactics: [
        'Distribute cold chilled samples during mid-day campus rush between classes',
        'Midnight study cram pack deliveries directly to dorm recreation halls',
        'Exclusive campus discounts linked via QR on product packaging',
      ],
      deliverables: 'Thousands of direct product trials in hand + instant taste reaction UGC',
    },
    {
      id: 'fashion',
      name: 'FASHION & APPAREL',
      exampleGoal: 'Campus streetwear positioning, dorm pop-up tryouts, and style ambassador waves.',
      recommendedActivations: ['Student Creators', 'Quad Runway Pop-Ups', 'Ambassador Wardrobes', 'Style UGC'],
      tactics: [
        'Outfit influential campus tastemakers with seasonal apparel lookbooks',
        'Host interactive styling booths on the central lawn during college festivals',
        'Encourage dorm hallway fit checks tagged with campaign hashtags',
      ],
      deliverables: 'High-aesthetic collegiate UGC + direct e-commerce discount code redemptions',
    },
    {
      id: 'fintech',
      name: 'FINTECH & BANKING',
      exampleGoal: 'First-time bank accounts, student credit cards, and peer bill-splitting app onboarding.',
      recommendedActivations: ['Ambassador Evangelism', 'Peer Referral Battles', 'Orientation Week Presence', 'QR Portals'],
      tactics: [
        'Inter-hostel referral tournaments with live campus leaderboards',
        'Ambassadors walk peers through the KYC signup in under 3 minutes',
        'Provide instant student sign-up cash bonuses credited upon account activation',
      ],
      deliverables: 'Fully verified KYC accounts & active transacting collegiate cardholders',
    },
    {
      id: 'edtech',
      name: 'EDTECH & LEARNING',
      exampleGoal: 'Course enrollments, study app installs, and peer tutor mentorship adoption.',
      recommendedActivations: ['Academic Society Partnerships', 'Campus Bulletin Standees', 'Exam Survival Kits'],
      tactics: [
        'Partner with university academic societies (pre-law, pre-med, engineering)',
        'Sponsor finals week quiet study rooms with branded preparation guides',
        'Distribute trial access passes through course representative networks',
      ],
      deliverables: 'High-LTV student learners engaged in active study cycles',
    },
    {
      id: 'auto',
      name: 'MOBILITY & AUTO',
      exampleGoal: 'Micro-mobility passes, EV campus scooter trials, and graduate auto leasing awareness.',
      recommendedActivations: ['On-Campus Test Rides', 'Commuter Quad Stations', 'Campus Rep Ambassadors'],
      tactics: [
        'Designated test-ride circuits on approved university perimeter routes',
        'Special semester student passes with ambassador referral perks',
        'Digital QR onboarding right at campus bike/scooter parking racks',
      ],
      deliverables: 'Completed vehicle test rides & recurring campus transit subscriptions',
    },
    {
      id: 'consumer',
      name: 'CONSUMER & LIFESTYLE',
      exampleGoal: 'Personal care drops, dorm essentials trials, and eco-friendly product swaps.',
      recommendedActivations: ['Dorm Welcome Kits', 'Hostel Sampling Drops', 'Interactive Swap Booths'],
      tactics: [
        'Place verified sample kits inside move-in day dorm welcome bags',
        'Interactive swap booths where students trade old products for new brands',
        'Student ambassadors lead peer discussions on sustainable campus choices',
      ],
      deliverables: 'Direct physical product adoption embedded in daily student dorm routines',
    },
  ];

  const current = categories.find((c) => c.id === activeCatId) || categories[0];

  return (
    <section
      id="brands"
      className="relative min-h-screen w-full flex flex-col justify-between py-24 px-8 sm:px-12 max-w-[1400px] mx-auto bg-white"
    >
      {/* Chapter Marker */}
      <div className="flex items-center justify-between border-b border-neutral-200/80 pb-4 text-[11px] font-mono tracking-[0.14em] text-neutral-400 uppercase">
        <div className="flex items-center gap-3">
          <span className="text-black font-semibold">10 / 13</span>
          <span className="text-neutral-300">·</span>
          <span className="text-neutral-500 font-medium">CATEGORY BLUEPRINTS</span>
        </div>
        <span className="text-neutral-400">CHAPTER 10</span>
      </div>

      <div className="my-auto py-14 space-y-12">
        {/* Headline */}
        <div className="max-w-4xl space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-medium">
            09 / FOR BRANDS
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-black tracking-[-0.05em] leading-[1.04]">
            BUILT FOR BRANDS THAT WANT TO SHOW UP <br />
            <span className="text-neutral-400 font-normal">WHERE STUDENTS ACTUALLY ARE.</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-600 max-w-2xl font-normal leading-relaxed">
            Every vertical demands a tailored on-ground approach. Explore customized execution blueprints engineered for your specific product goals.
          </p>
        </div>

        {/* Minimal Category Tabs */}
        <div className="border-t border-b border-neutral-200/80 py-4 flex flex-wrap gap-x-8 gap-y-3">
          {categories.map((cat) => {
            const isSelected = cat.id === activeCatId;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCatId(cat.id)}
                className={`text-[11px] font-mono uppercase tracking-[0.14em] py-1 transition-colors cursor-pointer border-b-2 ${
                  isSelected
                    ? 'text-black border-black font-semibold'
                    : 'text-neutral-400 border-transparent hover:text-black'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Blueprint Details View */}
        <div className="border-b border-neutral-200/80 pb-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7 space-y-6">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-400 block mb-1">
                CAMPAIGN TARGET OBJECTIVE:
              </span>
              <p className="text-lg font-bold text-black tracking-[-0.02em]">
                {current.exampleGoal}
              </p>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-400 block mb-3">
                CAMPAIGN ACTIVITIES:
              </span>
              <div className="space-y-2">
                {current.tactics.map((t: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-3 text-xs text-neutral-700">
                    <span className="w-1 h-1 rounded-full bg-black mt-1.5 shrink-0" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-5 md:border-l md:border-neutral-200/80 md:pl-8 space-y-6">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-400 block mb-2">
                RECOMMENDED ACTIVATION MIX:
              </span>
              <div className="flex flex-wrap gap-2">
                {current.recommendedActivations.map((act: string) => (
                  <span
                    key={act}
                    className="px-2.5 py-1 bg-neutral-50 border border-neutral-200 rounded-[2px] text-xs font-mono text-neutral-700"
                  >
                    {act}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-400 block mb-1">
                TARGET OUTPUT:
              </span>
              <p className="text-xs text-neutral-600 leading-relaxed font-normal">
                {current.deliverables}
              </p>
            </div>

            <button
              onClick={onPlanCampaign}
              className="mt-4 px-6 py-3.5 bg-black hover:bg-neutral-800 text-white text-[11px] uppercase tracking-[0.12em] font-semibold rounded-[4px] flex items-center gap-2 cursor-pointer transition-colors"
            >
              <span>Plan A {current.name} Campaign</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="flex items-center justify-between pt-4 border-t border-neutral-200/80 text-[11px] font-mono text-neutral-400">
        <span className="uppercase tracking-[0.14em]">10 · For Brands</span>
        <button
          onClick={onScrollNext}
          className="hover:text-black transition-colors cursor-pointer flex items-center gap-1.5 uppercase tracking-[0.14em]"
        >
          <span>Go to Campaign Pricing</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </section>
  );
};
