export interface ServiceItem {
  id: string;
  number: string;
  moduleRef: string;
  title: string;
  shortDesc: string;
  detailDesc: string;
  deliverables: string[];
  paymentSummary: string;
  guarantee: string;
}

export interface OfferPlan {
  id: 'prodintelligence-monthly' | 'prodintelligence-buyout' | 'custom-b2b';
  name: string;
  billingType: 'monthly' | 'onetime' | 'custom';
  monthlyPriceEur: number | null;
  priceLabel: string;
  billingSublabel: string;
  summary: string;
  features: string[];
  ctaLabel: string;
}

export interface PromptPreset {
  id: string;
  label: string;
  prompt: string;
  architectureTitle: string;
  modules: string[];
  dataModel: string[];
  securityNote: string;
}

export interface ValueItem {
  number: string;
  title: string;
  description: string;
}

export interface ContractModuleItem {
  code: string;
  title: string;
  scope: string;
  summary: string;
  keyRules: string[];
}

export interface SlaRow {
  priority: string;
  definition: string;
  responseTime: string;
  resolutionTime: string;
}

export interface RegulatoryCategory {
  title: string;
  laws: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  focus: string;
}

export const PRESENTATION_VIDEO_PATH =
  '/assets/aistudio/WhatsApp_Video_2026-11-15_at_13.04.27__1__3c163ccf.mp4';

export const LOGO_BACKGROUND_PATH =
  '/assets/aistudio/WhatsApp_Image_2026-11-16_at_15.21.28_83864d1d.jpeg';

export const PRESENTATION_PDF_PATH =
  '/assets/aistudio/ProdWare_Presentazione_02d5bb6c.pdf';

export const CONTRACT_PDF_PATH =
  '/assets/aistudio/ProdWare_Contratto_0544add1.pdf';

export const KEY_FACTS = [
  {
    value: '2026',
    label: 'Anno di avvio delle attività',
  },
  {
    value: '9',
    label: "Aree di servizio, dal software all'AI",
  },
  {
    value: 'B2B + B2C',
    label: 'Dai privati alle aziende strutturate',
  },
  {
    value: '19,99 €',
    label: 'Piattaforma ProdIntelligence / mese',
  },
];

export const MISSION_VISION = {
  mission:
    'Trasformare esigenze operative e problemi aziendali in soluzioni digitali efficienti, accessibili e personalizzate.',
  vision:
    "Diventare un punto di riferimento per la digitalizzazione di professionisti e imprese, integrando sviluppo software, automazione e intelligenza artificiale.",
};

export const VALUES: ValueItem[] = [
  {
    number: '01',
    title: 'Innovazione tecnologica',
    description: 'Architetture moderne e modelli AI integrati con criterio pratico.',
  },
  {
    number: '02',
    title: 'Affidabilità',
    description: 'Obbligazioni chiare, collaudo formale e SLA contrattuali misurabili.',
  },
  {
    number: '03',
    title: 'Personalizzazione',
    description: 'Soluzioni costruite sui flussi operativi reali del cliente.',
  },
  {
    number: '04',
    title: 'Trasparenza commerciale',
    description: 'Preventivi dettagliati su costi, tempi, escluso e canoni ricorrenti.',
  },
  {
    number: '05',
    title: 'Efficienza',
    description: 'Automazione di attività ripetitive e riduzione dei tempi operativi.',
  },
  {
    number: '06',
    title: "Semplicità d'utilizzo",
    description: 'Interfacce essenziali utilizzabili senza competenze tecniche.',
  },
  {
    number: '07',
    title: 'Sicurezza informatica',
    description: 'Cifratura TLS, MFA amministrativa, controllo accessi e backup regolari.',
  },
  {
    number: '08',
    title: 'Attenzione al cliente',
    description: 'Un partner tecnologico unico dall’analisi fino alla manutenzione.',
  },
  {
    number: '09',
    title: 'Evoluzione continua',
    description: 'Aggiornamenti adeguativi, normativi ed evolutivi nel tempo.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'software-dev',
    number: '01.',
    moduleRef: 'Modulo B',
    title: 'Sviluppo software',
    shortDesc: 'App desktop e web, software su misura, integrazioni.',
    detailDesc:
      'Progettazione e realizzazione di applicazioni desktop e web, piattaforme aziendali, interfacce utente e integrazioni tra sistemi. Qualificato contrattualmente con analisi delle specifiche, test interni, collaudo entro 10 giorni lavorativi e garanzia di conformità di 90 giorni.',
    deliverables: [
      'Documento di specifiche tecniche approvato prima dello sviluppo',
      'Sviluppo modulare o iterativo (sprint) con collaudo strutturato',
      'Scelta trasparente tra cessione del codice (Opzione 1) o licenza (Opzione 2)',
    ],
    paymentSummary: '30% acconto · 40% consegna collaudo · 30% collaudo positivo (o per milestone)',
    guarantee: 'Garanzia di conformità 90 giorni dal collaudo',
  },
  {
    id: 'erp-custom',
    number: '02.',
    moduleRef: 'Modulo B / C',
    title: 'Gestionali aziendali',
    shortDesc: 'Clienti, ordini, magazzino, vendite, dashboard.',
    detailDesc:
      'Piattaforme gestionali disegnate attorno alle procedure interne dell’impresa per coordinare anagrafiche clienti, cicli ordine, movimentazione magazzino, vendite e cruscotti direzionali senza costringere il team a cambiare metodo di lavoro.',
    deliverables: [
      'Moduli clienti, ordini, magazzino, vendite e reportistica',
      'Ruoli di accesso granulari e tracciamento delle operazioni',
      'Esportazione dati in formato strutturato (CSV, JSON, SQL) sempre garantita',
    ],
    paymentSummary: 'Su preventivo personalizzato o licenza perpetua / a tempo',
    guarantee: 'Piena portabilità dei dati aziendali',
  },
  {
    id: 'digital-invoicing',
    number: '03.',
    moduleRef: 'Modulo B.6',
    title: 'Fatturazione digitale',
    shortDesc: 'Fatture, PDF, scadenze, integrazione con intermediari.',
    detailDesc:
      'Strumenti per generare, organizzare e monitorare fatture, documenti PDF e scadenziari. In piena trasparenza contrattuale (art. 3.3 e B.6), ProdWare realizza la gestione documentale e integra intermediari abilitati terzi scelti dal Cliente per trasmissione SDI e conservazione a norma.',
    deliverables: [
      'Emissione strutturata di fatture, proforma e PDF aziendali',
      'Controllo scadenze, incassi e flussi verso lo studio contabile',
      'Connettori documentati verso intermediari SDI e conservatori certificati',
    ],
    paymentSummary: 'Preventivo dedicato · Costi intermediari esterni indicati a parte',
    guarantee: 'Chiarezza su ruoli tecnici e adempimenti fiscali',
  },
  {
    id: 'ai-solutions',
    number: '04.',
    moduleRef: 'Modulo E',
    title: 'Intelligenza artificiale',
    shortDesc: 'Chatbot, assistenti virtuali, analisi documenti.',
    detailDesc:
      'Sviluppo e integrazione di chatbot aziendali, assistenti per siti web e servizio clienti, ricerca semantica ed estrazione dati da documenti. Progettati secondo il nostro quadro di AI Responsabile con esclusione dall’addestramento, soglie di spesa API e trasparenza AI Act.',
    deliverables: [
      'Chatbot clienti e assistenti interni addestrati su documenti aziendali',
      'Esclusione dei dati dall’addestramento dei modelli e retention configurabile (30/90 gg)',
      'Soglie di controllo costi API con avviso automatico all’80% del limite',
    ],
    paymentSummary: 'Setup su preventivo + consumo API trasparente con tetto mensile',
    guarantee: 'Conformità GDPR (DPA) e trasparenza AI Act UE 2024/1689',
  },
  {
    id: 'process-automation',
    number: '05.',
    moduleRef: 'Modulo B / E',
    title: 'Automazione dei processi',
    shortDesc: 'E-mail, notifiche, documenti, flussi di approvazione.',
    detailDesc:
      'Automatizziamo i passaggi operativi ripetitivi tra reparti e strumenti: invio strutturato di e-mail e notifiche, generazione di documenti contrattuali, instradamento di approvazioni e sincronizzazione tra gestionali esistenti.',
    deliverables: [
      'Mappatura dei colli di bottiglia e disegno dei flussi automatici',
      'Notifiche, generazione PDF e pipeline di approvazione tracciate',
      'Gestione errori e log verificabili da operatori umani',
    ],
    paymentSummary: 'Progetto per fasi (milestone) o pacchetto integrato',
    guarantee: 'Supervisione umana e tracciabilità delle esecuzioni',
  },
  {
    id: 'web-ecommerce',
    number: '06.',
    moduleRef: 'Modulo F',
    title: 'Siti ed e-commerce',
    shortDesc: 'Siti aziendali, landing page, portali, aree riservate.',
    detailDesc:
      'Siti istituzionali, landing page ad alta conversione, portali B2B/B2C, e-commerce e aree riservate. Ogni progetto include la predisposizione per informative obbligatorie, banner consenso cookie conforme al Garante, gateway di pagamento certificati e funzione di recesso online (art. 54-bis Cod. cons.).',
    deliverables: [
      'Design contemporaneo accessibile e ottimizzato per desktop e mobile',
      'Domini intestati al Cliente, SSL e pagamenti tramite gateway certificati',
      'Banner cookie granulare e procedura di recesso online conforme al D.Lgs. 209/2025',
    ],
    paymentSummary: 'Sviluppo una tantum + eventuale hosting/manutenzione Modulo H',
    guarantee: 'Nessuna conservazione diretta di dati carte di pagamento',
  },
  {
    id: 'it-consulting',
    number: '07.',
    moduleRef: 'Modulo G',
    title: 'Consulenza IT',
    shortDesc: 'Analisi dei processi, digitalizzazione, scelta strumenti.',
    detailDesc:
      'Affiancamento strategico e tecnico per analizzare i processi aziendali, valutare le reali esigenze informatiche, selezionare piattaforme e infrastrutture adeguate e pianificare l’adozione sicura di strumenti AI con indipendenza commerciale dichiarata.',
    deliverables: [
      'Audit dei flussi operativi e roadmap di digitalizzazione',
      'Valutazione tecnica di piattaforme, cloud, VPN e fornitori',
      'Dichiarazione trasparente su eventuali rapporti con fornitori raccomandati',
    ],
    paymentSummary: 'A consuntivo mensile su tariffa oraria/giornaliera o a corpo',
    guarantee: 'Rendicontazione puntuale delle ore svolte',
  },
  {
    id: 'saas-subscription',
    number: '08.',
    moduleRef: 'Modulo D',
    title: 'Software in abbonamento',
    shortDesc: 'Piani mensili e annuali, utenti, aggiornamenti.',
    detailDesc:
      'Accesso cloud pronto all’uso senza installazione locale, inclusa la nostra piattaforma proprietaria ProdIntelligence (19,99 €/mese). Piani trasparenti con disdetta semplice in ogni momento, portabilità dati conforme al Data Act (Reg. UE 2023/2854) e disponibilità SLA al 99,5%.',
    deliverables: [
      'Attivazione immediata via browser con aggiornamenti continui inclusi',
      'Promemoria automatico almeno 30 giorni prima del rinnovo annuale',
      'Esportazione dati e supporto alla migrazione di 30 giorni (Data Act)',
    ],
    paymentSummary: 'Canone anticipato mensile (es. 19,99 €/mese) o annuale',
    guarantee: 'Disponibilità target 99,5% e zero penali di disdetta',
  },
  {
    id: 'support-maintenance',
    number: '09.',
    moduleRef: 'Modulo H / SLA',
    title: 'Assistenza e manutenzione',
    shortDesc: 'Correttiva, adeguativa, preventiva, evolutiva, straordinaria.',
    detailDesc:
      'Continuità operativa garantita da un accordo SLA chiaro con 4 livelli di priorità (P1–P4), presa in carico da 4 ore lavorative per criticità bloccanti, backup giornalieri con conservazione 30 giorni (RTO 24h / RPO 24h) e crediti di servizio automatici in caso di scostamento.',
    deliverables: [
      'Manutenzione correttiva, adeguativa (norme/sistemi) e preventiva (backup/sicurezza)',
      'Accesso remoto tracciato con credenziali dedicate autorizzate dal Cliente',
      'Canali ticket, e-mail, telefono e supporto remoto lun–ven 9:00–18:00',
    ],
    paymentSummary: 'Canone mensile o annuale anticipato · Evolutiva su preventivo',
    guarantee: 'SLA P1 presa in carico 4h · Backup giornalieri',
  },
];

export const AI_CAPABILITIES = [
  'Chatbot e assistenti virtuali aziendali',
  'Assistenti per il servizio clienti e per siti web',
  'Ricerca intelligente delle informazioni',
  'Analisi, classificazione ed estrazione da documenti',
  'Integrazione di modelli linguistici',
  'Assistenti interni per dipendenti',
];

export const RESPONSIBLE_AI_PILLARS = [
  {
    title: 'Supervisione umana',
    description:
      'Il cliente verifica sempre gli output prima di decisioni rilevanti: nessuna decisione giuridica automatizzata senza intervento umano (art. 22 GDPR).',
  },
  {
    title: 'Dati del cliente',
    description:
      'Dati, documenti e output restano di proprietà del cliente. Configuriamo l’esclusione dall’addestramento e la cancellazione dopo 30/90 giorni.',
  },
  {
    title: 'Fornitori terzi',
    description:
      'API e modelli esterni dichiarati nel contratto con soglie di spesa controllate e avviso automatico all’80% del budget mensile.',
  },
  {
    title: 'AI Act (Reg. UE 2024/1689)',
    description:
      'Trasparenza verso gli utenti (art. 50) con informativa chiara che interagiscono con un sistema AI ed esclusione di pratiche vietate o ad alto rischio non conformi.',
  },
];

export const PROMPT_PRESETS: PromptPreset[] = [
  {
    id: 'magazzino',
    label: 'Gestionale magazzino',
    prompt:
      'Voglio un gestionale per monitorare giacenze di magazzino, lotti in ingresso, ordini fornitori e avvisi automatici sotto scorta per 3 sedi.',
    architectureTitle: 'Gestionale Inventario Multi-Sede',
    modules: [
      'Anagrafica articoli, lotti e codici a barre',
      'Movimentazione carichi, scarichi e trasferimenti sede',
      'Soglie di riordino e generazione ordini fornitori',
    ],
    dataModel: ['Articolo', 'MovimentoMagazzino', 'Sede', 'OrdineFornitore'],
    securityNote: 'Autenticazione per ruolo sede, cifratura TLS e log immutabile',
  },
  {
    id: 'commesse',
    label: 'Tracciamento commesse',
    prompt:
      'Ci serve un portale interno per assegnare commesse ai tecnici, registrare le ore lavorate e generare il consuntivo per la fatturazione.',
    architectureTitle: 'Portale Commesse e Consuntivazione',
    modules: [
      'Pianificazione commesse e assegnazione operatori',
      'Registro giornaliero ore e materiali impiegati',
      'Esportazione consuntivo pronto per contabilità e fatture PDF',
    ],
    dataModel: ['Commessa', 'Cliente', 'RegistrazioneOre', 'Consuntivo'],
    securityNote: 'Accesso separato tra direzione, amministrazione e operatori',
  },
  {
    id: 'assistenza',
    label: 'Assistente documentale',
    prompt:
      'Vogliamo un assistente interno su cloud dedicato che risponda ai nostri commerciali consultando listini PDF, condizioni di garanzia e tempi di consegna.',
    architectureTitle: 'Assistente IA su Cloud Dedicato',
    modules: [
      'Archivio indicizzato di listini, schede tecniche e contratti',
      'Motore conversazionale con citazione diretta della fonte e supervisione umana',
      'Pannello amministrativo con avviso soglia API all’80%',
    ],
    dataModel: ['Documento', 'IndiceSemantico', 'SessioneChat', 'Utente'],
    securityNote: 'Esclusione dall’addestramento API e retention configurata 30/90 giorni',
  },
];

export const OFFER_PLANS: OfferPlan[] = [
  {
    id: 'prodintelligence-monthly',
    name: 'ProdIntelligence SaaS',
    billingType: 'monthly',
    monthlyPriceEur: 19.99,
    priceLabel: '19,99 €',
    billingSublabel: 'al mese · Modulo D',
    summary:
      'Accesso diretto alla piattaforma prompt-to-software in abbonamento mensile, con disdetta in qualsiasi momento e conformità Data Act.',
    features: [
      'Generazione architettura e codice da prompt in italiano',
      'Modelli linguistici avanzati con limiti trasparenti',
      'Aggiornamenti continui e portabilità dati CSV/JSON/SQL',
      'Disattivazione rinnovo automatico in ogni momento senza penali',
    ],
    ctaLabel: 'Attiva a 19,99 €/mese',
  },
  {
    id: 'prodintelligence-buyout',
    name: 'Una Tantum & Cessione',
    billingType: 'onetime',
    monthlyPriceEur: null,
    priceLabel: 'Una tantum',
    billingSublabel: 'Modulo B / C · Opzione 1 o 2',
    summary:
      'Acquisto diretto del software, licenza perpetua oppure sviluppo su misura con cessione integrale del codice sorgente (Opzione 1).',
    features: [
      'Consegna codice sorgente e istruzioni di installazione (Opzione 1)',
      'Collaudo formale entro 10 giorni lavorativi e garanzia 90 giorni',
      'Componenti open source dichiarati con relative licenze',
      'Zero canoni ricorrenti obbligatori dopo la consegna',
    ],
    ctaLabel: 'Richiedi preventivo una tantum',
  },
  {
    id: 'custom-b2b',
    name: 'Soluzioni Integrate & SLA',
    billingType: 'custom',
    monthlyPriceEur: null,
    priceLabel: 'Su misura',
    billingSublabel: 'B2B & B2C · Moduli A–L',
    summary:
      'Scegli tra le 9 aree di servizio con preventivo trasparente (Allegato 4), pacchetti di assistenza SLA 99,5% e consulenza oraria.',
    features: [
      'Preventivo completo di incluso/escluso, tempi e IVA',
      'Copertura DPA (art. 28 GDPR), SLA P1–P4 e AI Act integrati',
      'Tutele B2C (recesso 14 gg D.Lgs. 206/2005) per i clienti privati',
      'Un solo partner dall’analisi alla manutenzione',
    ],
    ctaLabel: 'Configura preventivo (9 aree)',
  },
];

export const COMMERCIAL_MODELS = [
  {
    id: 'una-tantum',
    title: 'Una tantum',
    items: [
      'Vendita di software',
      'Licenza software (perpetua)',
      'Sviluppo su preventivo (30 / 40 / 30%)',
      'Progetti pagati per fasi (milestone)',
    ],
  },
  {
    id: 'ricorrente',
    title: 'Ricorrente',
    items: [
      'Abbonamento mensile (es. 19,99 €)',
      'Abbonamento annuale (avviso -30 gg)',
      'Pacchetti di assistenza e SLA',
      'Canoni hosting e servizi esterni',
    ],
  },
  {
    id: 'su-richiesta',
    title: 'Su richiesta',
    items: [
      'Consulenza a tariffa oraria/giornaliera',
      'Servizi aggiuntivi documentati',
      'Personalizzazioni e change request',
      'Valutazione modifiche in 5 gg lavorativi',
    ],
  },
];

export const QUOTE_TRANSPARENCY_ITEMS = [
  'Servizio e funzionalità',
  'Incluso / escluso',
  'Tempi stimati e milestone',
  'Prezzo e IVA (DPR 633/1972)',
  'Modalità di pagamento',
  'Costi ricorrenti (API, hosting)',
  'Assistenza e SLA',
  'Modalità di consegna e collaudo',
];

export const TARGET_AUDIENCES = {
  b2c: {
    label: 'B2C · Privati',
    summary:
      'Condizioni dedicate per persone fisiche che agiscono al di fuori dell’attività professionale, con tutte le tutele inderogabili del Codice del consumo (D.Lgs. 206/2005).',
    highlights: [
      'Diritto di recesso entro 14 giorni e pulsante di recesso online (art. 54-bis)',
      'Garanzia legale di conformità: 2 anni (una tantum) o intera durata (SaaS)',
      'Foro competente del luogo di residenza o domicilio del consumatore',
    ],
  },
  b2b: {
    label: 'B2B · Professionisti e Imprese',
    summary:
      'Struttura contrattuale modulare dedicata a realtà produttive e professionali che richiedono chiarezza su proprietà intellettuale, SLA, DPA e pagamenti SDI.',
    segments: [
      'Liberi professionisti',
      'Partite IVA',
      'Ditte individuali',
      'Startup',
      'Piccole e medie imprese',
      'Attività commerciali',
      'Aziende strutturate',
      'Associazioni e organizzazioni',
    ],
  },
};

export const CONTRACT_MODULES: ContractModuleItem[] = [
  {
    code: 'A',
    title: 'Contratto quadro di fornitura',
    scope: 'Parte I · Artt. 1–28',
    summary:
      'Regola quadro biennale rinnovabile che disciplina ordini, consegna, collaudo (10 giorni lavorativi), riservatezza (3 anni) e legge italiana.',
    keyRules: [
      'Nessun obbligo di acquisto fino all’accettazione scritta di un Preventivo',
      'Firma elettronica avanzata, qualificata o digitale valida ai sensi eIDAS',
      'Restituzione dati in CSV, JSON o SQL entro 30 giorni dalla cessazione',
    ],
  },
  {
    code: 'B',
    title: 'Sviluppo software su misura',
    scope: 'Parte II · Modulo B',
    summary:
      'Appalto di servizi / contratto d’opera articolato in 7 fasi: analisi, progettazione, sviluppo, test, collaudo, messa in produzione e garanzia 90 giorni.',
    keyRules: [
      'Change request valutate entro 5 giorni lavorativi prima di ogni modifica',
      'Fatturazione digitale con chiara distinzione rispetto a intermediari SDI terzi',
      'Consegna codice sorgente e guida installazione se scelta l’Opzione 1',
    ],
  },
  {
    code: 'C',
    title: 'Licenza e concessione d’uso',
    scope: 'Parte II · Modulo C',
    summary:
      'Licenza perpetua (correttivi 12 mesi inclusi) o a tempo (12 mesi rinnovabili con aggiornamenti inclusi), per uso interno su postazioni definite.',
    keyRules: [
      'Licenza non esclusiva e non trasferibile senza consenso scritto',
      'Rispetto degli artt. 64-ter e 64-quater L. 633/1941',
      'Alla scadenza della licenza a tempo i dati restano esportabili dal Cliente',
    ],
  },
  {
    code: 'D',
    title: 'SaaS e abbonamento',
    scope: 'Parte II · Modulo D',
    summary:
      'Fornitura cloud mensile o annuale senza consegna codice, con disdetta semplice, promemoria rinnovo -30 giorni e switching conforme al Data Act.',
    keyRules: [
      'Transizione guidata di 30 giorni verso altro fornitore (Capo VI Data Act)',
      'Sospensione per mancato pagamento non cancella i dati per almeno 30 giorni',
      'Preavviso di 30 giorni per variazioni sostanziali con diritto di recesso gratuito',
    ],
  },
  {
    code: 'E',
    title: 'Chatbot e soluzioni AI',
    scope: 'Parte II · Modulo E',
    summary:
      'Disciplina specifica per chatbot, RAG e LLM di terze parti: supervisione umana obbligatoria, privacy conversazioni, limiti spesa API e AI Act.',
    keyRules: [
      'Dati e output appartengono al Cliente; esclusione dall’addestramento API',
      'Avviso automatico al raggiungimento dell’80% del tetto di spesa mensile',
      'Informativa chiara agli utenti ai sensi dell’art. 50 Reg. UE 2024/1689',
    ],
  },
  {
    code: 'F',
    title: 'Siti web ed e-commerce',
    scope: 'Parte II · Modulo F',
    summary:
      'Realizzazione siti aziendali, portali ed e-commerce con dominio intestato al Cliente, banner cookie conforme al Garante e recesso online art. 54-bis.',
    keyRules: [
      'Gateway di pagamento certificati: ProdWare non tratta dati delle carte',
      'Predisposizione spazi per informazioni legali obbligatorie (D.Lgs. 70/2003)',
      'Supporto accessibilità D.Lgs. 82/2022 su richiesta nel Preventivo',
    ],
  },
  {
    code: 'G',
    title: 'Consulenza informatica',
    scope: 'Parte II · Modulo G',
    summary:
      'Obbligazione di mezzi per analisi processi, selezione software, infrastrutture e supporto AI a tariffa oraria, giornaliera o a corpo.',
    keyRules: [
      'Rendicontazione mensile delle ore svolte',
      'Uso eventuale di AI solo come supporto ad attività prevalentemente umana (L. 132/2025)',
      'Dichiarazione di indipendenza e di eventuali commissioni da terzi',
    ],
  },
  {
    code: 'H',
    title: 'Assistenza e manutenzione',
    scope: 'Parte II · Modulo H',
    summary:
      'Interventi correttivi, adeguativi e preventivi inclusi nel canone secondo il monte ore; evolutivi e straordinari su preventivo o a tariffa.',
    keyRules: [
      'Accesso remoto autorizzato esclusivamente con credenziali dedicate tracciate',
      'Durata annuale con disdetta a 30 giorni',
      'Manutenzione evolutiva e straordinaria sempre concordate chiaramente',
    ],
  },
  {
    code: 'I',
    title: 'Trattamento dati (DPA)',
    scope: 'Allegato 1 · Art. 28 GDPR',
    summary:
      'Accordo sul trattamento dati personali per hosting, gestionali e chatbot: misure art. 32 GDPR, cifratura TLS, MFA e notifica violazioni entro 48 ore.',
    keyRules: [
      'Il Cliente resta Titolare del trattamento; ProdWare agisce da Responsabile',
      'Elenco sub-responsabili trasparente e trasferimenti extra-SEE solo con garanzie',
      'Cancellazione o restituzione integrale dei dati al termine del servizio',
    ],
  },
  {
    code: 'J',
    title: 'Livelli di servizio (SLA)',
    scope: 'Allegato 2 · Disponibilità 99,5%',
    summary:
      'Livelli di disponibilità garantita al 99,5% mensile per SaaS/hosting, matrice priorità P1–P4, backup giornalieri e crediti di servizio fino al 20% (max 30%).',
    keyRules: [
      'P1 Critica presa in carico entro 4h lavorative, risoluzione in 1 giorno',
      'Backup giornalieri conservati 30 giorni con RTO 24h e RPO 24h',
      'Recesso senza penali se disponibilità inferiore al 95% per due mesi consecutivi',
    ],
  },
  {
    code: 'K',
    title: 'Condizioni generali di vendita',
    scope: 'Parte III · Artt. K1–K7',
    summary:
      'Regole per vendite online e tutele inderogabili per i consumatori: informazioni precontrattuali, pulsante ordine vincolante, recesso 14 gg e ADR.',
    keyRules: [
      'Conferma contrattuale inviata su supporto durevole PDF',
      'Disattivazione immediata delle limitazioni B2B incompatibili col Codice del consumo',
      'Modulo tipo di recesso allegato e recesso online diretto',
    ],
  },
  {
    code: 'L',
    title: 'Informativa privacy e cookie',
    scope: 'Allegato 3 · GDPR & Garante',
    summary:
      'Informativa art. 13 GDPR, gestione consenso granulare cookie (art. 122 D.Lgs. 196/2003) e avviso dedicato per gli utenti finali di chatbot AI.',
    keyRules: [
      'Conservazione dati contabili 10 anni; preventivi non accettati 12 mesi',
      'Nessun cookie analitico/profilazione prima del consenso esplicito',
      'Possibilità per l’utente finale del chatbot di richiedere un operatore umano',
    ],
  },
];

export const SLA_MATRIX: SlaRow[] = [
  {
    priority: 'P1 — Critica',
    definition: 'Servizio non disponibile o perdita di dati',
    responseTime: '4 ore lavorative',
    resolutionTime: '1 giorno lavorativo',
  },
  {
    priority: 'P2 — Alta',
    definition: 'Funzione essenziale bloccata, senza alternativa',
    responseTime: '8 ore lavorative',
    resolutionTime: '3 giorni lavorativi',
  },
  {
    priority: 'P3 — Media',
    definition: 'Funzione non essenziale difettosa o con alternativa',
    responseTime: '2 giorni lavorativi',
    resolutionTime: '10 giorni lavorativi',
  },
  {
    priority: 'P4 — Bassa',
    definition: 'Richiesta di informazioni o difetto estetico',
    responseTime: '3 giorni lavorativi',
    resolutionTime: 'Prossimo rilascio',
  },
];

export const IP_OWNERSHIP_RULES = [
  {
    title: 'Software su commissione',
    description:
      'Titolarità e licenze stabilite espressamente nel preventivo tra Opzione 1 (Cessione al saldo integrale con consegna codice) e Opzione 2 (Licenza d’uso).',
  },
  {
    title: 'Componenti preesistenti ProdWare',
    description:
      'Librerie, architetture, template, configurazioni, prompt e know-how restano di ProdWare; il cliente ottiene una licenza d’uso perpetua limitata al Deliverable.',
  },
  {
    title: 'Software open source',
    description:
      'Componenti (es. MIT, Apache 2.0, GPL) dichiarati con le rispettive licenze; nessun componente copyleft che imponga pubblicazione senza previo accordo.',
  },
  {
    title: 'Componenti di terze parti',
    description:
      'API, modelli AI, hosting e gateway restano soggetti ai termini dei rispettivi fornitori, indicati separatamente nel preventivo e nel DPA.',
  },
];

export const REGULATORY_FRAMEWORK: RegulatoryCategory[] = [
  {
    title: 'Contratti e consumatori',
    laws: [
      'Codice civile',
      'Codice del consumo – D.Lgs. 206/2005',
      'Commercio elettronico – D.Lgs. 70/2003',
      'Ritardi di pagamento – D.Lgs. 231/2002',
      'IVA – DPR 633/1972',
    ],
  },
  {
    title: 'Dati e privacy',
    laws: [
      'GDPR – Reg. UE 2016/679',
      'Codice Privacy – D.Lgs. 196/2003',
      'Data Act – Reg. UE 2023/2854',
      'Contenuti digitali – Dir. UE 2019/770',
    ],
  },
  {
    title: 'Proprietà intellettuale',
    laws: [
      "Diritto d'autore – L. 633/1941 (mod. L. 132/2025)",
      'Proprietà industriale – D.Lgs. 30/2005',
    ],
  },
  {
    title: 'Tecnologia e sicurezza',
    laws: [
      'AI Act – Reg. UE 2024/1689',
      'eIDAS – Reg. UE 910/2014',
      'NIS2 – D.Lgs. 138/2024',
      'DSA – Reg. UE 2022/2065',
    ],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Daniele Cetina',
    role: 'CEO · Fondatore',
    focus:
      'Strategia commerciale, direzione generale, nuove opportunità di mercato, supervisione dei progetti e crescita del marchio.',
  },
  {
    name: 'Lucas Quixada Pinheiro',
    role: 'Manager',
    focus:
      'Coordinamento operativo e organizzativo: progetti, scadenze, monitoraggio delle attività e supporto alla direzione.',
  },
  {
    name: 'Demetrio Toscano',
    role: 'Designer',
    focus:
      'Attività organizzative e progettuali, identità aziendale. Ha realizzato il logo di ProdWare.',
  },
  {
    name: 'Dott. Alessandro Caracciolo',
    role: 'Legale',
    focus: 'Collabora alle iniziative progettuali e allo sviluppo delle attività di ProdWare.',
  },
  {
    name: 'Dott. Andrea Caracciolo',
    role: 'Segretario',
    focus: 'Collabora alle attività operative e progettuali.',
  },
];
