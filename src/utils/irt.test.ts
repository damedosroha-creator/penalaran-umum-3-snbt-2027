import test from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTIONS } from '../data/questions';
import type { OptionKey } from '../types/quiz';
import {
  calculateIrtReport,
  estimateThetaMAP,
  irt3PLProbability,
  thetaToIrtScore,
} from './irt';

test('3PL probability respects guessing floor and ceiling', () => {
  const pLow = irt3PLProbability(-10, 1.5, 1.0, 0.2);
  const pHigh = irt3PLProbability(10, 1.5, 1.0, 0.2);
  assert.ok(pLow >= 0.2 && pLow < 0.201);
  assert.ok(pHigh > 0.999 && pHigh <= 1.0);
});

test('IRT score is always clamped strictly within 200 to 800', () => {
  assert.equal(thetaToIrtScore(-10), 200);
  assert.equal(thetaToIrtScore(10), 800);
  assert.equal(thetaToIrtScore(0), 500);
});

test('All wrong scores near floor, all right scores near ceiling', () => {
  const emptyAnswers: Record<number, OptionKey> = {};
  const allCorrectAnswers: Record<number, OptionKey> = {};
  for (const q of QUIZ_QUESTIONS) {
    allCorrectAnswers[q.id] = q.correctAnswer;
  }

  const lowReport = calculateIrtReport(QUIZ_QUESTIONS, emptyAnswers);
  const highReport = calculateIrtReport(QUIZ_QUESTIONS, allCorrectAnswers);

  assert.ok(lowReport.irtScore >= 200 && lowReport.irtScore < 360);
  assert.ok(highReport.irtScore > 680 && highReport.irtScore <= 800);
  assert.equal(lowReport.unansweredCount, 30);
  assert.equal(highReport.correctCount, 30);
  assert.equal(highReport.wrongCount, 0);
});

test('IRT 3PL penalizes Guttman-inverted guessing pattern and increases strictly with mastery', () => {
  const sortedByDifficulty = [...QUIZ_QUESTIONS].sort((a, b) => a.irt.b - b.irt.b);
  const easyOnly: Record<number, OptionKey> = {};
  const hardOnly: Record<number, OptionKey> = {};
  const easyPlusFiveHard: Record<number, OptionKey> = {};

  for (const q of sortedByDifficulty.slice(0, 10)) {
    easyOnly[q.id] = q.correctAnswer;
    easyPlusFiveHard[q.id] = q.correctAnswer;
  }
  for (const q of sortedByDifficulty.slice(-10)) {
    hardOnly[q.id] = q.correctAnswer;
  }
  for (const q of sortedByDifficulty.slice(-5)) {
    easyPlusFiveHard[q.id] = q.correctAnswer;
  }

  const thetaEasy = estimateThetaMAP(QUIZ_QUESTIONS, easyOnly);
  const thetaHard = estimateThetaMAP(QUIZ_QUESTIONS, hardOnly);
  const thetaMore = estimateThetaMAP(QUIZ_QUESTIONS, easyPlusFiveHard);

  // Under 3PL with c=0.20, solving ONLY the 10 hardest while missing all 20 easiest looks like guessing
  assert.ok(thetaEasy > thetaHard);
  // Solving more items above baseline strictly raises ability estimate
  assert.ok(thetaMore > thetaEasy);
});

test('Under 2PL limit (c=0), higher-discrimination correct pattern yields higher theta', () => {
  const twoPlItems = QUIZ_QUESTIONS.map((q) => ({
    ...q,
    irt: { ...q.irt, c: 0 },
  }));
  const sortedByA = [...twoPlItems].sort((a, b) => a.irt.a - b.irt.a);
  const lowA: Record<number, OptionKey> = {};
  const highA: Record<number, OptionKey> = {};
  for (const q of sortedByA.slice(0, 10)) lowA[q.id] = q.correctAnswer;
  for (const q of sortedByA.slice(-10)) highA[q.id] = q.correctAnswer;

  assert.ok(
    estimateThetaMAP(twoPlItems, highA) > estimateThetaMAP(twoPlItems, lowA)
  );
});
