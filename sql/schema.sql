CREATE TABLE shops (
  shop_id   INTEGER PRIMARY KEY,
  shop_name TEXT NOT NULL
);

CREATE TABLE sales (
  sale_id        INTEGER NOT NULL,   -- kasadan gelen numara, tekrar edebilir
  shop_id        INTEGER NOT NULL REFERENCES shops(shop_id),
  sale_date      TEXT    NOT NULL,   -- YYYY-MM-DD
  product        TEXT    NOT NULL,
  qty            INTEGER NOT NULL,   -- iade satırında eksi
  amount         REAL    NOT NULL,
  customer_phone TEXT
);

-- Aynı satış iki kez aktarılmışsa bir kez sayılır.
CREATE VIEW clean_sales AS
SELECT DISTINCT sale_id, shop_id, sale_date, product, qty, amount
FROM sales;

-- Raporun ve asistanın okuduğu tek yer. Müşteri bilgisi yok, yalnızca toplam var.
CREATE VIEW daily_totals AS
SELECT s.sale_date,
       h.shop_name,
       ROUND(SUM(s.amount), 2) AS revenue,
       SUM(s.qty)              AS items
FROM clean_sales s
JOIN shops h ON h.shop_id = s.shop_id
GROUP BY s.sale_date, h.shop_name;
