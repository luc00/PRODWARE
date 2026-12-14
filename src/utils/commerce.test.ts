import test from 'node:test';
import assert from 'node:assert/strict';
import { OFFER_PLANS } from '../data/prodwareData';
import {
  calculateOrderTotals,
  formatEur,
  generateOrderReference,
  getApplicableContractModules,
  synthesizeBlueprintFromPrompt,
  validateOrderForm,
} from './commerce';

test('formatEur formats Euro values with Italian comma separator', () => {
  assert.equal(formatEur(19.99), '19,99 €');
  assert.equal(formatEur(24.39), '24,39 €');
});

test('calculateOrderTotals computes monthly subscription and VAT accurately', () => {
  const monthlyPlan = OFFER_PLANS.find((p) => p.id === 'prodintelligence-monthly')!;
  const oneMonth = calculateOrderTotals(monthlyPlan, 1);
  assert.equal(oneMonth.isFixedPrice, true);
  assert.equal(oneMonth.netEur, 19.99);
  assert.equal(oneMonth.vatEur, 4.4);
  assert.equal(oneMonth.grossEur, 24.39);
  assert.equal(oneMonth.formattedNet, '19,99 €');
});

test('validateOrderForm distinguishes B2B company requirement vs B2C individual', () => {
  const b2bMissing = validateOrderForm({
    customerType: 'b2b',
    planId: 'custom-b2b',
    ipOption: 'cessione',
    fullName: 'Marco Bellini',
    companyName: '',
    email: 'm.bellini@officinebellini.it',
    vatOrTaxCode: '',
    selectedServices: [],
    notes: '',
    acceptedTerms: true,
    monthsCount: 1,
  });
  assert.ok(b2bMissing.companyName);
  assert.ok(b2bMissing.selectedServices);

  const b2cValid = validateOrderForm({
    customerType: 'b2c',
    planId: 'prodintelligence-monthly',
    ipOption: 'licenza',
    fullName: 'Giulia Conti',
    companyName: '',
    email: 'giulia.conti@example.it',
    vatOrTaxCode: '',
    selectedServices: [],
    notes: '',
    acceptedTerms: true,
    monthsCount: 1,
  });
  assert.deepEqual(b2cValid, {});
});

test('getApplicableContractModules maps selected services and consumer protection accurately', () => {
  const b2bAi = getApplicableContractModules('custom-b2b', 'b2b', ['ai-solutions', 'support-maintenance']);
  assert.ok(b2bAi.includes('E (AI)'));
  assert.ok(b2bAi.includes('H (Assistenza)'));
  assert.ok(b2bAi.includes('J (SLA)'));
  assert.ok(!b2bAi.includes('K (Tutela Consumatori D.Lgs. 206/2005)'));

  const b2cSaas = getApplicableContractModules('prodintelligence-monthly', 'b2c', []);
  assert.ok(b2cSaas.includes('D (SaaS)'));
  assert.ok(b2cSaas.includes('Contratto ProdIntelligence (Art. 1–16)'));
  assert.ok(b2cSaas.includes('K (Tutela Consumatori D.Lgs. 206/2005)'));

  const buyout = getApplicableContractModules('prodintelligence-buyout', 'b2b', []);
  assert.ok(buyout.includes('Allegato 3 ProdIntelligence (Acquisizione Autonoma > 100 €)'));
});

test('synthesizeBlueprintFromPrompt adapts architecture to prompt keywords', () => {
  const warehouse = synthesizeBlueprintFromPrompt('Gestione scorte e lotti di magazzino');
  assert.equal(warehouse.architectureTitle, 'Gestionale Inventario Multi-Sede');

  const custom = synthesizeBlueprintFromPrompt('Piattaforma prenotazioni clienti per studio medico');
  assert.equal(custom.architectureTitle, 'Applicativo Gestionale Su Misura');
  assert.ok(custom.dataModel.includes('Cliente'));
  assert.ok(custom.dataModel.includes('Prenotazione'));
});

test('generateOrderReference formats deterministic prefix per plan and customerType', () => {
  const refSaas = generateOrderReference(
    'prodintelligence-monthly',
    'b2b',
    new Date('2026-11-30T10:00:00Z')
  );
  assert.match(refSaas, /^PW-SAAS-2026-\d{5}$/);

  const refB2c = generateOrderReference(
    'custom-b2b',
    'b2c',
    new Date('2026-11-30T10:00:00Z')
  );
  assert.match(refB2c, /^PW-B2C-2026-\d{5}$/);
});
