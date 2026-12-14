import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import {
  CONTRACT_PDF_PATH,
  KEY_FACTS,
  PRESENTATION_PDF_PATH,
  PRODINTELLIGENCE_CONTRACT_PDF_PATH,
  STATUTE_DRAFT_PDF_PATH,
} from '../data/prodwareData';

interface HeroProps {
  onStartSubscription: () => void;
  onOpenVideo: () => void;
}

export function Hero({ onStartSubscription, onOpenVideo }: HeroProps) {
  return (
    <section
      id="inizio"
      className="scroll-mt-16 border-b border-neutral-200 bg-white architectural-grid"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-14 md:pt-24 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-stretch">
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm text-neutral-500 tracking-wide mb-6">
                Software house <span aria-hidden="true">·</span> Sviluppo software{' '}
                <span aria-hidden="true">·</span> Intelligenza artificiale{' '}
                <span aria-hidden="true">·</span> Automazione
              </p>

              <h1 className="font-editorial text-[clamp(2.75rem,5.6vw,4.9rem)] leading-[1.02] tracking-tight text-[#09090B] text-balance">
                Technology. Intelligence. Solutions.
              </h1>

              <p className="mt-7 text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
                Progettiamo e sviluppiamo software su misura, automazione dei processi e
                soluzioni di intelligenza artificiale per privati, professionisti e imprese,
                accompagnandoti con un solo partner dall’analisi alla manutenzione continua.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartSubscription}
                className="inline-flex items-center gap-3 px-6 py-3.5 text-sm font-medium bg-[#09090B] text-white hover:bg-neutral-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09090B]"
              >
                <span>Attiva ProdIntelligence — 19,99 €/mese</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#servizi"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-[#09090B] bg-white border border-neutral-300 hover:border-[#09090B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09090B]"
              >
                Esplora le 9 aree di servizio
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-neutral-200 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-neutral-500 mb-4">Sintesi e Documenti</p>
              <dl className="space-y-3.5">
                <div className="flex items-baseline justify-between gap-4 border-b border-neutral-100 pb-3">
                  <dt className="text-sm text-neutral-600">ProdIntelligence</dt>
                  <dd className="font-mono text-sm font-medium text-[#09090B] tabular-nums whitespace-nowrap">
                    19,99 € / mese
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-neutral-100 pb-3">
                  <dt className="text-sm text-neutral-600">Proprietà codice</dt>
                  <dd className="text-sm font-medium text-[#09090B] text-right">
                    Cessione o Licenza
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-neutral-100 pb-3">
                  <dt className="text-sm text-neutral-600">Tutela</dt>
                  <dd className="text-sm font-medium text-[#09090B] text-right">
                    B2B & B2C · Moduli A–L
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 pt-5 border-t border-neutral-200 space-y-3">
              <button
                type="button"
                onClick={onOpenVideo}
                className="w-full inline-flex items-center justify-between text-sm font-medium text-[#09090B] hover:text-neutral-600 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#09090B]"
              >
                <span className="inline-flex items-center gap-2">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Guarda il video aziendale</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
              </button>

              <a
                href={PRESENTATION_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between text-sm text-neutral-600 hover:text-[#09090B] transition-colors duration-150"
              >
                <span>Presentazione ufficiale (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
              </a>

              <a
                href={CONTRACT_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between text-sm text-neutral-600 hover:text-[#09090B] transition-colors duration-150"
              >
                <span>Contratto quadro moduli A–L (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
              </a>

              <a
                href={PRODINTELLIGENCE_CONTRACT_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between text-sm text-neutral-600 hover:text-[#09090B] transition-colors duration-150"
              >
                <span>Contratto ProdIntelligence (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
              </a>

              <a
                href={STATUTE_DRAFT_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between text-sm text-neutral-600 hover:text-[#09090B] transition-colors duration-150"
              >
                <span>Atto e Statuto S.r.l. — bozza (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200 border border-neutral-200">
          {KEY_FACTS.map((fact) => (
            <div key={fact.label} className="bg-white p-6 sm:p-7 flex flex-col justify-between gap-2">
              <div className="font-mono text-2xl sm:text-3xl font-medium tracking-tight text-[#09090B] tabular-nums">
                {fact.value}
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 leading-snug">{fact.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
