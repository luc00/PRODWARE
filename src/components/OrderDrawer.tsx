import { ArrowUpRight, Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CONTRACT_PDF_PATH,
  OFFER_PLANS,
  PRODINTELLIGENCE_CONTRACT_PDF_PATH,
  SERVICES,
  type OfferPlan,
} from '../data/prodwareData';
import {
  calculateOrderTotals,
  generateOrderReference,
  getApplicableContractModules,
  validateOrderForm,
  type BuyoutPaymentMode,
  type CustomerType,
  type IpOption,
  type ValidationErrors,
} from '../utils/commerce';

interface OrderDrawerProps {
  isOpen: boolean;
  initialPlanId: OfferPlan['id'];
  initialCustomerType: CustomerType;
  initialServiceIds: string[];
  initialNote: string;
  onClose: () => void;
}

interface ConfirmedOrder {
  reference: string;
  planName: string;
  customerLabel: string;
  displayName: string;
  email: string;
  totalLabel: string;
  modules: string[];
  ipSummary: string | null;
}

export function OrderDrawer({
  isOpen,
  initialPlanId,
  initialCustomerType,
  initialServiceIds,
  initialNote,
  onClose,
}: OrderDrawerProps) {
  const [customerType, setCustomerType] = useState<CustomerType>(initialCustomerType);
  const [planId, setPlanId] = useState<OfferPlan['id']>(initialPlanId);
  const [ipOption, setIpOption] = useState<IpOption>('cessione');
  const [buyoutPaymentMode, setBuyoutPaymentMode] = useState<BuyoutPaymentMode>('pagamento_unico');
  const [monthsCount, setMonthsCount] = useState<number>(1);
  const [selectedServices, setSelectedServices] = useState<string[]>(initialServiceIds);
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [vatOrTaxCode, setVatOrTaxCode] = useState('');
  const [notes, setNotes] = useState(initialNote);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (isOpen) {
      setCustomerType(initialCustomerType);
      setPlanId(initialPlanId);
      setSelectedServices(initialServiceIds);
      setNotes(initialNote);
      setErrors({});
      setConfirmed(null);
    }
  }, [isOpen, initialPlanId, initialCustomerType, initialServiceIds, initialNote]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activePlan = OFFER_PLANS.find((p) => p.id === planId) ?? OFFER_PLANS[0];
  const totals = calculateOrderTotals(activePlan, monthsCount);
  const applicableModules = getApplicableContractModules(planId, customerType, selectedServices);
  const showIpOption =
    planId === 'prodintelligence-buyout' ||
    (planId === 'custom-b2b' &&
      selectedServices.some((id) =>
        ['software-dev', 'erp-custom', 'digital-invoicing', 'process-automation', 'web-ecommerce'].includes(id)
      ));

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateOrderForm({
      customerType,
      planId,
      ipOption,
      buyoutPaymentMode,
      fullName,
      companyName,
      email,
      vatOrTaxCode,
      selectedServices,
      notes,
      acceptedTerms,
      monthsCount,
    });

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setConfirmed({
      reference: generateOrderReference(planId, customerType),
      planName: activePlan.name,
      customerLabel: customerType === 'b2b' ? 'Azienda / Professionista (B2B)' : 'Privato Consumatore (B2C)',
      displayName: customerType === 'b2b' ? companyName.trim() : fullName.trim(),
      email: email.trim(),
      totalLabel: totals.isFixedPrice
        ? `${totals.formattedNet} + IVA 22% (${totals.formattedGross})`
        : activePlan.priceLabel,
      modules: applicableModules,
      ipSummary: showIpOption
        ? ipOption === 'cessione'
          ? 'Opzione 1 — Cessione del software e consegna sorgente al saldo'
          : 'Opzione 2 — Licenza d’uso non esclusiva'
        : null,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
    >
      <div className="relative w-full max-w-xl bg-white h-full overflow-y-auto border-l border-neutral-300 flex flex-col justify-between">
        <div>
          <div className="sticky top-0 z-10 bg-white border-b border-neutral-200 px-6 py-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-neutral-500">Allegato 4 · Preventivo e Attivazione</p>
              <h2
                id="order-drawer-title"
                className="font-editorial text-2xl font-medium text-[#09090B]"
              >
                {confirmed ? 'Riepilogo richiesta' : 'Configura contratto e preventivo'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Chiudi pannello ordine"
              className="w-10 h-10 inline-flex items-center justify-center border border-neutral-200 text-[#09090B] hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {confirmed ? (
            <div className="p-6 sm:p-8 space-y-6" data-testid="order-confirmation">
              <div className="w-10 h-10 bg-[#09090B] text-white flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-xs text-neutral-500">
                  Riferimento {confirmed.reference}
                </p>
                <h3 className="mt-2 font-editorial text-3xl font-medium text-[#09090B]">
                  Richiesta registrata correttamente
                </h3>
                <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
                  Abbiamo predisposto il riepilogo su supporto durevole per{' '}
                  <strong className="font-medium text-[#09090B]">{confirmed.displayName}</strong>{' '}
                  all’indirizzo <strong className="font-medium text-[#09090B]">{confirmed.email}</strong>.
                  Riceverai il Preventivo completo secondo l’Allegato 4 entro 24 ore lavorative.
                </p>
              </div>

              <dl className="border-t border-b border-neutral-200 py-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-500">Regime applicato</dt>
                  <dd className="font-medium text-[#09090B] text-right">{confirmed.customerLabel}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-500">Formula scelta</dt>
                  <dd className="font-medium text-[#09090B] text-right">{confirmed.planName}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-500">Importo</dt>
                  <dd className="font-mono font-medium text-[#09090B] tabular-nums text-right">
                    {confirmed.totalLabel}
                  </dd>
                </div>
                {confirmed.ipSummary && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-neutral-500">Proprietà IP</dt>
                    <dd className="font-medium text-[#09090B] text-right">{confirmed.ipSummary}</dd>
                  </div>
                )}
              </dl>

              <div className="border border-neutral-200 bg-[#F6F6F4] p-4 space-y-2">
                <p className="text-xs font-medium text-[#09090B]">
                  Moduli contrattuali attivabili per questa richiesta
                </p>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {confirmed.modules.join(' · ')}
                </p>
                {customerType === 'b2c' && (
                  <p className="text-xs text-neutral-700 pt-2 border-t border-neutral-200">
                    Tutela consumatore (Modulo K): diritto di recesso entro 14 giorni ai sensi del
                    D.Lgs. 206/2005 e garanzia legale di conformità.
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-3.5 px-5 text-sm font-medium bg-[#09090B] text-white hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                Torna al sito
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-7">
              <div>
                <p className="text-xs font-medium text-neutral-500 mb-3">
                  1. Tipologia di cliente
                </p>
                <div
                  role="group"
                  aria-label="Tipologia cliente B2B o B2C"
                  className="grid grid-cols-2 border border-neutral-300 divide-x divide-neutral-300"
                >
                  <button
                    type="button"
                    onClick={() => setCustomerType('b2b')}
                    className={`py-2.5 px-3 text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                      customerType === 'b2b'
                        ? 'bg-[#09090B] text-white'
                        : 'bg-white text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    Azienda / P.IVA (B2B)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomerType('b2c')}
                    className={`py-2.5 px-3 text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                      customerType === 'b2c'
                        ? 'bg-[#09090B] text-white'
                        : 'bg-white text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    Privato (B2C)
                  </button>
                </div>
                {customerType === 'b2c' && (
                  <p className="mt-2 text-xs text-neutral-600">
                    Si applicano integralmente le tutele del Codice del consumo (Modulo K: recesso 14
                    giorni e foro del consumatore).
                  </p>
                )}
              </div>

              <div>
                <p className="text-xs font-medium text-neutral-500 mb-3">
                  2. Seleziona formula o pacchetto
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {OFFER_PLANS.map((plan) => {
                    const active = plan.id === planId;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setPlanId(plan.id)}
                        className={`p-4 text-left border transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                          active
                            ? 'border-[#09090B] bg-[#09090B] text-white'
                            : 'border-neutral-300 bg-white text-[#09090B] hover:border-[#09090B]'
                        }`}
                      >
                        <div>
                          <span className="block text-sm font-medium">{plan.name}</span>
                          <span
                            className={`text-xs ${
                              active ? 'text-neutral-300' : 'text-neutral-500'
                            }`}
                          >
                            {plan.billingSublabel}
                          </span>
                        </div>
                        <span className="font-mono text-sm font-medium tabular-nums shrink-0">
                          {plan.priceLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {planId === 'prodintelligence-monthly' && (
                <div className="border border-neutral-200 bg-[#F6F6F4] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor="months-select" className="text-sm font-medium text-[#09090B]">
                      Durata iniziale abbonamento
                    </label>
                    <select
                      id="months-select"
                      value={monthsCount}
                      onChange={(e) => setMonthsCount(Number(e.target.value))}
                      className="border border-neutral-300 bg-white px-3 py-1.5 text-sm font-mono tabular-nums focus:outline-none focus:border-[#09090B]"
                    >
                      <option value={1}>1 mese</option>
                      <option value={3}>3 mesi</option>
                      <option value={6}>6 mesi</option>
                      <option value={12}>12 mesi</option>
                    </select>
                  </div>
                  <div className="pt-3 border-t border-neutral-200 flex items-baseline justify-between text-xs text-neutral-600">
                    <span>Imponibile {totals.formattedNet} + IVA 22%</span>
                    <span className="font-mono text-sm font-medium text-[#09090B] tabular-nums">
                      Totale {totals.formattedGross}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-600 leading-relaxed">
                    Art. 2.3 Contratto ProdIntelligence: il canone cloud (19,99 €/mese) non include la
                    cessione del codice sorgente, acquisibile separatamente (Allegato 3) con
                    agevolazione dopo 24 mesi continui.
                  </p>
                </div>
              )}

              {planId === 'prodintelligence-buyout' && (
                <div className="border border-neutral-200 bg-[#F6F6F4] p-4 space-y-3">
                  <p className="text-xs font-medium text-[#09090B]">
                    Modalità acquisizione autonoma (Art. 6 · Allegato 3)
                  </p>
                  <div className="grid grid-cols-2 border border-neutral-300 divide-x divide-neutral-300 bg-white">
                    <button
                      type="button"
                      onClick={() => setBuyoutPaymentMode('pagamento_unico')}
                      className={`py-2 px-3 text-xs font-medium cursor-pointer transition-colors ${
                        buyoutPaymentMode === 'pagamento_unico'
                          ? 'bg-[#09090B] text-white'
                          : 'text-neutral-700 hover:bg-neutral-50'
                      }`}
                    >
                      Pagamento unico (&gt; 100 €)
                    </button>
                    <button
                      type="button"
                      onClick={() => setBuyoutPaymentMode('rateizzato')}
                      className={`py-2 px-3 text-xs font-medium cursor-pointer transition-colors ${
                        buyoutPaymentMode === 'rateizzato'
                          ? 'bg-[#09090B] text-white'
                          : 'text-neutral-700 hover:bg-neutral-50'
                      }`}
                    >
                      Piano rateizzato
                    </button>
                  </div>
                  <p className="text-[11px] text-neutral-600 leading-relaxed">
                    {buyoutPaymentMode === 'rateizzato'
                      ? 'Il canone mensile di 19,99 € resta distinto dalle rate finché l’abbonamento è attivo; consegna al saldo integrale.'
                      : 'Prezzo minimo commerciale superiore a 100 €; eventuale riduzione per abbonati continui da almeno 24 mesi (Art. 7).'}
                  </p>
                </div>
              )}

              {planId === 'custom-b2b' && (
                <div>
                  <p className="text-xs font-medium text-neutral-500 mb-3">
                    Seleziona tra le 9 aree di servizio
                  </p>
                  <div className="space-y-2">
                    {SERVICES.map((service) => {
                      const checked = selectedServices.includes(service.id);
                      return (
                        <label
                          key={service.id}
                          className={`flex items-center justify-between gap-3 p-3 border cursor-pointer transition-colors ${
                            checked
                              ? 'border-[#09090B] bg-[#F6F6F4]'
                              : 'border-neutral-200 hover:border-neutral-400'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleService(service.id)}
                              className="w-4 h-4 accent-[#09090B]"
                            />
                            <span className="text-sm text-[#09090B]">
                              <span className="font-mono text-xs text-neutral-400 mr-2">
                                {service.number}
                              </span>
                              {service.title}
                            </span>
                          </div>
                          <span className="font-mono text-[11px] text-neutral-500 shrink-0">
                            {service.moduleRef}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.selectedServices && (
                    <p className="mt-2 text-xs text-red-700" role="alert">
                      {errors.selectedServices}
                    </p>
                  )}
                </div>
              )}

              {showIpOption && (
                <div>
                  <p className="text-xs font-medium text-neutral-500 mb-3">
                    Regime di proprietà intellettuale (Art. 11)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setIpOption('cessione')}
                      className={`p-3.5 text-left border cursor-pointer transition-colors ${
                        ipOption === 'cessione'
                          ? 'border-[#09090B] bg-[#09090B] text-white'
                          : 'border-neutral-300 bg-white text-[#09090B]'
                      }`}
                    >
                      <span className="block text-xs font-medium">Opzione 1 · Cessione</span>
                      <span
                        className={`block mt-1 text-[11px] ${
                          ipOption === 'cessione' ? 'text-neutral-300' : 'text-neutral-500'
                        }`}
                      >
                        Titolarità esclusiva e consegna sorgente al saldo.
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIpOption('licenza')}
                      className={`p-3.5 text-left border cursor-pointer transition-colors ${
                        ipOption === 'licenza'
                          ? 'border-[#09090B] bg-[#09090B] text-white'
                          : 'border-neutral-300 bg-white text-[#09090B]'
                      }`}
                    >
                      <span className="block text-xs font-medium">Opzione 2 · Licenza</span>
                      <span
                        className={`block mt-1 text-[11px] ${
                          ipOption === 'licenza' ? 'text-neutral-300' : 'text-neutral-500'
                        }`}
                      >
                        Licenza d’uso non esclusiva (perpetua o a tempo).
                      </span>
                    </button>
                  </div>
                </div>
              )}

              <div className="border border-neutral-200 bg-[#F6F6F4] p-4">
                <p className="text-xs font-medium text-[#09090B] mb-1">
                  Moduli contrattuali previsti per questa configurazione
                </p>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {applicableModules.join(' · ')}
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-xs font-medium text-neutral-500">
                  {customerType === 'b2b' ? '3. Dati aziendali e referente' : '3. Dati del cliente'}
                </p>

                <div>
                  <label htmlFor="order-fullname" className="block text-xs text-neutral-700 mb-1.5">
                    Nome e Cognome *
                  </label>
                  <input
                    id="order-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={customerType === 'b2b' ? 'Es. Marco Bellini' : 'Es. Giulia Conti'}
                    className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm text-[#09090B] focus:outline-none focus:border-[#09090B]"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {customerType === 'b2b' && (
                  <div>
                    <label htmlFor="order-company" className="block text-xs text-neutral-700 mb-1.5">
                      Ragione Sociale / Studio Professionale *
                    </label>
                    <input
                      id="order-company"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Es. Officine Bellini S.r.l."
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm text-[#09090B] focus:outline-none focus:border-[#09090B]"
                    />
                    {errors.companyName && (
                      <p className="mt-1 text-xs text-red-700" role="alert">
                        {errors.companyName}
                      </p>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="order-email" className="block text-xs text-neutral-700 mb-1.5">
                      {customerType === 'b2b' ? 'Email aziendale *' : 'Email *'}
                    </label>
                    <input
                      id="order-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={customerType === 'b2b' ? 'nome@azienda.it' : 'nome@esempio.it'}
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm text-[#09090B] focus:outline-none focus:border-[#09090B]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="order-vat" className="block text-xs text-neutral-700 mb-1.5">
                      {customerType === 'b2b' ? 'Partita IVA / C.F. (opzionale)' : 'Codice Fiscale (opzionale)'}
                    </label>
                    <input
                      id="order-vat"
                      type="text"
                      value={vatOrTaxCode}
                      onChange={(e) => setVatOrTaxCode(e.target.value)}
                      placeholder={customerType === 'b2b' ? 'IT00000000000' : 'CNTGGL90A41H501X'}
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm font-mono text-[#09090B] focus:outline-none focus:border-[#09090B]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="order-notes" className="block text-xs text-neutral-700 mb-1.5">
                    Requisiti operativi o note per il preventivo
                  </label>
                  <textarea
                    id="order-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Descrivi brevemente processi, tempistiche desiderate o integrazioni..."
                    className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm text-[#09090B] focus:outline-none focus:border-[#09090B]"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#09090B]"
                  />
                  <span className="text-xs text-neutral-600 leading-relaxed">
                    Confermo la presa visione dell’informativa privacy (Allegato 3, GDPR) e richiedo
                    il preventivo dettagliato o l’attivazione senza obbligo vincolante fino
                    all’accettazione scritta.
                  </span>
                </label>
                {errors.acceptedTerms && (
                  <p className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.acceptedTerms}
                  </p>
                )}
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                  <a
                    href={CONTRACT_PDF_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-[#09090B] underline underline-offset-4"
                  >
                    <span>Contratto quadro A–L (PDF)</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <a
                    href={PRODINTELLIGENCE_CONTRACT_PDF_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-[#09090B] underline underline-offset-4"
                  >
                    <span>Contratto ProdIntelligence (PDF)</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200">
                <button
                  type="submit"
                  className="w-full py-3.5 px-5 text-sm font-medium bg-[#09090B] text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  {planId === 'prodintelligence-monthly'
                    ? `Conferma ordine con obbligo — ${totals.formattedNet}/mese`
                    : 'Invia richiesta di preventivo'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
