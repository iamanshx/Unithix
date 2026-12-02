import React from 'react';
import { motion } from 'motion/react';
import { CampaignType } from '../../types';
import { SERVICES_DATA, ServiceDetailData } from '../../data/servicesData';

interface ServicesSectionProps {
  onDiscussService: (campaignType: CampaignType) => void;
  onSelectService?: (slug: string) => void;
  onScrollNext?: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onDiscussService,
  onSelectService,
}) => {
  const handleCardActivation = (service: ServiceDetailData) => {
    if (onSelectService) {
      onSelectService(service.slug);
    } else {
      onDiscussService(service.campaignType);
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLElement>,
    service: ServiceDetailData
  ) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardActivation(service);
    }
  };

  const coreServices = SERVICES_DATA.filter((s) => !s.isIntegratedCard);
  const integratedService = SERVICES_DATA.find((s) => s.isIntegratedCard);

  return (
    <section
      id="services"
      className="py-28 lg:py-36 px-6 lg:px-12 max-w-7xl mx-auto bg-[#FFFFFF]"
    >
      {/* Section Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-end">
        <div className="lg:col-span-7 space-y-4">
          <div className="text-xs font-mono tabular-nums text-[#168BFF]">
            01 — Capabilities
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] leading-[1.08]">
            Marketing, connected<span className="text-[#168BFF]">.</span>
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-base sm:text-lg text-[#111111]/65 font-normal leading-relaxed">
            One partner. Multiple channels. Campaigns built around your objectives.
          </p>
        </div>
      </div>

      {/* Minimal 4-Column Desktop / 2-Column Tablet Grid with Consistent Editorial Photography */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14">
        {coreServices.map((service, idx) => (
          <motion.article
            key={service.slug}
            role="link"
            tabIndex={0}
            aria-label={`View ${service.title} service page`}
            onClick={() => handleCardActivation(service)}
            onKeyDown={(e) => handleKeyDown(e, service)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.4,
              delay: (idx % 4) * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pt-5 border-t border-[#111111]/15 hover:border-[#111111] transition-colors flex flex-col justify-between space-y-6 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF]"
          >
            <div className="space-y-4">
              {/* Top Meta Row */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono tabular-nums text-[#111111]/45 group-hover:text-[#168BFF] transition-colors">
                  {service.cardNumber} —
                </span>
                <span className="text-[10px] font-mono text-[#111111]/40 tracking-tight">
                  {service.visualTag}
                </span>
              </div>

              {/* Consistent Aspect-Ratio Monochrome Editorial Visual with Restrained Electric-Blue Accent */}
              <div className="relative aspect-[16/10] w-full bg-[#F5F5F5] border border-[#111111]/12 group-hover:border-[#168BFF] transition-colors overflow-hidden">
                <img
                  src={service.imageUrl}
                  alt={service.imageAlt}
                  loading="lazy"
                  className={`w-full h-full object-cover ${
                    service.imagePosition || 'object-center'
                  } grayscale contrast-125 brightness-95 group-hover:scale-[1.03] transition-transform duration-500`}
                />
                {/* Subtle Editorial Frame Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/45 via-transparent to-transparent pointer-events-none" />
                {/* Electric-Blue Corner Signal Bar */}
                <div className="absolute top-0 left-0 w-8 h-[3px] bg-[#168BFF]" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <span className="text-[9px] font-mono tracking-wider text-[#FFFFFF] bg-[#111111]/85 px-2 py-0.5">
                    {service.accentLabel}
                  </span>
                  <span className="w-2 h-2 bg-[#168BFF]" />
                </div>
              </div>

              <h3 className="text-xl font-bold text-[#111111] group-hover:text-[#168BFF] transition-colors tracking-tight leading-snug pt-1">
                {service.title}
              </h3>

              <p className="text-sm text-[#111111]/65 leading-relaxed font-normal">
                {service.shortDescription}
              </p>
            </div>

            <div>
              <span className="text-xs font-medium text-[#111111] group-hover:text-[#168BFF] transition-colors inline-flex items-center gap-1">
                <span>Explore service →</span>
              </span>
            </div>
          </motion.article>
        ))}

        {/* 8th Grid Slot: Integrated Campaigns */}
        {integratedService && (
          <motion.article
            role="link"
            tabIndex={0}
            aria-label={`View ${integratedService.title} service page`}
            onClick={() => handleCardActivation(integratedService)}
            onKeyDown={(e) => handleKeyDown(e, integratedService)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.4,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pt-5 border-t border-[#111111] hover:border-[#168BFF] bg-[#F5F5F5] p-6 flex flex-col justify-between space-y-6 group cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF]"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono tabular-nums text-[#168BFF]">
                  {integratedService.cardNumber}
                </span>
                <span className="text-[10px] font-mono text-[#111111]/50">
                  {integratedService.visualTag}
                </span>
              </div>

              {/* Cohesive 3D Ecosystem Visual Connecting Digital, Campus, Outdoor & Retail Touchpoints */}
              <div className="relative aspect-[16/10] w-full bg-[#FFFFFF] border border-[#111111]/12 group-hover:border-[#168BFF] transition-colors overflow-hidden">
                <img
                  src={integratedService.imageUrl}
                  alt={integratedService.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute top-0 left-0 w-8 h-[3px] bg-[#168BFF]" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <span className="text-[9px] font-mono tracking-wider text-[#FFFFFF] bg-[#111111]/85 px-2 py-0.5">
                    {integratedService.accentLabel}
                  </span>
                  <span className="w-2 h-2 bg-[#168BFF]" />
                </div>
              </div>

              <h3 className="text-xl font-bold text-[#111111] group-hover:text-[#168BFF] transition-colors tracking-tight leading-snug pt-1">
                {integratedService.title}
              </h3>
              <p className="text-sm text-[#111111]/65 leading-relaxed font-normal">
                {integratedService.shortDescription}
              </p>
            </div>

            <div>
              <span className="text-xs font-medium text-[#111111] group-hover:text-[#168BFF] transition-colors inline-flex items-center gap-1">
                <span>Explore service →</span>
              </span>
            </div>
          </motion.article>
        )}
      </div>
    </section>
  );
};

