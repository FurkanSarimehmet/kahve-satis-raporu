import { addDays } from './sampleData.js';
import { shopsWithoutData, duplicateSales } from './checks.js';

export function dailySummary(db, date) {
  const shops = db.prepare(`
    SELECT shop_name, revenue, items
    FROM daily_totals
    WHERE sale_date = ?
    ORDER BY revenue DESC
  `).all(date).map(r => ({ ...r }));

  const total = revenueOn(db, date);
  const lastWeek = revenueOn(db, addDays(date, -7));

  return {
    date,
    total,
    changePercent: lastWeek ? Math.round((total / lastWeek - 1) * 1000) / 10 : null,
    shops,
    warnings: {
      missing: shopsWithoutData(db, date),
      duplicates: duplicateSales(db).length
    }
  };
}

function revenueOn(db, date) {
  return db.prepare(`
    SELECT COALESCE(SUM(revenue), 0) AS total FROM daily_totals WHERE sale_date = ?
  `).get(date).total;
}

// Yapay zekâ modeline gidecek metin. İçinde yalnızca toplamlar var, müşteri verisi yok.
export function buildPrompt(summary) {
  return [
    'Aşağıdaki günlük satış verisini üç kısa cümleyle özetle.',
    'Yalnızca verideki sayıları kullan. Bir bilgi yoksa "veride yok" yaz.',
    'warnings.missing içindeki dükkânların verisi eksik, bunu mutlaka belirt.',
    '',
    JSON.stringify(summary, null, 2)
  ].join('\n');
}
