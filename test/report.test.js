import test from 'node:test';
import assert from 'node:assert/strict';
import { createDb } from '../src/db.js';
import { dailySummary, buildPrompt } from '../src/summary.js';
import { shopsWithoutData, duplicateSales } from '../src/checks.js';
import { evaluate } from '../src/evaluate.js';

// Her test elle hesaplanabilecek kadar küçük bir veriyle başlar.
function smallDb() {
  const db = createDb(':memory:');
  db.exec(`
    INSERT INTO shops VALUES (1, 'Merkez'), (2, 'Sahil');
    INSERT INTO sales VALUES
      (1, 1, '2026-11-01', 'Latte',  1, 100, '05321112233'),
      (2, 1, '2026-11-08', 'Latte',  2, 200, '05321112233'),
      (3, 1, '2026-11-08', 'Latte', -1, -50, '05321112233'),
      (2, 1, '2026-11-08', 'Latte',  2, 200, '05321112233');
  `);
  return db;
}

test('iade düşülür, tekrar aktarılan satış bir kez sayılır', () => {
  assert.equal(dailySummary(smallDb(), '2026-11-08').total, 150);
});

test('geçen haftanın aynı gününe göre değişim hesaplanır', () => {
  assert.equal(dailySummary(smallDb(), '2026-11-08').changePercent, 50);
});

test('geçen hafta satış yoksa değişim boş kalır', () => {
  assert.equal(dailySummary(smallDb(), '2026-11-01').changePercent, null);
});

test('verisi gelmeyen dükkân bulunur', () => {
  assert.deepEqual(shopsWithoutData(smallDb(), '2026-11-08'), ['Sahil']);
});

test('tekrar aktarılan satış bulunur', () => {
  assert.deepEqual(duplicateSales(smallDb()), [{ sale_id: 2, times: 2 }]);
});

test('modele giden metinde telefon numarası yok', () => {
  const prompt = buildPrompt(dailySummary(smallDb(), '2026-11-08'));
  assert.ok(!prompt.includes('05321112233'));
});

test('asistanın yanlış ve eksik cevabı yakalanır', () => {
  const questions = [
    { id: 1, question: 'Toplam?', sql: "SELECT SUM(revenue) FROM daily_totals WHERE sale_date = '2026-11-08'" },
    { id: 2, question: 'Dükkân?', sql: "SELECT shop_name FROM daily_totals WHERE sale_date = '2026-11-08'" },
    { id: 3, question: 'Adet?', sql: "SELECT SUM(items) FROM daily_totals WHERE sale_date = '2026-11-08'" }
  ];
  const results = evaluate(smallDb(), questions, { 1: 350, 2: ' merkez ' });
  assert.deepEqual(results.map(r => r.sonuc), ['YANLIŞ', 'doğru', 'YANLIŞ']);
});
