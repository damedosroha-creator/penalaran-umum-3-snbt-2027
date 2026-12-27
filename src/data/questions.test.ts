import test from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_QUESTIONS, TOTAL_QUESTIONS } from './questions';
import { SLIDE_MOTIVATIONS } from './motivations';

test('Question bank has exactly 30 ordered questions matching PDF', () => {
  assert.equal(TOTAL_QUESTIONS, 30);
  assert.equal(QUIZ_QUESTIONS.length, 30);
  QUIZ_QUESTIONS.forEach((q, idx) => {
    assert.equal(q.id, idx + 1);
    assert.equal(q.options.length, 5);
    assert.deepEqual(
      q.options.map((o) => o.key),
      ['A', 'B', 'C', 'D', 'E']
    );
    assert.ok(['A', 'B', 'C', 'D', 'E'].includes(q.correctAnswer));
    assert.ok(q.formal.analisisStimulus.length > 20);
    assert.ok(q.quick.trikCepat.length > 15);
    assert.ok(q.spokenStimulus.length > 10);
  });
});

test('Stimulus types match exact PDF positions', () => {
  const byId = new Map(QUIZ_QUESTIONS.map((q) => [q.id, q]));
  assert.equal(byId.get(4)?.stimulus.type, 'table-bs');
  assert.equal(byId.get(14)?.stimulus.type, 'numbered-list');
  assert.equal(byId.get(15)?.stimulus.type, 'artificial-language');
  assert.equal(byId.get(17)?.stimulus.type, 'numbered-list');
  assert.equal(byId.get(21)?.stimulus.type, 'grouped-bar');
  assert.equal(byId.get(22)?.stimulus.type, 'scatter-plot');
  assert.equal(byId.get(23)?.stimulus.type, 'data-table');
  assert.equal(byId.get(24)?.stimulus.type, 'multi-line');
});

test('Every slide has a unique motivational quote pair', () => {
  const keys = ['cover', ...Array.from({ length: 30 }, (_, i) => `q${i + 1}`), 'results'];
  const seenHeaders = new Set<string>();
  const seenFooters = new Set<string>();

  for (const key of keys) {
    const pair = SLIDE_MOTIVATIONS[key];
    assert.ok(pair, `Missing motivation for ${key}`);
    assert.ok(!seenHeaders.has(pair.header), `Duplicate header on ${key}`);
    assert.ok(!seenFooters.has(pair.footer), `Duplicate footer on ${key}`);
    seenHeaders.add(pair.header);
    seenFooters.add(pair.footer);
  }
});

test('Quantitative answers verify mathematically', () => {
  // Q21: highest profit percentage on grouped bar chart
  const q21 = QUIZ_QUESTIONS[20];
  assert.equal(q21.stimulus.type, 'grouped-bar');
  if (q21.stimulus.type === 'grouped-bar') {
    const pcts = q21.stimulus.categories.map(
      (c) => ((c.seriesB - c.seriesA) / c.seriesA) * 100
    );
    const maxIdx = pcts.indexOf(Math.max(...pcts));
    assert.equal(maxIdx, 1); // Tahun ke-2 = 80%
    assert.equal(q21.correctAnswer, 'B');
  }

  // Q22: fastest speed on scatter plot (distance / time)
  const q22 = QUIZ_QUESTIONS[21];
  assert.equal(q22.stimulus.type, 'scatter-plot');
  if (q22.stimulus.type === 'scatter-plot') {
    const speeds = q22.stimulus.points.map((p) => p.y / p.x);
    const maxIdx = speeds.indexOf(Math.max(...speeds));
    assert.equal(q22.stimulus.points[maxIdx].label, 'D');
    assert.equal(q22.correctAnswer, 'D');
  }

  // Q24: highest daily sum on multi-line chart
  const q24 = QUIZ_QUESTIONS[23];
  assert.equal(q24.stimulus.type, 'multi-line');
  if (q24.stimulus.type === 'multi-line') {
    const stim = q24.stimulus;
    const totals = stim.xLabels.map((_, i) =>
      stim.series.reduce((sum, s) => sum + s.values[i], 0)
    );
    assert.deepEqual(totals, [38, 39, 40, 42, 41]);
    assert.equal(q24.correctAnswer, 'D');
  }

  // Q26: knapsack optimization with Rp145.000
  let bestQty = 0;
  for (let b = 0; b <= 3; b++) {
    for (let s = 0; s <= 6; s++) {
      const cost = b * 48 + s * 26;
      if (cost <= 145) {
        const u = Math.floor((145 - cost) / 3);
        bestQty = Math.max(bestQty, b * 20 + s * 12 + u);
      }
    }
  }
  assert.equal(bestQty, 65);
  assert.equal(QUIZ_QUESTIONS[25].correctAnswer, 'E');

  // Q28: backwards fraction check (D=120 -> remaining=48)
  const total = 120;
  const rem1 = total - total / 4;
  const rem2 = rem1 - ((2 / 5) * rem1 + 6);
  assert.equal(rem2, 48);
  assert.equal(QUIZ_QUESTIONS[27].correctAnswer, 'D');

  // Q29: strictly smaller than 0.84 * 5/12 = 0.35
  const ref = 0.84 * (5 / 12);
  const vals = [
    0.42 * (10 / 12),
    0.28 * (15 / 12),
    0.84 * (11 / 24),
    0.56 * (9 / 16),
    0.21 * (20 / 12),
  ];
  const smallerIndices = vals
    .map((v, i) => (v < ref - 1e-9 ? i : -1))
    .filter((i) => i !== -1);
  assert.deepEqual(smallerIndices, [3]); // D only
  assert.equal(QUIZ_QUESTIONS[28].correctAnswer, 'D');

  // Q30: alternating *5, -6, *4, -5, *3, -4, *2
  const seq = [4];
  seq.push(seq[0] * 5);
  seq.push(seq[1] - 6);
  seq.push(seq[2] * 4);
  seq.push(seq[3] - 5);
  seq.push(seq[4] * 3);
  seq.push(seq[5] - 4);
  seq.push(seq[6] * 2);
  assert.deepEqual(seq, [4, 20, 14, 56, 51, 153, 149, 298]);
  assert.equal(QUIZ_QUESTIONS[29].correctAnswer, 'C');
});
