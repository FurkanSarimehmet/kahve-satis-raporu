import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { openDb } from './db.js';

// Her sorunun doğru cevabı SQL'den hesaplanır, asistanın cevabıyla karşılaştırılır.
export function evaluate(db, questions, answers) {
  return questions.map(q => {
    const expected = Object.values(db.prepare(q.sql).get())[0];
    const given = answers[q.id];
    const ok = typeof expected === 'number'
      ? Math.abs(Number(given) - expected) < 0.01
      : String(given ?? '').trim().toLocaleLowerCase('tr') === expected.toLocaleLowerCase('tr');
    return { soru: q.question, beklenen: expected, verilen: given ?? 'cevap yok', sonuc: ok ? 'doğru' : 'YANLIŞ' };
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const read = path => JSON.parse(readFileSync(path, 'utf8'));
  const results = evaluate(openDb(), read('eval/questions.json'), read(process.argv[2] ?? 'eval/answers.example.json'));
  console.table(results);
  console.log(`${results.filter(r => r.sonuc === 'doğru').length} / ${results.length} doğru`);
}
