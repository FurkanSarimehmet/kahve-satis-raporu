export const START = '2026-11-01';
export const DAYS = 30;

const SHOPS = ['Merkez', 'Sahil', 'Kampüs'];
const PRICES = { Filtre: 90, Latte: 130, Çay: 45, Kurabiye: 60 };

// Basit bir rastgele sayı üretici. Aynı başlangıç değeri hep aynı veriyi verir, testler bu yüzden şaşmaz.
function random(seed) {
  let x = seed;
  return () => (x = (x * 16807) % 2147483647) / 2147483647;
}

export function addDays(date, n) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function fillSampleData(db) {
  const next = random(42);
  const products = Object.keys(PRICES);
  const addShop = db.prepare('INSERT INTO shops VALUES (?, ?)');
  const addSale = db.prepare('INSERT INTO sales VALUES (?, ?, ?, ?, ?, ?, ?)');

  SHOPS.forEach((name, i) => addShop.run(i + 1, name));

  let saleId = 1;
  for (let day = 0; day < DAYS; day++) {
    const date = addDays(START, day);
    for (let shop = 1; shop <= SHOPS.length; shop++) {
      if (shop === 3 && day === DAYS - 1) continue; // hata 1: Kampüs'ün son günü gelmedi
      const count = 20 + Math.floor(next() * 20);
      for (let i = 0; i < count; i++) {
        const product = products[Math.floor(next() * products.length)];
        let qty = 1 + Math.floor(next() * 3);
        if (next() < 0.03) qty = -1; // iade
        const phone = `05${String(Math.floor(next() * 1e9)).padStart(9, '0')}`;
        const row = [saleId, shop, date, product, qty, qty * PRICES[product], phone];
        addSale.run(...row);
        if (saleId === 100) addSale.run(...row); // hata 2: aynı satış iki kez aktarıldı
        saleId++;
      }
    }
  }
}
