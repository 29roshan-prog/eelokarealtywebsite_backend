export const escapeRegex = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const digits = (v) => String(v || '').replace(/\D/g, '');
export const clean = (v, max = 500) => String(v ?? '').trim().slice(0, max);
export const DAY = 864e5;

export function fmtINR(n) {
  n = Number(n) || 0;
  if (n >= 1e7) return `₹${+(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${+(n / 1e5).toFixed(2)} L`;
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}
export const priceLabel = (p) => (p.priceOnRequest || !(p.price > 0) ? 'On request' : (p.priceMax > p.price ? `${fmtINR(p.price)}–${fmtINR(p.priceMax)}` : fmtINR(p.price)) + (p.purpose === 'rent' ? '/mo' : ''));

export const SOURCES = ['Google', 'Instagram', 'Facebook', 'WhatsApp', 'LinkedIn', 'X', 'YouTube', 'Direct', 'Referral', 'Walk-in', 'Phone call', 'Referral partner'];
export const cleanSource = (s) => (SOURCES.includes(s) ? s : 'Direct');
export const cleanDevice = (d) => (['Mobile', 'Desktop'].includes(d) ? d : '');

export function toCSV(rows) {
  const q = (v) => {
    const s = v == null ? '' : v instanceof Date ? v.toISOString() : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return rows.map((r) => r.map(q).join(',')).join('\n');
}

export const LOCALITY = {
  whitefield: [12.9698, 77.75], marathahalli: [12.9569, 77.7011], indiranagar: [12.9719, 77.6412], koramangala: [12.9352, 77.6245],
  hsr: [12.9116, 77.6474], 'electronic city': [12.8452, 77.6602], sarjapur: [12.91, 77.686], bellandur: [12.926, 77.676],
  varthur: [12.94, 77.75], panathur: [12.933, 77.711], hebbal: [13.035, 77.597], yelahanka: [13.1005, 77.5963],
  devanahalli: [13.247, 77.713], bagalur: [13.136, 77.668], hennur: [13.039, 77.64], 'jp nagar': [12.9063, 77.5857],
  jayanagar: [12.925, 77.5838], banashankari: [12.9255, 77.5468], kanakapura: [12.8817, 77.561], 'mg road': [12.9756, 77.6066],
  malleshwaram: [13.0035, 77.57], rajajinagar: [12.9915, 77.5554], 'kr puram': [13.007, 77.696], btm: [12.9166, 77.6101],
  'hosur road': [12.88, 77.64], 'airport road': [13.05, 77.6], brookefield: [12.9655, 77.7185], kengeri: [12.91, 77.485],
  peenya: [13.0285, 77.5197], thanisandra: [13.06, 77.633], domlur: [12.961, 77.638], mahadevapura: [12.991, 77.689],
};
export function locate(text) {
  const t = String(text || '').toLowerCase();
  const k = Object.keys(LOCALITY).find((key) => t.includes(key));
  const j = () => (Math.random() - 0.5) * 0.006;
  return k ? { lat: LOCALITY[k][0] + j(), lng: LOCALITY[k][1] + j() } : { lat: 12.9716 + j() * 8, lng: 77.5946 + j() * 8 };
}
