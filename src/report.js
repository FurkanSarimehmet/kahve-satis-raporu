import { openDb } from './db.js';
import { dailySummary, buildPrompt } from './summary.js';

const date = process.argv[2] ?? '2026-11-30';
const summary = dailySummary(openDb(), date);

console.log(`${summary.date} satış özeti`);
console.log(`Toplam: ${summary.total} TL (geçen haftanın aynı gününe göre %${summary.changePercent})`);
console.table(summary.shops);
if (summary.warnings.missing.length) console.log('Veri gelmedi:', summary.warnings.missing.join(', '));
if (summary.warnings.duplicates) console.log('Tekrar aktarılan satış:', summary.warnings.duplicates);
if (process.argv.includes('--prompt')) console.log('\n' + buildPrompt(summary));
