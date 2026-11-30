import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import {
  COMMERCIAL_MODELS,
  OFFER_PLANS,
  QUOTE_TRANSPARENCY_ITEMS,
  TARGET_AUDIENCES,
  type OfferPlan,
} from '../data/prodwareData';

interface PricingSectionProps {
  onSelectPlan: (planId: OfferPlan['id'], preselectedCustomerType?: 'b2b' | 'b2c') => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [activeModelId, setActiveModelId] = useState<string>(COMMERCIAL_MODELS[0].id);

  const activeModel =
    COMMERCIAL_MODELS.find((model) => model.id === activeModelId) ?? COMMERCIAL_MODELS[0];

  return (
    <section id="prezzi" className="scroll-mt-16 bg-[#F6F6F4] border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 md:py-24 space-y-20">
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs text-neutral-500 mb-3">Modelli Economici e Piani</p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight text-[#09090B] text-balance">
                Formule chiare prima di iniziare: SaaS, una tantum o sviluppo su misura.
              </h2>
            </div>
            <p className="text-sm text-neutral-600 max-w-sm leading-relaxed">
              Dall’abbonamento mensile senza vincoli all’acquisizione integrale del codice
              sorgente, con preventivi dettagliati secondo l’Allegato 4.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-neutral-300 divide-y md:divide-y-0 md:divide-x divide-neutral-300">
            {OFFER_PLANS.map((plan) => {
              const isPrimary = plan.id === 'prodintelligence-monthly';
              return (
                <div
                  key={plan.id}
                  className={`p-7 sm:p-8 flex flex-col justify-between ${
                    isPrimary ? 'bg-[#09090B] text-white' : 'bg-white text-[#09090B]'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-lg font-medium tracking-tight">{plan.name}</h3>
                      <span
                        className={`font-mono text-[11px] ${
                          isPrimary ? 'text-neutral-400' : 'text-neutral-500'
                        }`}
                      >
                        {plan.billingSublabel}
                      </span>
                    </div>

                    <div
                      className={`mt-6 pb-6 border-b ${
                        isPrimary ? 'border-neutral-800' : 'border-neutral-200'
                      }`}
                    >
                      <div
                        className={`font-mono text-4xl font-medium tracking-tight tabular-nums ${
                          isPrimary ? 'text-white' : 'text-[#09090B]'
                        }`}
                      >
                        {plan.priceLabel}
                      </div>
                    </div>

                    <p
                      className={`mt-6 text-sm leading-relaxed ${
                        isPrimary ? 'text-neutral-300' : 'text-neutral-600'
                      }`}
                    >
                      {plan.summary}
                    </p>

                    <ul className="mt-7 space-y-3">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className={`flex items-start gap-2.5 text-sm ${
                            isPrimary ? 'text-neutral-200' : 'text-neutral-700'
                          }`}
                        >
                          <Check
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              isPrimary ? 'text-white' : 'text-[#09090B]'
                            }`}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`mt-10 pt-6 border-t ${
                      isPrimary ? 'border-neutral-800' : 'border-neutral-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan.id)}
                      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        isPrimary
                          ? 'bg-white text-[#09090B] hover:bg-neutral-200 focus-visible:outline-white'
                          : 'bg-[#09090B] text-white hover:bg-neutral-800 focus-visible:outline-[#09090B]'
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-14 border-t border-neutral-300 items-start">
          <div className="lg:col-span-6">
            <p className="text-xs text-neutral-500 mb-3">Struttura Commerciale</p>
            <h3 className="font-editorial text-2xl sm:text-3xl leading-[1.12] tracking-tight text-[#09090B] mb-6">
              Tre modalità di acquisizione chiare fin dal primo contatto.
            </h3>

            <div
              role="tablist"
              aria-label="Modelli commerciali ProdWare"
              className="grid grid-cols-3 border border-neutral-300 bg-white divide-x divide-neutral-300"
            >
              {COMMERCIAL_MODELS.map((model) => {
                const isActive = model.id === activeModel.id;
                return (
                  <button
                    key={model.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveModelId(model.id)}
                    className={`py-3 px-3 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#09090B] text-white'
                        : 'bg-white text-neutral-600 hover:text-[#09090B] hover:bg-neutral-50'
                    }`}
                  >
                    {model.title}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              aria-label={activeModel.title}
              className="border-x border-b border-neutral-300 bg-white p-6"
            >
              <ul className="divide-y divide-neutral-200">
                {activeModel.items.map((item, idx) => (
                  <li key={item} className="py-3 first:pt-0 last:pb-0 flex items-baseline gap-4 text-sm text-[#09090B]">
                    <span className="font-mono text-xs text-neutral-400 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs text-neutral-500 mb-3">Trasparenza Precontrattuale · Allegato 4</p>
            <h3 className="font-editorial text-2xl sm:text-3xl leading-[1.12] tracking-tight text-[#09090B] mb-6">
              Otto elementi espliciti in ogni preventivo scritto.
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-neutral-300 border border-neutral-300">
              {QUOTE_TRANSPARENCY_ITEMS.map((item, index) => (
                <div key={item} className="bg-white p-4 sm:p-5 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-neutral-400 tabular-nums shrink-0">
                    0{index + 1}
                  </span>
                  <span className="text-sm font-medium text-[#09090B]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-14 border-t border-neutral-300">
          <div className="max-w-2xl mb-10">
            <p className="text-xs text-neutral-500 mb-3">Destinatari dell’Offerta</p>
            <h3 className="font-editorial text-2xl sm:text-3xl leading-[1.12] tracking-tight text-[#09090B]">
              Regime dedicato per privati (B2C) e aziende (B2B).
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-neutral-300 bg-white divide-y lg:divide-y-0 lg:divide-x divide-neutral-300">
            <div className="lg:col-span-5 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs text-neutral-500 mb-3">{TARGET_AUDIENCES.b2c.label}</p>
                <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                  {TARGET_AUDIENCES.b2c.summary}
                </p>
                <ul className="space-y-3 border-t border-neutral-200 pt-5">
                  {TARGET_AUDIENCES.b2c.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5 text-sm text-[#09090B]">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#09090B]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 pt-5 border-t border-neutral-200">
                <button
                  type="button"
                  onClick={() => onSelectPlan('prodintelligence-monthly', 'b2c')}
                  className="text-xs font-medium text-[#09090B] underline underline-offset-4 decoration-neutral-300 hover:decoration-[#09090B] cursor-pointer"
                >
                  Configura come cliente privato (B2C)
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs text-neutral-500 mb-3">{TARGET_AUDIENCES.b2b.label}</p>
                <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                  {TARGET_AUDIENCES.b2b.summary}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-neutral-200">
                  {TARGET_AUDIENCES.b2b.segments.map((segment, index) => (
                    <div
                      key={segment}
                      className="py-3 border-b border-neutral-200 flex items-baseline gap-3 text-sm text-[#09090B]"
                    >
                      <span className="font-mono text-xs text-neutral-400 tabular-nums">
                        0{index + 1}
                      </span>
                      <span>{segment}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-7 pt-5 border-t border-neutral-200">
                <button
                  type="button"
                  onClick={() => onSelectPlan('custom-b2b', 'b2b')}
                  className="text-xs font-medium text-[#09090B] underline underline-offset-4 decoration-neutral-300 hover:decoration-[#09090B] cursor-pointer"
                >
                  Configura preventivo per impresa o professionista (B2B)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
