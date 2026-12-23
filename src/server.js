import http from 'node:http';
import { openDb } from './db.js';
import { dailySummary } from './summary.js';

const db = openDb();
const port = process.env.PORT ?? 3000;

// GET /summary?date=2026-11-30
http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const date = url.searchParams.get('date') ?? '';

  if (url.pathname !== '/summary') return send(res, 404, { error: 'Böyle bir adres yok' });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return send(res, 400, { error: 'date=YYYY-MM-DD gerekli' });
  send(res, 200, dailySummary(db, date));
}).listen(port, () => console.log(`http://localhost:${port}/summary?date=2026-11-30`));

function send(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body, null, 2));
}
