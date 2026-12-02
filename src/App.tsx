/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { SectionId, CampaignType, CampaignObjectiveOption } from './types';
import { TopBar } from './components/navigation/TopBar';
import { HeroSection } from './components/sections/HeroSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { CampaignShowcaseSection } from './components/sections/CampaignShowcaseSection';
import { CampaignGoalsSection } from './components/sections/CampaignGoalsSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { WhyUnithixSection } from './components/sections/WhyUnithixSection';
import { BookingSection } from './components/sections/BookingSection';
import { FinalSection } from './components/sections/FinalSection';
import { BookCallModal } from './components/modals/BookCallModal';
import {
  ServiceEnquiryModal,
  EnquiryIntent,
} from './components/modals/ServiceEnquiryModal';
import { ServiceDetailPage } from './components/pages/ServiceDetailPage';
import { getServiceBySlug } from './data/servicesData';

const SECTIONS_ORDER: SectionId[] = [
  'hero',
  'services',
  'showcase',
  'solutions',
  'how-it-works',
  'why-unithix',
  'inquiry',
  'final',
];

const DEFAULT_DOCUMENT_TITLE =
  'UNITHIX — One Brand. Every Marketing Possibility.';

function parseServiceSlugFromPath(pathname: string): string | null {
  const normalized = pathname.replace(/\/+$/, '');
  const match = normalized.match(/^\/services\/([a-z0-9-]+)$/i);
  if (match && match[1]) {
    const slug = match[1].toLowerCase();
    if (getServiceBySlug(slug)) {
      return slug;
    }
  }
  return null;
}

export default function App() {
  const [currentSection, setCurrentSection] = useState<SectionId>('hero');
  const [activeServiceSlug, setActiveServiceSlug] = useState<string | null>(() =>
    typeof window !== 'undefined'
      ? parseServiceSlugFromPath(window.location.pathname)
      : null
  );
  const [pendingScrollSection, setPendingScrollSection] =
    useState<SectionId | null>(null);

  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [enquiryModalState, setEnquiryModalState] = useState<{
    isOpen: boolean;
    serviceTitle: string;
    intent: EnquiryIntent;
  }>({
    isOpen: false,
    serviceTitle: 'Integrated Campaigns',
    intent: 'discuss',
  });

  const [selectedType, setSelectedType] = useState<CampaignType | string>(
    'Integrated Campaign'
  );
  const [selectedObjective, setSelectedObjective] = useState<
    CampaignObjectiveOption | string
  >('Build Brand Awareness');

  // Sync browser Back / Forward navigation (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const slug = parseServiceSlugFromPath(window.location.pathname);
      setActiveServiceSlug(slug);
      if (slug) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const hash = window.location.hash.replace('#', '') as SectionId;
        if (hash && SECTIONS_ORDER.includes(hash)) {
          setPendingScrollSection(hash);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update document title dynamically based on active service page
  useEffect(() => {
    if (activeServiceSlug) {
      const service = getServiceBySlug(activeServiceSlug);
      if (service) {
        document.title = `${service.title} — UNITHIX`;
        return;
      }
    }
    document.title = DEFAULT_DOCUMENT_TITLE;
  }, [activeServiceSlug]);

  // Execute deferred scroll after returning from a service page to the homepage
  useEffect(() => {
    if (!activeServiceSlug && pendingScrollSection) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(pendingScrollSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          setCurrentSection(pendingScrollSection);
        }
        setPendingScrollSection(null);
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [activeServiceSlug, pendingScrollSection]);

  // Track active section on scroll when viewing the homepage
  useEffect(() => {
    if (activeServiceSlug) return;

    const handleScroll = () => {
      for (let i = SECTIONS_ORDER.length - 1; i >= 0; i--) {
        const id = SECTIONS_ORDER[i];
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            setCurrentSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeServiceSlug]);

  const openServicePage = useCallback((slug: string) => {
    const service = getServiceBySlug(slug);
    if (!service) return;
    const targetPath = `/services/${service.slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ serviceSlug: service.slug }, '', targetPath);
    }
    setActiveServiceSlug(service.slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const returnToHomepage = useCallback(() => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setActiveServiceSlug(null);
    setCurrentSection('hero');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToSection = useCallback(
    (sectionId: SectionId) => {
      if (activeServiceSlug) {
        const targetUrl = sectionId === 'hero' ? '/' : `/#${sectionId}`;
        window.history.pushState({}, '', targetUrl);
        setActiveServiceSlug(null);
        if (sectionId === 'hero') {
          setCurrentSection('hero');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          setPendingScrollSection(sectionId);
        }
        return;
      }

      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        setCurrentSection(sectionId);
      }
    },
    [activeServiceSlug]
  );

  const openServiceEnquiryModal = useCallback(
    (serviceTitle: string, intent: EnquiryIntent = 'discuss') => {
      setEnquiryModalState({
        isOpen: true,
        serviceTitle,
        intent,
      });
    },
    []
  );

  const activeServiceData = activeServiceSlug
    ? getServiceBySlug(activeServiceSlug)
    : undefined;

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111] font-sans selection:bg-[#111111] selection:text-white antialiased">
      {/* Navigation */}
      <TopBar
        onNavigate={navigateToSection}
        onOpenBooking={() => {
          if (activeServiceData) {
            openServiceEnquiryModal(activeServiceData.title, 'discuss');
          } else {
            navigateToSection('inquiry');
          }
        }}
        onOpenScheduleCall={() => setIsCallModalOpen(true)}
        currentSection={currentSection}
        activeServiceSlug={activeServiceSlug}
        onSelectService={openServicePage}
        onReturnHome={returnToHomepage}
      />

      {/* Main Content: Either Dedicated Service Page or Homepage */}
      {activeServiceData ? (
        <main className="flex flex-col">
          <ServiceDetailPage
            service={activeServiceData}
            onOpenEnquiry={openServiceEnquiryModal}
            onReturnHome={returnToHomepage}
            onReturnToServices={() => navigateToSection('services')}
            onSelectServiceSlug={openServicePage}
          />

          <FinalSection
            onPlanCampaign={(type) => {
              if (type) setSelectedType(type);
              openServiceEnquiryModal(activeServiceData.title, 'discuss');
            }}
            onScrollToTop={() =>
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
            onNavigate={navigateToSection}
            onSelectService={openServicePage}
          />
        </main>
      ) : (
        <main className="flex flex-col">
          {/* 01. Hero */}
          <HeroSection
            onPlanCampaign={(type) => {
              if (type) setSelectedType(type);
              navigateToSection('inquiry');
            }}
            onExploreServices={() => navigateToSection('services')}
          />

          {/* 02. Services (8 Clickable Service Cards Opening Dedicated Pages) */}
          <ServicesSection
            onDiscussService={(campaignType) => {
              setSelectedType(campaignType);
              navigateToSection('inquiry');
            }}
            onSelectService={openServicePage}
          />

          {/* 03. Campaign Showcase (3 Illustrative Campaign Concepts) */}
          <CampaignShowcaseSection
            onSelectConcept={(campaignType, objective) => {
              setSelectedType(campaignType);
              if (objective) setSelectedObjective(objective);
              navigateToSection('inquiry');
            }}
          />

          {/* 04. Solutions (4 Minimal Objectives) */}
          <CampaignGoalsSection
            onPlanGoalCampaign={(campaignType, objective) => {
              setSelectedType(campaignType);
              if (objective) setSelectedObjective(objective);
              navigateToSection('inquiry');
            }}
          />

          {/* 05. How It Works (4 Simple Steps) */}
          <HowItWorksSection
            onPlanCampaign={() => navigateToSection('inquiry')}
          />

          {/* 06. About UNITHIX */}
          <WhyUnithixSection
            onPlanCampaign={() => navigateToSection('inquiry')}
          />

          {/* 07. Contact / Campaign Enquiry */}
          <BookingSection
            onOpenScheduleCall={() => setIsCallModalOpen(true)}
            selectedCampaignType={selectedType}
            selectedObjective={selectedObjective}
          />

          {/* 08. Minimal Footer */}
          <FinalSection
            onPlanCampaign={(type) => {
              if (type) setSelectedType(type);
              navigateToSection('inquiry');
            }}
            onScrollToTop={() => navigateToSection('hero')}
            onNavigate={navigateToSection}
            onSelectService={openServicePage}
          />
        </main>
      )}

      {/* Service Enquiry Modal (Discuss a Campaign / Request a Proposal) */}
      <ServiceEnquiryModal
        isOpen={enquiryModalState.isOpen}
        onClose={() =>
          setEnquiryModalState((prev) => ({ ...prev, isOpen: false }))
        }
        initialService={enquiryModalState.serviceTitle}
        intent={enquiryModalState.intent}
      />

      {/* Briefing Call Modal */}
      <BookCallModal
        isOpen={isCallModalOpen}
        onClose={() => setIsCallModalOpen(false)}
      />
    </div>
  );
}

