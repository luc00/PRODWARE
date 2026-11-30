import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { SERVICES, type ServiceItem } from '../data/prodwareData';

interface SolutionsSectionProps {
  onSelectServiceForQuote: (serviceId: string) => void;
}

export function SolutionsSection({ onSelectServiceForQuote }: SolutionsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(SERVICES[0].id);

  const activeService: ServiceItem =
    SERVICES.find((service) => service.id === selectedId) ?? SERVICES[0];

  return (
    <section id="servizi" className="scroll-mt-16 bg-white border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs text-neutral-500 mb-3">Aree di Servizio</p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight text-[#09090B] text-balance">
              Nove aree operative integrate, dallo sviluppo software alla manutenzione continua.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-600 max-w-sm leading-relaxed">
            Ogni area corrisponde a un modulo contrattuale dedicato con specifiche, tempi di
            collaudo e modalità economiche definite prima dell’avvio.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-neutral-300">
          <div
            role="tablist"
            aria-label="Catalogo delle 9 aree di servizio ProdWare"
            className="lg:col-span-5 divide-y divide-neutral-200 border-b lg:border-b-0 lg:border-r border-neutral-300 bg-[#F6F6F4]"
          >
            {SERVICES.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(service.id)}
                  className={`w-full text-left py-4 px-4 sm:px-5 transition-colors duration-150 flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#09090B] ${
                    isSelected
                      ? 'bg-[#09090B] text-white'
                      : 'bg-transparent text-[#09090B] hover:bg-neutral-200/70'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isSelected ? 'text-neutral-400' : 'text-neutral-500'
                        }`}
                      >
                        {service.number}
                      </span>
                      <span className="text-sm sm:text-base font-medium tracking-tight truncate">
                        {service.title}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-xs sm:text-sm pl-7 leading-snug ${
                        isSelected ? 'text-neutral-300' : 'text-neutral-600'
                      }`}
                    >
                      {service.shortDesc}
                    </p>
                  </div>
                  <span
                    className={`font-mono text-[11px] shrink-0 mt-0.5 ${
                      isSelected ? 'text-neutral-400' : 'text-neutral-500'
                    }`}
                  >
                    {service.moduleRef}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-label={activeService.title}
            className="lg:col-span-7 bg-white p-6 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-neutral-200">
                <div className="flex items-center gap-2 font-mono text-xs text-neutral-500 tabular-nums">
                  <span>Area {activeService.number.replace('.', '')} / 09</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeService.moduleRef}</span>
                </div>
                <span className="text-xs text-neutral-600">{activeService.guarantee}</span>
              </div>

              <h3 className="mt-7 font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-[#09090B]">
                {activeService.title}
              </h3>

              <p className="mt-4 text-base text-neutral-600 leading-relaxed">
                {activeService.detailDesc}
              </p>

              <div className="mt-8 pt-6 border-t border-neutral-200">
                <p className="text-xs font-medium text-neutral-500 mb-4">
                  Cosa include l’intervento
                </p>
                <ul className="space-y-3">
                  {activeService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#09090B]">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#09090B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-200">
                <p className="text-xs font-medium text-neutral-500 mb-1.5">
                  Struttura economica e pagamenti
                </p>
                <p className="text-sm text-[#09090B] font-medium">{activeService.paymentSummary}</p>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-neutral-500">
                Preventivo completo (Allegato 4) con incluso, escluso e tempi prima della firma.
              </p>
              <button
                type="button"
                onClick={() => onSelectServiceForQuote(activeService.id)}
                className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-medium bg-[#09090B] text-white hover:bg-neutral-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09090B]"
              >
                <span>Includi nel preventivo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
