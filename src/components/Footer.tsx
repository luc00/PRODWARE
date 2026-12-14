import { ArrowUpRight } from 'lucide-react';
import {
  CONTRACT_PDF_PATH,
  PRESENTATION_PDF_PATH,
  PRODINTELLIGENCE_CONTRACT_PDF_PATH,
  STATUTE_DRAFT_PDF_PATH,
} from '../data/prodwareData';

interface FooterProps {
  onOpenOrder: () => void;
  onOpenVideo: () => void;
  onOpenCookies: () => void;
}

export function Footer({ onOpenOrder, onOpenVideo, onOpenCookies }: FooterProps) {
  return (
    <footer className="bg-[#09090B] text-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-neutral-800">
          <div className="md:col-span-5 space-y-4">
            <span className="font-editorial text-3xl font-medium tracking-tight text-white block">
              ProdWare
            </span>
            <p className="text-sm text-neutral-300 font-medium">
              Technology. Intelligence. Solutions.
            </p>
            <p className="text-sm text-neutral-400 max-w-md leading-relaxed">
              Software house dedicata a sviluppo software su misura, gestionali aziendali,
              fatturazione digitale, intelligenza artificiale responsabile, automazione e
              piattaforma ProdIntelligence.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs text-neutral-500">Sezioni</p>
            <ul className="space-y-2 text-sm text-neutral-300">
              <li>
                <a href="#servizi" className="hover:text-white transition-colors">
                  9 Aree di Servizio
                </a>
              </li>
              <li>
                <a href="#ai-piattaforma" className="hover:text-white transition-colors">
                  AI e ProdIntelligence
                </a>
              </li>
              <li>
                <a href="#prezzi" className="hover:text-white transition-colors">
                  Prezzi e Modelli Commerciali
                </a>
              </li>
              <li>
                <a href="#contratti-team" className="hover:text-white transition-colors">
                  Moduli A–L, SLA e Team
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs text-neutral-500">Documenti e Azioni Dirette</p>
            <ul className="space-y-2 text-sm text-neutral-300">
              <li>
                <button
                  type="button"
                  onClick={onOpenOrder}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Richiedi preventivo o attiva (19,99 €/mese)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenVideo}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Video presentazione aziendale
                </button>
              </li>
              <li>
                <a
                  href={PRESENTATION_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Presentazione ufficiale ProdWare (PDF)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
                </a>
              </li>
              <li>
                <a
                  href={CONTRACT_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Contratto quadro e allegati (PDF)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
                </a>
              </li>
              <li>
                <a
                  href={PRODINTELLIGENCE_CONTRACT_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Contratto ProdIntelligence (PDF)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
                </a>
              </li>
              <li>
                <a
                  href={STATUTE_DRAFT_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Atto Costitutivo e Statuto S.r.l. (PDF)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCookies}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Preferenze cookie
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© 2026 ProdWare · Technology. Intelligence. Solutions.</p>
          <p>Daniele Cetina · Lucas Quixada Pinheiro · Demetrio Toscano · A. Caracciolo</p>
        </div>
      </div>
    </footer>
  );
}
