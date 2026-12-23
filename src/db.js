import { DatabaseSync } from 'node:sqlite';
import { readFileSync, existsSync } from 'node:fs';

const schema = readFileSync(new URL('../sql/schema.sql', import.meta.url), 'utf8');

// Boş bir veritabanı oluşturur. Testler ':memory:' kullanır, dosya bırakmaz.
export function createDb(path) {
  const db = new DatabaseSync(path);
  db.exec(schema);
  return db;
}

export function openDb(path = 'sales.db') {
  if (!existsSync(path)) {
    console.error('Önce örnek veriyi oluştur: npm run seed');
    process.exit(1);
  }
  return new DatabaseSync(path);
}
