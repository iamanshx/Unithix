import React from 'react';
import { SectionId, CampaignType } from '../../types';
import { SERVICES_DATA } from '../../data/servicesData';

interface FinalSectionProps {
  onPlanCampaign?: (type?: CampaignType) => void;
  onScrollToTop: () => void;
  onNavigate: (id: SectionId) => void;
  onSelectService?: (slug: string) => void;
}

export const FinalSection: React.FC<FinalSectionProps> = ({
  onScrollToTop,
  onNavigate,
  onSelectService,
}) => {
  const navLinks: { label: string; id: SectionId }[] = [
    { label: 'Services', id: 'services' },
    { label: 'Solutions', id: 'solutions' },
    { label: 'How It Works', id: 'how-it-works' },
    { label: 'About', id: 'why-unithix' },
    { label: 'Contact', id: 'inquiry' },
  ];

  return (
    <footer
      id="final"
      className="bg-[#111111] text-[#FFFFFF] border-t border-[#111111]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          {/* Brand & Supporting Statement */}
          <div className="space-y-3">
            <button
              onClick={onScrollToTop}
              className="font-display font-bold text-xl tracking-tight text-[#FFFFFF] cursor-pointer text-left"
            >
              UNITHIX<span className="text-[#168BFF]">.</span>
            </button>
            <p className="text-sm text-[#FFFFFF]/65 font-normal">
              From digital reach to real-world impact.
            </p>
          </div>

          {/* Minimal Navigation & Contact */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-8 sm:gap-12">
            <nav
              className="flex flex-wrap items-center gap-6"
              aria-label="Footer Navigation"
            >
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className="text-xs text-[#FFFFFF]/70 hover:text-[#168BFF] transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-6 text-xs font-mono">
              <a
                href="mailto:iamanshx9@gmail.com"
                className="text-[#FFFFFF]/80 hover:text-[#168BFF] transition-colors"
              >
                iamanshx9@gmail.com
              </a>
              <a
                href="mailto:hello@unithix.com"
                className="text-[#FFFFFF]/80 hover:text-[#168BFF] transition-colors"
              >
                hello@unithix.com
              </a>
            </div>
          </div>
        </div>

        {/* Dedicated Service Pages Links */}
        {onSelectService && (
          <div className="pt-8 border-t border-[#FFFFFF]/10 space-y-4">
            <div className="text-[11px] font-mono text-[#FFFFFF]/45 uppercase tracking-wider">
              Dedicated Service Capabilities
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-2.5">
              {SERVICES_DATA.map((service) => (
                <button
                  key={service.slug}
                  onClick={() => onSelectService(service.slug)}
                  className="text-left text-xs text-[#FFFFFF]/70 hover:text-[#168BFF] transition-colors cursor-pointer truncate"
                >
                  <span className="font-mono text-[10px] text-[#168BFF] mr-2">
                    {service.number}
                  </span>
                  {service.title}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="pt-8 border-t border-[#FFFFFF]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFFFFF]/45">
          <div>© {new Date().getFullYear()} UNITHIX. All rights reserved.</div>
          <button
            onClick={onScrollToTop}
            className="hover:text-[#FFFFFF] transition-colors cursor-pointer"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

