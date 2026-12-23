// O gün verisi hiç gelmeyen dükkânlar
export function shopsWithoutData(db, date) {
  return db.prepare(`
    SELECT h.shop_name
    FROM shops h
    LEFT JOIN sales s ON s.shop_id = h.shop_id AND s.sale_date = ?
    WHERE s.sale_id IS NULL
    ORDER BY h.shop_name
  `).all(date).map(r => r.shop_name);
}

// Birden fazla kez aktarılmış satışlar
export function duplicateSales(db) {
  return db.prepare(`
    SELECT sale_id, COUNT(*) AS times
    FROM sales
    GROUP BY sale_id
    HAVING COUNT(*) > 1
  `).all().map(r => ({ ...r }));
}
