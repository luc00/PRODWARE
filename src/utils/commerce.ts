import { PROMPT_PRESETS, type OfferPlan, type PromptPreset } from '../data/prodwareData';

export type CustomerType = 'b2b' | 'b2c';
export type IpOption = 'cessione' | 'licenza';
export type BuyoutPaymentMode = 'pagamento_unico' | 'rateizzato';

export interface OrderFormInput {
  customerType: CustomerType;
  planId: OfferPlan['id'];
  ipOption: IpOption;
  buyoutPaymentMode?: BuyoutPaymentMode;
  fullName: string;
  companyName: string;
  email: string;
  vatOrTaxCode: string;
  selectedServices: string[];
  notes: string;
  acceptedTerms: boolean;
  monthsCount: number;
}

export interface ValidationErrors {
  fullName?: string;
  companyName?: string;
  email?: string;
  acceptedTerms?: string;
  selectedServices?: string;
}

export interface OrderTotalBreakdown {
  isFixedPrice: boolean;
  netEur: number;
  vatEur: number;
  grossEur: number;
  formattedNet: string;
  formattedGross: string;
}

export const ITALIAN_VAT_RATE = 0.22;

export function formatEur(amount: number): string {
  return `${amount.toFixed(2).replace('.', ',')} €`;
}

export function calculateOrderTotals(
  plan: OfferPlan,
  monthsCount: number = 1
): OrderTotalBreakdown {
  if (plan.monthlyPriceEur === null) {
    return {
      isFixedPrice: false,
      netEur: 0,
      vatEur: 0,
      grossEur: 0,
      formattedNet: plan.priceLabel,
      formattedGross: plan.priceLabel,
    };
  }

  const clampedMonths = Math.max(1, Math.min(24, Math.floor(monthsCount || 1)));
  const netEur = Number((plan.monthlyPriceEur * clampedMonths).toFixed(2));
  const vatEur = Number((netEur * ITALIAN_VAT_RATE).toFixed(2));
  const grossEur = Number((netEur + vatEur).toFixed(2));

  return {
    isFixedPrice: true,
    netEur,
    vatEur,
    grossEur,
    formattedNet: formatEur(netEur),
    formattedGross: formatEur(grossEur),
  };
}

export function validateOrderForm(input: OrderFormInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName =
      input.customerType === 'b2b'
        ? 'Inserisci nome e cognome del referente.'
        : 'Inserisci il tuo nome e cognome.';
  }

  if (input.customerType === 'b2b' && input.companyName.trim().length < 2) {
    errors.companyName = 'Inserisci la ragione sociale o lo studio professionale.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(input.email.trim())) {
    errors.email = 'Inserisci un indirizzo email valido.';
  }

  if (input.planId === 'custom-b2b' && input.selectedServices.length === 0) {
    errors.selectedServices = 'Seleziona almeno una delle 9 aree di servizio da includere.';
  }

  if (!input.acceptedTerms) {
    errors.acceptedTerms = 'Conferma la presa visione dell’informativa privacy (Allegato 3).';
  }

  return errors;
}

export function getApplicableContractModules(
  planId: OfferPlan['id'],
  customerType: CustomerType,
  selectedServices: string[]
): string[] {
  const modules = new Set<string>(['A (Quadro)', 'I (DPA)', 'L (Privacy)']);

  if (planId === 'prodintelligence-monthly') {
    modules.add('D (SaaS)');
    modules.add('E (AI)');
    modules.add('J (SLA)');
    modules.add('Contratto ProdIntelligence (Art. 1–16)');
  } else if (planId === 'prodintelligence-buyout') {
    modules.add('B (Sviluppo)');
    modules.add('C (Licenza/Cessione)');
    modules.add('Allegato 3 ProdIntelligence (Acquisizione Autonoma > 100 €)');
  } else {
    selectedServices.forEach((svc) => {
      if (svc === 'software-dev' || svc === 'erp-custom' || svc === 'digital-invoicing' || svc === 'process-automation') {
        modules.add('B (Sviluppo)');
      }
      if (svc === 'ai-solutions') {
        modules.add('E (AI)');
      }
      if (svc === 'web-ecommerce') {
        modules.add('F (Web/E-commerce)');
      }
      if (svc === 'it-consulting') {
        modules.add('G (Consulenza)');
      }
      if (svc === 'saas-subscription') {
        modules.add('D (SaaS)');
        modules.add('J (SLA)');
      }
      if (svc === 'support-maintenance') {
        modules.add('H (Assistenza)');
        modules.add('J (SLA)');
      }
    });
  }

  if (customerType === 'b2c') {
    modules.add('K (Tutela Consumatori D.Lgs. 206/2005)');
  }

  return Array.from(modules);
}

export function synthesizeBlueprintFromPrompt(rawPrompt: string): PromptPreset {
  const cleaned = rawPrompt.trim();
  if (!cleaned) {
    return PROMPT_PRESETS[0];
  }

  const lower = cleaned.toLowerCase();

  if (
    lower.includes('magazzin') ||
    lower.includes('scort') ||
    lower.includes('inventar') ||
    lower.includes('lotti')
  ) {
    return {
      ...PROMPT_PRESETS[0],
      prompt: cleaned,
    };
  }

  if (
    lower.includes('commess') ||
    lower.includes('ore') ||
    lower.includes('fattur') ||
    lower.includes('tecnic') ||
    lower.includes('cantiere')
  ) {
    return {
      ...PROMPT_PRESETS[1],
      prompt: cleaned,
    };
  }

  if (
    lower.includes('chat') ||
    lower.includes('assistente') ||
    lower.includes('pdf') ||
    lower.includes('document') ||
    lower.includes('listin') ||
    /\bia\b/.test(lower) ||
    /\bai\b/.test(lower) ||
    lower.includes('intelligenza artificiale')
  ) {
    return {
      ...PROMPT_PRESETS[2],
      prompt: cleaned,
    };
  }

  const inferredEntities: string[] = ['Utente', 'Organizzazione'];
  if (lower.includes('client')) inferredEntities.push('Cliente');
  if (lower.includes('ordin') || lower.includes('vendit')) inferredEntities.push('Ordine');
  if (lower.includes('prenot')) inferredEntities.push('Prenotazione');
  if (lower.includes('progett')) inferredEntities.push('Progetto');
  if (inferredEntities.length < 4) {
    inferredEntities.push('Documento', 'Attività');
  }

  return {
    id: 'custom-generated',
    label: 'Architettura su misura',
    prompt: cleaned,
    architectureTitle: 'Applicativo Gestionale Su Misura',
    modules: [
      'Pannello operativo strutturato sulle regole descritte nel prompt',
      'Gestione anagrafiche, esportazione CSV/JSON/SQL e controllo accessi',
      'Registro storico modifiche, collaudo e copertura SLA',
    ],
    dataModel: inferredEntities.slice(0, 4),
    securityNote:
      'Conforme al contratto quadro ProdWare (Cessione Opzione 1 o SaaS Modulo D)',
  };
}

export function generateOrderReference(
  planId: OfferPlan['id'],
  customerType: CustomerType = 'b2b',
  seedDate: Date = new Date()
): string {
  const prefix =
    planId === 'prodintelligence-monthly'
      ? 'PW-SAAS'
      : planId === 'prodintelligence-buyout'
        ? 'PW-CODE'
        : customerType === 'b2c'
          ? 'PW-B2C'
          : 'PW-B2B';
  const year = seedDate.getFullYear();
  const numericTail = String(seedDate.getTime()).slice(-5);
  return `${prefix}-${year}-${numericTail}`;
}
