import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useState } from 'react';
import {
  CONTRACT_MODULES,
  CONTRACT_PDF_PATH,
  CORPORATE_STATUTE_DRAFT,
  IP_OWNERSHIP_RULES,
  PRESENTATION_PDF_PATH,
  PRODINTELLIGENCE_CONTRACT_CLAUSES,
  PRODINTELLIGENCE_CONTRACT_PDF_PATH,
  REGULATORY_FRAMEWORK,
  SLA_MATRIX,
  STATUTE_DRAFT_PDF_PATH,
  type ContractModuleItem,
} from '../data/prodwareData';

interface CommercialAndLegalSectionProps {
  onRequestContractConsultation: (moduleCode: string) => void;
}

export function CommercialAndLegalSection({
  onRequestContractConsultation,
}: CommercialAndLegalSectionProps) {
  const [selectedCode, setSelectedCode] = useState<string>(CONTRACT_MODULES[0].code);
  const [docView, setDocView] = useState<'quadro' | 'prodintelligence' | 'statuto'>('quadro');
  const [legalTab, setLegalTab] = useState<'ip' | 'regulations'>('ip');

  const activeModule: ContractModuleItem =
    CONTRACT_MODULES.find((mod) => mod.code === selectedCode) ?? CONTRACT_MODULES[0];

  return (
    <section id="contratti-team" className="scroll-mt-16 bg-white border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 md:py-24 space-y-20">
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-end gap-6 lg:gap-8 mb-12">
            <div className="lg:col-span-7">
              <p className="text-xs text-neutral-500 mb-3">
                Architettura Legale e Societaria
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight text-[#09090B] text-balance">
                Dodici moduli contrattuali trasparenti: si applicano solo quelli scelti nel
                preventivo.
              </h2>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <a
                href={CONTRACT_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-medium bg-[#09090B] text-white hover:bg-neutral-800 transition-colors whitespace-nowrap"
              >
                <span>Contratto Quadro (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href={PRODINTELLIGENCE_CONTRACT_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-medium border border-neutral-300 text-[#09090B] hover:border-[#09090B] transition-colors whitespace-nowrap"
              >
                <span>ProdIntelligence (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href={STATUTE_DRAFT_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-medium border border-neutral-300 text-[#09090B] hover:border-[#09090B] transition-colors whitespace-nowrap"
              >
                <span>Statuto S.r.l. Bozza (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href={PRESENTATION_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-medium border border-neutral-300 text-[#09090B] hover:border-[#09090B] transition-colors whitespace-nowrap"
              >
                <span>Presentazione (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Documenti giuridici e societari ProdWare"
            className="mb-6 grid grid-cols-1 sm:grid-cols-3 border border-neutral-300 divide-y sm:divide-y-0 sm:divide-x divide-neutral-300 bg-[#F6F6F4]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={docView === 'quadro'}
              onClick={() => setDocView('quadro')}
              className={`py-3 px-4 text-left text-xs font-medium transition-colors cursor-pointer ${
                docView === 'quadro'
                  ? 'bg-[#09090B] text-white'
                  : 'text-neutral-700 hover:text-[#09090B] hover:bg-white'
              }`}
            >
              Contratto Quadro · Moduli A–L
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={docView === 'prodintelligence'}
              onClick={() => setDocView('prodintelligence')}
              className={`py-3 px-4 text-left text-xs font-medium transition-colors cursor-pointer ${
                docView === 'prodintelligence'
                  ? 'bg-[#09090B] text-white'
                  : 'text-neutral-700 hover:text-[#09090B] hover:bg-white'
              }`}
            >
              Abbonamento ProdIntelligence (Art. 1–16)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={docView === 'statuto'}
              onClick={() => setDocView('statuto')}
              className={`py-3 px-4 text-left text-xs font-medium transition-colors cursor-pointer ${
                docView === 'statuto'
                  ? 'bg-[#09090B] text-white'
                  : 'text-neutral-700 hover:text-[#09090B] hover:bg-white'
              }`}
            >
              ProdWare S.r.l. · Atto e Statuto (Bozza)
            </button>
          </div>

          {docView === 'quadro' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 border border-neutral-300">
              <div
                role="tablist"
                aria-label="Moduli contrattuali A–L ProdWare"
                className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-px bg-neutral-300 border-b lg:border-b-0 lg:border-r border-neutral-300"
              >
                {CONTRACT_MODULES.map((mod) => {
                  const isSelected = mod.code === activeModule.code;
                  return (
                    <button
                      key={mod.code}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedCode(mod.code)}
                      className={`p-4 text-left transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-2 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#09090B] ${
                        isSelected
                          ? 'bg-[#09090B] text-white'
                          : 'bg-[#F6F6F4] text-[#09090B] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={`font-mono text-sm font-medium ${
                            isSelected ? 'text-white' : 'text-[#09090B]'
                          }`}
                        >
                          Modulo {mod.code}
                        </span>
                      </div>
                      <span
                        className={`text-xs leading-snug ${
                          isSelected ? 'text-neutral-300' : 'text-neutral-600'
                        }`}
                      >
                        {mod.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                aria-label={`Modulo ${activeModule.code}: ${activeModule.title}`}
                className="lg:col-span-7 bg-white p-6 sm:p-10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-neutral-200">
                    <span className="font-mono text-xs text-neutral-500">
                      Modulo {activeModule.code} <span aria-hidden="true">·</span> {activeModule.scope}
                    </span>
                    <span className="text-xs text-neutral-500">Legge italiana · Firma eIDAS</span>
                  </div>

                  <h3 className="mt-7 font-editorial text-2xl sm:text-3xl font-medium text-[#09090B]">
                    {activeModule.title}
                  </h3>

                  <p className="mt-4 text-base text-neutral-600 leading-relaxed">
                    {activeModule.summary}
                  </p>

                  <div className="mt-8 pt-6 border-t border-neutral-200">
                    <p className="text-xs font-medium text-neutral-500 mb-4">
                      Garanzie e regole chiave del modulo
                    </p>
                    <ul className="space-y-3">
                      {activeModule.keyRules.map((rule) => (
                        <li key={rule} className="flex items-start gap-3 text-sm text-[#09090B]">
                          <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#09090B]" />
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-neutral-500">
                    In caso di conflitto prevalgono le norme inderogabili e il Preventivo accettato.
                  </p>
                  <button
                    type="button"
                    onClick={() => onRequestContractConsultation(activeModule.code)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#09090B] text-white hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Richiedi modulo {activeModule.code}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {docView === 'prodintelligence' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-neutral-300 border border-neutral-300">
              {PRODINTELLIGENCE_CONTRACT_CLAUSES.map((clause) => (
                <div key={clause.code} className="bg-white p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-neutral-200">
                      <span className="font-mono text-xs font-medium text-[#09090B]">
                        {clause.code}
                      </span>
                      <span className="text-xs text-neutral-500">{clause.scope}</span>
                    </div>
                    <h3 className="mt-5 font-editorial text-2xl font-medium text-[#09090B]">
                      {clause.title}
                    </h3>
                    <p className="mt-3 text-sm text-neutral-600 leading-relaxed">{clause.summary}</p>
                    <ul className="mt-5 pt-5 border-t border-neutral-200 space-y-2.5">
                      {clause.keyPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#09090B]">
                          <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#09090B]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}

          {docView === 'statuto' && (
            <div className="border border-neutral-300 bg-white">
              <div className="px-6 py-4 bg-[#F6F6F4] border-b border-neutral-300 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-neutral-700">{CORPORATE_STATUTE_DRAFT.statusNote}</p>
                <a
                  href={STATUTE_DRAFT_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#09090B] underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  <span>Apri fascicolo notarile completo (PDF)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-neutral-300">
                {CORPORATE_STATUTE_DRAFT.points.map((item) => (
                  <div key={item.article} className="bg-white p-6 sm:p-7 space-y-2.5">
                    <span className="font-mono text-xs text-neutral-500 block">{item.article}</span>
                    <h3 className="text-base font-semibold text-[#09090B]">{item.title}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-14 border-t border-neutral-200 items-start">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
              <div>
                <p className="text-xs text-neutral-500 mb-2">Allegato 2 · Continuità Operativa</p>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#09090B]">
                  Livelli di servizio (SLA)
                </h3>
              </div>
              <span className="font-mono text-xs text-neutral-600 tabular-nums">
                Uptime target 99,5%
              </span>
            </div>

            <div className="overflow-x-auto border border-neutral-300">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F6F6F4] border-b border-neutral-300 text-xs text-neutral-600">
                    <th className="py-3 px-4 font-medium">Priorità</th>
                    <th className="py-3 px-4 font-medium">Definizione</th>
                    <th className="py-3 px-4 font-medium whitespace-nowrap">Presa in carico</th>
                    <th className="py-3 px-4 font-medium whitespace-nowrap">Risoluzione</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-xs sm:text-sm">
                  {SLA_MATRIX.map((row) => (
                    <tr key={row.priority} className="bg-white">
                      <td className="py-3.5 px-4 font-mono font-medium text-[#09090B] whitespace-nowrap">
                        {row.priority}
                      </td>
                      <td className="py-3.5 px-4 text-neutral-600">{row.definition}</td>
                      <td className="py-3.5 px-4 font-mono text-[#09090B] tabular-nums whitespace-nowrap">
                        {row.responseTime}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[#09090B] tabular-nums whitespace-nowrap">
                        {row.resolutionTime}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 grid grid-cols-3 border border-neutral-200 divide-x divide-neutral-200 bg-[#F6F6F4] text-xs">
              <div className="p-3.5">
                <p className="text-neutral-500">Backup giornalieri</p>
                <p className="mt-1 font-mono font-medium text-[#09090B] tabular-nums">30 giorni</p>
              </div>
              <div className="p-3.5">
                <p className="text-neutral-500">Ripristino RTO / RPO</p>
                <p className="mt-1 font-mono font-medium text-[#09090B] tabular-nums">24 ore</p>
              </div>
              <div className="p-3.5">
                <p className="text-neutral-500">Orario supporto</p>
                <p className="mt-1 font-mono font-medium text-[#09090B] tabular-nums">
                  Lun–Ven 9–18
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
              <div>
                <p className="text-xs text-neutral-500 mb-2">Tutela Tecnica e Giuridica</p>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#09090B]">
                  Proprietà intellettuale e normativa
                </h3>
              </div>

              <div
                role="tablist"
                aria-label="Seleziona approfondimento IP o normativa"
                className="inline-flex border border-neutral-300 divide-x divide-neutral-300"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={legalTab === 'ip'}
                  onClick={() => setLegalTab('ip')}
                  className={`px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                    legalTab === 'ip'
                      ? 'bg-[#09090B] text-white'
                      : 'bg-white text-neutral-600 hover:text-[#09090B]'
                  }`}
                >
                  Proprietà IP
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={legalTab === 'regulations'}
                  onClick={() => setLegalTab('regulations')}
                  className={`px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                    legalTab === 'regulations'
                      ? 'bg-[#09090B] text-white'
                      : 'bg-white text-neutral-600 hover:text-[#09090B]'
                  }`}
                >
                  Quadro Normativo
                </button>
              </div>
            </div>

            {legalTab === 'ip' ? (
              <div className="border border-neutral-300 divide-y divide-neutral-200 bg-white">
                {IP_OWNERSHIP_RULES.map((rule, index) => (
                  <div key={rule.title} className="p-5 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="text-sm font-semibold text-[#09090B]">{rule.title}</h4>
                      <span className="font-mono text-xs text-neutral-400 tabular-nums">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {rule.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-neutral-300 border border-neutral-300">
                {REGULATORY_FRAMEWORK.map((cat) => (
                  <div key={cat.title} className="bg-white p-5 space-y-3">
                    <h4 className="text-sm font-semibold text-[#09090B]">{cat.title}</h4>
                    <ul className="space-y-1.5 text-xs text-neutral-600">
                      {cat.laws.map((law) => (
                        <li key={law}>{law}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
