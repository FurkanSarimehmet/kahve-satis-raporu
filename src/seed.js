import { rmSync } from 'node:fs';
import { createDb } from './db.js';
import { fillSampleData } from './sampleData.js';

rmSync('sales.db', { force: true });
const db = createDb('sales.db');
fillSampleData(db);
console.log(`${db.prepare('SELECT COUNT(*) AS n FROM sales').get().n} satır yazıldı: sales.db`);
