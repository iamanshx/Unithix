import React from 'react';
import {
  Eye,
  HeartHandshake,
  MousePointerClick,
  UserPlus,
  PackageCheck,
  LineChart,
  ArrowRight,
} from 'lucide-react';

interface MeasurementSectionProps {
  onScrollNext?: () => void;
  onPlanCampaign?: () => void;
}

export const MeasurementSection: React.FC<MeasurementSectionProps> = ({
  onPlanCampaign,
}) => {
  const reportingMetrics = [
    {
      number: '01',
      title: 'Content views and reach',
      channelContext: 'Social & Meme · Creators · Paid Social',
      description:
        'Available view counts, post impressions, and account reach reported across published social posts, Reels, and creator content.',
      icon: Eye,
    },
    {
      number: '02',
      title: 'Engagement',
      channelContext: 'Creator Reels · Meme Posts · Community Content',
      description:
        'Audience interactions including likes, comments, shares, saves, and direct content participation where platform data is available.',
      icon: HeartHandshake,
    },
    {
      number: '03',
      title: 'Link clicks',
      channelContext: 'Paid Media · Story Links · Tracked URLs',
      description:
        'Outbound traffic and click-through activity tracked via UTM parameters, campaign landing links, or QR code scans.',
      icon: MousePointerClick,
    },
    {
      number: '04',
      title: 'Leads',
      channelContext: 'Lead Generation · Registration Forms · Campus Drives',
      description:
        'Opt-in inquiries, sign-ups, or form submissions captured through dedicated campaign landing pages or on-ground registration flows.',
      icon: UserPlus,
    },
    {
      number: '05',
      title: 'Sampling or activation counts',
      channelContext: 'Campus · Experiential Events · Retail Demos',
      description:
        'Documented product sample distribution counts, booth interactions, demonstration sessions, and on-ground execution photography.',
      icon: PackageCheck,
    },
    {
      number: '06',
      title: 'Conversion data, where tracking is available',
      channelContext: 'Performance Funnels · Promo Codes · Landing Pages',
      description:
        'Downstream conversion events, promo code redemptions, or tracked actions when client-side pixels, UTMs, or attribution flows are configured.',
      icon: LineChart,
    },
  ];

  return (
    <section
      id="measurement"
      className="py-24 lg:py-32 px-6 lg:px-12 max-w-7xl mx-auto border-t border-neutral-200/80 bg-white"
    >
      {/* 12-Column Editorial Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-end">
        <div className="lg:col-span-7 space-y-3">
          <div className="text-xs font-mono tabular-nums text-[#0284c7]">
            04 · Campaign Measurement
          </div>
          <h2
            className="text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950 leading-[1.1]"
            style={{ textWrap: 'balance' }}
          >
            Practical, Scope-Aligned Reporting<span className="text-[#0284c7]">.</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 font-normal max-w-2xl leading-relaxed">
            Depending on the channels selected and tracking setup, post-campaign reporting can include relevant delivery records and performance metrics.
          </p>
        </div>

        <div className="lg:col-span-5 lg:text-right">
          <p className="text-xs text-neutral-500 max-w-sm lg:ml-auto leading-relaxed">
            Reporting metrics are defined during campaign planning based on whether your scope is digital, creator-led, or on-ground.
          </p>
        </div>
      </div>

      {/* 6 Reporting Metrics Grid (3x2 on Desktop, 2x3 on Tablet, 1x6 on Mobile) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportingMetrics.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.number}
              className="bg-white rounded-xl border border-neutral-200 hover:border-neutral-900 p-6 sm:p-7 flex flex-col justify-between space-y-5 transition-colors"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-900">
                    <Icon className="w-4 h-4 text-[#0284c7]" />
                  </div>
                  <span className="text-xs font-mono tabular-nums text-neutral-400">
                    {item.number}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] font-medium text-[#0284c7]">
                    {item.channelContext}
                  </div>
                  <h3 className="text-lg font-bold text-neutral-950 tracking-tight">
                    {item.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Transparent Measurement Standard Note (No Guaranteed Virality/Sales) */}
      <div className="mt-10 p-6 sm:p-8 rounded-xl bg-neutral-50 border border-neutral-200 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-3xl">
          <div className="text-xs font-semibold text-[#0284c7]">
            Transparent Measurement Standards
          </div>
          <h3 className="text-base font-bold text-neutral-950">
            Realistic Reporting Without Exaggerated Promises
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
            UNITHIX focuses on structured campaign execution, verified deliverables, and honest reporting. While we plan campaigns to maximize relevance and visibility, we do not promise guaranteed reach, virality, sales, or fixed conversion outcomes, as performance depends on product-market fit, creative resonance, channel mechanics, and audience response.
          </p>
        </div>

        {onPlanCampaign && (
          <button
            onClick={onPlanCampaign}
            className="text-xs font-semibold text-neutral-950 hover:text-[#0284c7] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Discuss Reporting Scope</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0284c7]" />
          </button>
        )}
      </div>
    </section>
  );
};
