import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CommercialAndLegalSection } from './components/CommercialAndLegalSection';
import { CookiePreferencesModal } from './components/CookiePreferencesModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OrderDrawer } from './components/OrderDrawer';
import { PricingSection } from './components/PricingSection';
import { ProdIntelligenceSection } from './components/ProdIntelligenceSection';
import { SolutionsSection } from './components/SolutionsSection';
import { TeamSection } from './components/TeamSection';
import { VideoModal } from './components/VideoModal';
import type { OfferPlan } from './data/prodwareData';
import type { CustomerType } from './utils/commerce';

const SECTION_IDS = ['inizio', 'servizi', 'ai-piattaforma', 'prezzi', 'contratti-team'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('inizio');
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [drawerPlanId, setDrawerPlanId] = useState<OfferPlan['id']>('prodintelligence-monthly');
  const [drawerCustomerType, setDrawerCustomerType] = useState<CustomerType>('b2b');
  const [drawerServices, setDrawerServices] = useState<string[]>([]);
  const [drawerNote, setDrawerNote] = useState<string>('');
  const [videoOpen, setVideoOpen] = useState<boolean>(false);
  const [cookieOpen, setCookieOpen] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-8% 0px -70% 0px', threshold: [0.05, 0.2, 0.5] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const openOrderForPlan = (
    planId: OfferPlan['id'],
    services: string[] = [],
    note: string = '',
    customerType: CustomerType = 'b2b'
  ) => {
    setDrawerPlanId(planId);
    setDrawerCustomerType(customerType);
    setDrawerServices(services);
    setDrawerNote(note);
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#09090B]">
      <Navbar
        activeSection={activeSection}
        onPrimaryAction={() => openOrderForPlan('prodintelligence-monthly')}
      />

      <main className="flex-1">
        <Hero
          onStartSubscription={() => openOrderForPlan('prodintelligence-monthly')}
          onOpenVideo={() => setVideoOpen(true)}
        />

        <AboutSection />

        <SolutionsSection
          onSelectServiceForQuote={(serviceId) => openOrderForPlan('custom-b2b', [serviceId])}
        />

        <ProdIntelligenceSection
          onSelectMonthly={(summary) =>
            openOrderForPlan('prodintelligence-monthly', [], `Progetto iniziale: ${summary}`)
          }
          onSelectBuyout={(summary) =>
            openOrderForPlan(
              'prodintelligence-buyout',
              [],
              `Richiesta riscatto codice una tantum per: ${summary}`
            )
          }
        />

        <PricingSection
          onSelectPlan={(planId, preselectedCustomerType = 'b2b') =>
            openOrderForPlan(planId, [], '', preselectedCustomerType)
          }
        />

        <CommercialAndLegalSection
          onRequestContractConsultation={(moduleCode) =>
            openOrderForPlan(
              moduleCode === 'D' ? 'prodintelligence-monthly' : 'custom-b2b',
              moduleCode === 'E'
                ? ['ai-solutions']
                : moduleCode === 'F'
                  ? ['web-ecommerce']
                  : moduleCode === 'G'
                    ? ['it-consulting']
                    : moduleCode === 'H'
                      ? ['support-maintenance']
                      : ['software-dev'],
              `Richiesta approfondimento e preventivo per Modulo ${moduleCode}.`
            )
          }
        />

        <TeamSection />
      </main>

      <Footer
        onOpenOrder={() => openOrderForPlan('prodintelligence-monthly')}
        onOpenVideo={() => setVideoOpen(true)}
        onOpenCookies={() => setCookieOpen(true)}
      />

      <OrderDrawer
        isOpen={drawerOpen}
        initialPlanId={drawerPlanId}
        initialCustomerType={drawerCustomerType}
        initialServiceIds={drawerServices}
        initialNote={drawerNote}
        onClose={() => setDrawerOpen(false)}
      />

      <VideoModal isOpen={videoOpen} onClose={() => setVideoOpen(false)} />

      <CookiePreferencesModal isOpen={cookieOpen} onClose={() => setCookieOpen(false)} />
    </div>
  );
}
