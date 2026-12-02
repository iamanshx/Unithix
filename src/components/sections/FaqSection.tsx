import React, { useState } from 'react';
import { ChevronDown, Mail } from 'lucide-react';
import { FaqItem } from '../../types';

interface FaqSectionProps {
  onPlanCampaign?: () => void;
  onScrollNext?: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  onPlanCampaign,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      question: 'What marketing categories does UNITHIX cover?',
      answer:
        'UNITHIX plans, coordinates, and executes campaigns across seven core service categories: Campus & Youth Marketing, Social & Meme Marketing, Influencer & Creator Marketing, Outdoor & Transit Advertising, Experiential & Event Marketing, Retail & Product Marketing, and Digital & Performance Marketing. Brands can engage us for a single category or an integrated multi-channel campaign.',
    },
    {
      question: 'Are all services executed in-house or through partners?',
      answer:
        'UNITHIX operates as an integrated campaign planning and execution partner. Depending on your campaign scope, we combine central campaign strategy and management with coordinated execution through suitable channel specialists, creators, social community admins, campus networks, media vendors, and on-ground fabrication partners.',
    },
    {
      question: 'How do you decide which channels are right for our campaign?',
      answer:
        'Channel selection depends on your campaign objective, target audience, budget range, and campaign geography. After you share your brief, we recommend the most practical combination of channels and deliverables rather than forcing a one-size-fits-all package.',
    },
    {
      question: 'How does Social & Meme Marketing work?',
      answer:
        'We coordinate Instagram meme page promotions, static post campaigns, coordinated Reel distribution, and regional audience campaigns across relevant social communities. Our focus is on structured page selection, scheduling, and delivery tracking without promising guaranteed virality.',
    },
    {
      question: 'What metrics are included in post-campaign reporting?',
      answer:
        'Depending on the agreed scope and channels used, reporting can include content views and reach, engagement, link clicks, leads, sampling or activation counts, and conversion data where tracking is available—alongside live post links and execution verification records.',
    },
    {
      question: 'How do we start planning a campaign with UNITHIX?',
      answer:
        'Complete the campaign enquiry form below with your name, work email, brand or company, required service categories, campaign objective, target city or geography, estimated budget range, and expected timeline. Our team will review your brief and follow up with next steps.',
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-24 lg:py-32 px-6 lg:px-12 max-w-7xl mx-auto border-t border-neutral-200/80"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Column (4 cols): Sticky Intro & Direct Help */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 self-start space-y-6">
          <div className="text-xs font-mono tabular-nums text-[#0284c7]">
            07 · Frequently Asked Questions
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-950 leading-[1.1]"
            style={{ textWrap: 'balance' }}
          >
            Questions &amp; Answers<span className="text-[#0284c7]">.</span>
          </h2>

          <p className="text-sm sm:text-base text-neutral-600 font-normal leading-relaxed">
            Clear answers on how UNITHIX plans, coordinates, executes, and measures multi-channel marketing campaigns.
          </p>

          <div className="p-6 bg-neutral-50 rounded-xl border border-neutral-200 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-900">
              <Mail className="w-3.5 h-3.5 text-[#0284c7]" />
              <span>Have a specific campaign question?</span>
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed font-normal">
              Share your requirements in our enquiry form and we’ll help structure the right approach for your brand.
            </p>
            <button
              onClick={onPlanCampaign}
              className="text-xs font-semibold text-neutral-950 hover:text-[#0284c7] transition-colors underline underline-offset-4 cursor-pointer"
            >
              Go to Campaign Enquiry Form →
            </button>
          </div>
        </div>

        {/* Right Column (8 cols): Clean Accordion with Thin Dividers */}
        <div className="lg:col-span-8 divide-y divide-neutral-200 border-t border-b border-neutral-200">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-6 sm:py-7">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left flex items-start justify-between gap-6 cursor-pointer focus:outline-none group"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-neutral-950 group-hover:text-black leading-snug">
                    {faq.question}
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-neutral-100 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-neutral-200 transition-colors">
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-600 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-neutral-950' : ''
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="pt-4 pr-6 sm:pr-12 text-sm sm:text-base text-neutral-600 leading-relaxed font-normal">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
