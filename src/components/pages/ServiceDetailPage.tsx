import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { ServiceDetailData, SERVICES_DATA } from '../../data/servicesData';
import { EnquiryIntent } from '../modals/ServiceEnquiryModal';

interface ServiceDetailPageProps {
  service: ServiceDetailData;
  onOpenEnquiry: (serviceTitle: string, intent: EnquiryIntent) => void;
  onReturnHome: () => void;
  onReturnToServices: () => void;
  onSelectServiceSlug: (slug: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  onOpenEnquiry,
  onReturnHome,
  onReturnToServices,
  onSelectServiceSlug,
}) => {
  const otherServices = SERVICES_DATA.filter((s) => s.slug !== service.slug);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111] pt-16">
      {/* Top Breadcrumb & Navigation Bar */}
      <div className="border-b border-[#111111]/10 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono"
          >
            <button
              onClick={onReturnHome}
              className="text-[#111111]/55 hover:text-[#111111] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#111111]/35" />
            <button
              onClick={onReturnToServices}
              className="text-[#111111]/55 hover:text-[#111111] transition-colors cursor-pointer"
            >
              Services
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#111111]/35" />
            <span className="text-[#111111] font-medium" aria-current="page">
              {service.title}
            </span>
          </nav>

          {/* Quick Return Actions */}
          <div className="flex items-center gap-6 text-xs font-medium">
            <button
              onClick={onReturnToServices}
              className="inline-flex items-center gap-1.5 text-[#111111]/70 hover:text-[#168BFF] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Services</span>
            </button>
            <span className="text-[#111111]/20">|</span>
            <button
              onClick={onReturnHome}
              className="text-[#111111]/70 hover:text-[#168BFF] transition-colors cursor-pointer"
            >
              Return to Homepage
            </button>
          </div>
        </div>
      </div>

      {/* 01. Service Hero & Overview */}
      <section className="py-16 lg:py-24 px-6 lg:px-12 max-w-7xl mx-auto border-b border-[#111111]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Headline, Description, and Primary/Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono tabular-nums text-[#168BFF]">
                {service.number} — {service.title.toUpperCase()}
              </span>
              <span className="text-[#111111]/20">·</span>
              <span className="text-[11px] font-mono text-[#111111]/55">
                {service.visualTag}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-[#111111] leading-[1.06]">
              {service.headline}
            </h1>

            <p className="text-lg sm:text-xl font-medium text-[#111111] tracking-tight leading-snug">
              {service.subheadline}
            </p>

            <div className="space-y-4 pt-1">
              {service.overview.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-[#111111]/70 leading-relaxed font-normal"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Prominent "Discuss a Campaign" & Secondary "Request a Proposal" CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => onOpenEnquiry(service.title, 'discuss')}
                className="px-7 py-4 bg-[#111111] hover:bg-[#168BFF] text-[#FFFFFF] font-medium text-sm transition-colors inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <span>Discuss a Campaign</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onOpenEnquiry(service.title, 'proposal')}
                className="px-7 py-4 bg-[#FFFFFF] hover:bg-[#F5F5F5] text-[#111111] border border-[#111111] font-medium text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                Request a Proposal
              </button>
            </div>
          </motion.div>

          {/* Right Column: Editorial Service Visual */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="border border-[#111111]/15 bg-[#F5F5F5] p-4 sm:p-6 space-y-4">
              <div className="relative aspect-[16/11] w-full bg-[#FFFFFF] border border-[#111111]/12 overflow-hidden">
                <img
                  src={service.imageUrl}
                  alt={service.imageAlt}
                  className={`w-full h-full object-cover ${
                    service.imagePosition || 'object-center'
                  } ${
                    service.isIntegratedCard
                      ? ''
                      : 'grayscale contrast-125 brightness-95'
                  }`}
                />
                {!service.isIntegratedCard && (
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/45 via-transparent to-transparent pointer-events-none" />
                )}
                <div className="absolute top-0 left-0 w-10 h-[3px] bg-[#168BFF]" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <span className="text-[10px] font-mono tracking-wider text-[#FFFFFF] bg-[#111111]/90 px-2.5 py-1">
                    {service.accentLabel}
                  </span>
                  <span className="w-2.5 h-2.5 bg-[#168BFF]" />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-mono text-[#111111]/60">
                <span>UNITHIX CAPABILITY {service.number}</span>
                <span className="text-[#111111]">{service.title}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 02. Specific Deliverables & Possible Campaign Formats */}
      <section className="py-20 lg:py-28 px-6 lg:px-12 max-w-7xl mx-auto border-b border-[#111111]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          {/* Specific Deliverables (6 Columns) */}
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-3">
              <div className="text-xs font-mono tabular-nums text-[#168BFF]">
                01 — Deliverables
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                Specific Deliverables
              </h2>
              <p className="text-sm text-[#111111]/65 leading-relaxed">
                Tangible campaign components managed and delivered by UNITHIX under this service vertical.
              </p>
            </div>

            <div className="divide-y divide-[#111111]/12 border-t border-b border-[#111111]/12">
              {service.deliverables.map((item, idx) => (
                <div key={idx} className="py-6 space-y-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-mono tabular-nums text-[#168BFF]">
                      0{idx + 1}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#111111] tracking-tight">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#111111]/65 leading-relaxed pl-7">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Possible Campaign Formats (6 Columns) */}
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-3">
              <div className="text-xs font-mono tabular-nums text-[#168BFF]">
                02 — Formats
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                Possible Campaign Formats
              </h2>
              <p className="text-sm text-[#111111]/65 leading-relaxed">
                Structured deployment models that can be tailored to your target cities, timeline, and budget.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {service.campaignFormats.map((format, idx) => (
                <div
                  key={idx}
                  className="p-6 bg-[#F5F5F5] border-t-2 border-[#111111] flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="text-[11px] font-mono text-[#111111]/45">
                      FORMAT 0{idx + 1}
                    </div>
                    <h3 className="text-base font-bold text-[#111111] tracking-tight leading-snug">
                      {format.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#111111]/65 leading-relaxed">
                      {format.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03. How This Service Helps Brands Achieve Marketing Objectives */}
      <section className="py-20 lg:py-28 px-6 lg:px-12 max-w-7xl mx-auto border-b border-[#111111]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-end">
          <div className="lg:col-span-7 space-y-3">
            <div className="text-xs font-mono tabular-nums text-[#168BFF]">
              03 — Strategic Impact
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#111111] leading-[1.1]">
              How {service.title} Supports Your Brand Objectives<span className="text-[#168BFF]">.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#111111]/65 leading-relaxed">
              Every campaign is structured around clear business and marketing goals rather than isolated activity.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {service.objectivesAlignment.map((item, idx) => (
            <div
              key={idx}
              className="pt-5 border-t border-[#111111]/20 hover:border-[#168BFF] transition-colors space-y-3"
            >
              <div className="text-xs font-mono tabular-nums text-[#168BFF]">
                0{idx + 1} — OBJECTIVE
              </div>
              <h3 className="text-lg font-bold text-[#111111] tracking-tight">
                {item.objective}
              </h3>
              <p className="text-sm text-[#111111]/65 leading-relaxed">
                {item.howItHelps}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 04. Simple Campaign Execution Process */}
      <section className="py-20 lg:py-28 px-6 lg:px-12 max-w-7xl mx-auto border-b border-[#111111]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-end">
          <div className="lg:col-span-7 space-y-3">
            <div className="text-xs font-mono tabular-nums text-[#168BFF]">
              04 — Execution Workflow
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#111111] leading-[1.1]">
              Simple Campaign Execution Process<span className="text-[#168BFF]">.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#111111]/65 leading-relaxed">
              A clear four-stage workflow from initial briefing to verified execution and reporting.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {service.executionProcess.map((stepItem) => (
            <div
              key={stepItem.step}
              className="p-6 border border-[#111111]/15 bg-[#FFFFFF] flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono tabular-nums text-[#168BFF] font-semibold">
                    STEP {stepItem.step}
                  </span>
                  <span className="w-1.5 h-1.5 bg-[#111111]" />
                </div>
                <h3 className="text-lg font-bold text-[#111111] tracking-tight">
                  {stepItem.title}
                </h3>
                <p className="text-sm text-[#111111]/65 leading-relaxed">
                  {stepItem.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 05. Service Conversion Callout */}
      <section className="py-20 lg:py-24 px-6 lg:px-12 max-w-7xl mx-auto border-b border-[#111111]/10">
        <div className="bg-[#F5F5F5] border border-[#111111]/15 p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="text-xs font-mono text-[#168BFF]">
              READY TO PLAN · {service.title.toUpperCase()}
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#111111]">
              Plan a {service.title} campaign with UNITHIX<span className="text-[#168BFF]">.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#111111]/65 leading-relaxed max-w-xl">
              Share your target locations, timeline, and objectives. Our team will help structure the right deliverables and rollout plan for your brand.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-4">
            <button
              onClick={() => onOpenEnquiry(service.title, 'discuss')}
              className="w-full sm:w-auto px-7 py-4 bg-[#111111] hover:bg-[#168BFF] text-[#FFFFFF] font-medium text-sm transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <span>Discuss a Campaign</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onOpenEnquiry(service.title, 'proposal')}
              className="w-full sm:w-auto px-7 py-4 bg-[#FFFFFF] hover:bg-[#111111] hover:text-[#FFFFFF] text-[#111111] border border-[#111111] font-medium text-sm transition-colors inline-flex items-center justify-center cursor-pointer"
            >
              Request a Proposal
            </button>
          </div>
        </div>
      </section>

      {/* 06. Explore Other UNITHIX Services */}
      <section className="py-20 lg:py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <div className="text-xs font-mono text-[#168BFF]">
              MORE CAPABILITIES
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
              Explore Other Services
            </h2>
          </div>
          <button
            onClick={onReturnToServices}
            className="text-xs font-medium text-[#111111] hover:text-[#168BFF] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Services Overview</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {otherServices.map((item) => (
            <button
              key={item.slug}
              onClick={() => onSelectServiceSlug(item.slug)}
              className="text-left p-5 border border-[#111111]/15 hover:border-[#111111] bg-[#FFFFFF] hover:bg-[#F5F5F5]/60 transition-colors flex flex-col justify-between space-y-4 group cursor-pointer"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#111111]/45 group-hover:text-[#168BFF]">
                  <span>{item.number}</span>
                  <span>{item.accentLabel}</span>
                </div>
                <h3 className="text-base font-bold text-[#111111] tracking-tight group-hover:text-[#168BFF] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#111111]/60 line-clamp-2 leading-relaxed">
                  {item.shortDescription}
                </p>
              </div>
              <div className="text-xs font-medium text-[#111111] group-hover:text-[#168BFF] inline-flex items-center gap-1">
                <span>View service</span>
                <span>→</span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
