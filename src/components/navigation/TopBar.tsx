import React, { useState, useRef, useEffect } from 'react';
import { SectionId } from '../../types';
import { Menu, X, ChevronDown } from 'lucide-react';
import { SERVICES_DATA } from '../../data/servicesData';

interface TopBarProps {
  onNavigate: (sectionId: SectionId) => void;
  onOpenBooking: () => void;
  onOpenScheduleCall?: () => void;
  currentSection?: SectionId;
  activeServiceSlug?: string | null;
  onSelectService?: (slug: string) => void;
  onReturnHome?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onNavigate,
  onOpenBooking,
  currentSection,
  activeServiceSlug,
  onSelectService,
  onReturnHome,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDesktopServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks: { label: string; id: SectionId }[] = [
    { label: 'Services', id: 'services' },
    { label: 'Solutions', id: 'solutions' },
    { label: 'About', id: 'why-unithix' },
    { label: 'Contact', id: 'inquiry' },
  ];

  const handleLogoClick = () => {
    setDesktopServicesOpen(false);
    setMobileOpen(false);
    if (onReturnHome) {
      onReturnHome();
    } else {
      onNavigate('hero');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#111111]/10 h-16 transition-colors">
      <div className="max-w-7xl mx-auto h-full px-6 lg:px-12 flex items-center justify-between gap-8">
        {/* Left: UNITHIX. with subtle blue dot */}
        <button
          onClick={handleLogoClick}
          className="font-display font-bold text-lg tracking-tight text-[#111111] hover:opacity-80 transition-opacity cursor-pointer focus:outline-none whitespace-nowrap shrink-0"
          aria-label="UNITHIX Home"
        >
          UNITHIX<span className="text-[#168BFF]">.</span>
        </button>

        {/* Center: Services (with 8-Service Menu), Solutions, About, Contact */}
        <nav
          className="hidden md:flex items-center gap-10 text-sm font-medium"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => {
            const isServicesLink = link.id === 'services';
            const isActive = activeServiceSlug
              ? isServicesLink
              : currentSection === link.id ||
                (link.id === 'services' && currentSection === 'showcase') ||
                (link.id === 'solutions' && currentSection === 'how-it-works') ||
                (link.id === 'why-unithix' && currentSection === 'about');

            if (isServicesLink && onSelectService) {
              return (
                <div
                  key={link.id}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDesktopServicesOpen(true)}
                  onMouseLeave={() => setDesktopServicesOpen(false)}
                >
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setDesktopServicesOpen(false);
                        onNavigate('services');
                      }}
                      className={`transition-colors cursor-pointer py-1 relative whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'text-[#111111] font-semibold'
                          : 'text-[#111111]/60 hover:text-[#111111] font-normal'
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <span className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#168BFF]" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDesktopServicesOpen((prev) => !prev)
                      }
                      aria-label="Toggle services menu"
                      aria-expanded={desktopServicesOpen}
                      className="p-0.5 text-[#111111]/60 hover:text-[#111111] transition-colors cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          desktopServicesOpen ? 'rotate-180 text-[#168BFF]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Desktop Services Dropdown */}
                  {desktopServicesOpen && (
                    <div className="absolute left-0 top-full pt-3 w-[340px] z-50">
                      <div className="bg-[#FFFFFF] border border-[#111111]/15 shadow-lg p-3 space-y-1">
                        <div className="px-3 py-1.5 flex items-center justify-between border-b border-[#111111]/10 mb-1">
                          <span className="text-[10px] font-mono text-[#111111]/50 uppercase tracking-wider">
                            Dedicated Service Pages
                          </span>
                          <button
                            onClick={() => {
                              setDesktopServicesOpen(false);
                              onNavigate('services');
                            }}
                            className="text-[11px] font-mono text-[#168BFF] hover:underline cursor-pointer"
                          >
                            All Services →
                          </button>
                        </div>

                        {SERVICES_DATA.map((service) => {
                          const isCurrentService =
                            activeServiceSlug === service.slug;
                          return (
                            <button
                              key={service.slug}
                              onClick={() => {
                                setDesktopServicesOpen(false);
                                onSelectService(service.slug);
                              }}
                              className={`w-full text-left px-3 py-2 text-xs transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                                isCurrentService
                                  ? 'bg-[#F5F5F5] text-[#168BFF] font-semibold'
                                  : 'text-[#111111]/80 hover:bg-[#F5F5F5] hover:text-[#111111] font-medium'
                              }`}
                            >
                              <span className="truncate">{service.title}</span>
                              <span className="text-[10px] font-mono text-[#111111]/40 shrink-0">
                                {service.number}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`transition-colors cursor-pointer py-1 relative whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#111111] font-semibold'
                    : 'text-[#111111]/60 hover:text-[#111111] font-normal'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#168BFF]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Far Right: Single Black Button "Plan a Campaign" */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            onClick={onOpenBooking}
            className="bg-[#111111] hover:bg-[#168BFF] text-white text-xs font-medium px-5 py-2.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Plan a Campaign
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-[#111111] hover:opacity-70 cursor-pointer"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#111111]/10 px-6 py-6 space-y-5 max-h-[85vh] overflow-y-auto">
          <nav className="flex flex-col space-y-3" aria-label="Mobile Navigation">
            {activeServiceSlug && (
              <button
                onClick={handleLogoClick}
                className="text-left text-xs font-mono text-[#168BFF] py-1 cursor-pointer"
              >
                ← Return to Homepage
              </button>
            )}

            {navLinks.map((link) => {
              if (link.id === 'services' && onSelectService) {
                return (
                  <div key={link.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => {
                          onNavigate('services');
                          setMobileOpen(false);
                        }}
                        className="text-left text-base text-[#111111] hover:text-[#168BFF] py-1 font-medium transition-colors cursor-pointer"
                      >
                        Services
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileServicesOpen((prev) => !prev)
                        }
                        aria-label="Toggle mobile services list"
                        aria-expanded={mobileServicesOpen}
                        className="p-1.5 text-[#111111]/70 hover:text-[#111111] cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            mobileServicesOpen ? 'rotate-180 text-[#168BFF]' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {mobileServicesOpen && (
                      <div className="pl-3 border-l border-[#111111]/15 space-y-1.5 py-1">
                        {SERVICES_DATA.map((service) => (
                          <button
                            key={service.slug}
                            onClick={() => {
                              onSelectService(service.slug);
                              setMobileOpen(false);
                            }}
                            className={`w-full text-left py-1.5 text-xs flex items-center justify-between gap-2 cursor-pointer ${
                              activeServiceSlug === service.slug
                                ? 'text-[#168BFF] font-semibold'
                                : 'text-[#111111]/75 hover:text-[#111111]'
                            }`}
                          >
                            <span>{service.title}</span>
                            <span className="font-mono text-[10px] text-[#111111]/40">
                              {service.number}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={link.id}
                  onClick={() => {
                    onNavigate(link.id);
                    setMobileOpen(false);
                  }}
                  className="text-left text-base text-[#111111] hover:text-[#168BFF] py-1 font-medium transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-[#111111]/10">
            <button
              onClick={() => {
                onOpenBooking();
                setMobileOpen(false);
              }}
              className="w-full py-3 text-xs bg-[#111111] hover:bg-[#168BFF] text-white font-medium transition-colors cursor-pointer"
            >
              Plan a Campaign
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

