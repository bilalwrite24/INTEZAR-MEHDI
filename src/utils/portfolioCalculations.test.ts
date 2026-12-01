import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSliverMetrics,
  predictStockoutRisk,
  simulatePortfolioPaths,
  validateContactForm,
  buildMailtoHref,
  validateChatPayload,
} from './portfolioCalculations';

test('calculateSliverMetrics computes accurate mean, CV%, grain deviation, and Optimal status', () => {
  const result = calculateSliverMetrics([60.0, 60.2, 59.8, 60.1, 59.9], 60);
  assert.equal(result.count, 5);
  assert.equal(result.averageWeight, 60);
  assert.equal(result.qualityStatus, 'Optimal');
  assert.ok(result.cvPercent < 0.5);
});

test('calculateSliverMetrics flags high variance samples as Out of Spec', () => {
  const result = calculateSliverMetrics([55, 65, 58, 64], 60);
  assert.equal(result.qualityStatus, 'Out of Spec');
  assert.ok(result.cvPercent > 2.5);
});

test('predictStockoutRisk classifies low inventory relative to lead time as High risk', () => {
  const highRisk = predictStockoutRisk({
    currentStock: 80,
    dailyDemand: 30,
    leadTimeDays: 5,
    demandVolatility: 25,
  });
  assert.equal(highRisk.riskLevel, 'High');
  assert.ok(highRisk.riskProbability >= 60);

  const lowRisk = predictStockoutRisk({
    currentStock: 600,
    dailyDemand: 30,
    leadTimeDays: 5,
    demandVolatility: 10,
  });
  assert.equal(lowRisk.riskLevel, 'Low');
  assert.ok(lowRisk.riskProbability < 30);
});

test('simulatePortfolioPaths generates analytical projection bands over time', () => {
  const sim = simulatePortfolioPaths({
    initialValue: 10000,
    expectedReturnPercent: 10,
    volatilityPercent: 15,
    years: 5,
  });
  assert.equal(sim.points.length, 6);
  assert.equal(sim.points[0].expected, 10000);
  assert.ok(sim.finalExpected > 10000);
  assert.ok(sim.points[5].upperBand > sim.points[5].lowerBand);
});

test('validateContactForm rejects invalid inputs and accepts valid submissions', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Bilal Ahmad',
    email: 'bilal@example.com',
    subject: 'Data Analytics Collaboration',
    message: 'Interested in discussing your textile monitoring system.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});

  const mailto = buildMailtoHref({
    name: 'Bilal Ahmad',
    email: 'bilal@example.com',
    subject: 'Collaboration',
    message: 'Hello Intezar!',
  });
  assert.ok(mailto.startsWith('mailto:ims558429@gmail.com?subject=Collaboration'));
});

test('validateChatPayload validates chat messages and sanitizes history', () => {
  const empty = validateChatPayload({ message: '   ' });
  assert.equal(empty.isValid, false);

  const tooLong = validateChatPayload({ message: 'x'.repeat(1001) });
  assert.equal(tooLong.isValid, false);

  const valid = validateChatPayload({
    message: 'Tell me about Intezar Mehdi',
    history: [
      { role: 'user', text: 'Hi' },
      { role: 'invalid', text: 'skip' },
      { role: 'model', text: 'Hello! How can I help?' },
    ],
  });
  assert.equal(valid.isValid, true);
  assert.equal(valid.history.length, 2);
});
