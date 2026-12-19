/* Type-specific listing details (plot facing, approvals, khata, villa plot area …).
   Mirrors client/src/shared/listingFields.js — keep the two in step. */
import { clean } from './helpers.js';

export const FACINGS = ['East', 'North', 'North-East', 'West', 'South', 'North-West', 'South-East', 'South-West'];
export const APPROVALS = ['BDA', 'BMRDA', 'BIAAPA', 'BMICAPA', 'HPA (Hoskote)', 'DTCP', 'GBA / BBMP', 'Gram Panchayat', 'Other / not sure'];

// Listing type chosen in the form → property type on the website
export const TYPE_MAP = {
  Apartment: 'Apartment', Villa: 'Villa', 'Independent House': 'House', 'Plot / Land': 'Plot', 'Office Space': 'Office', 'Shop / Retail': 'Shop',
  // older form values
  'Villa / House': 'Villa', Plot: 'Plot',
};
export const PROPERTY_TYPES = ['Apartment', 'Villa', 'House', 'Plot', 'Office', 'Shop'];

const NUM = ['plotArea', 'carpetArea', 'length', 'breadth', 'roadWidth', 'seats', 'totalFloors', 'deposit'];
const LIST = ['otherRooms', 'docs'];
const TEXT = ['dimensions', 'floorNo', 'facing', 'openSides', 'corner', 'gated', 'boundaryWall', 'floorsAllowed', 'construction', 'approval', 'khata', 'rera',
  'ownership', 'availability', 'age', 'furnish', 'parking', 'garden', 'lift', 'balconies', 'mainRoad', 'pantry'];

/** Keep only known keys with sane values. Accepts an object or a JSON string. */
export function cleanSpecs(raw) {
  let o = raw;
  if (typeof raw === 'string') { try { o = JSON.parse(raw || '{}'); } catch { o = {}; } }
  if (!o || typeof o !== 'object' || Array.isArray(o)) return {};
  const out = {};
  NUM.forEach((k) => { const n = Number(o[k]); if (Number.isFinite(n) && n > 0 && n < 1e9) out[k] = n; });
  TEXT.forEach((k) => { const v = clean(o[k], 80); if (v) out[k] = v; });
  LIST.forEach((k) => { if (Array.isArray(o[k])) { const v = o[k].map((x) => clean(x, 60)).filter(Boolean).slice(0, 12); if (v.length) out[k] = v; } });
  if (out.facing && !FACINGS.includes(out.facing)) delete out.facing;
  if (out.approval && !APPROVALS.includes(out.approval)) delete out.approval;
  return out;
}

/** Top-level, filterable fields copied from specs onto a Property */
export const searchFields = (specs = {}) => ({
  facing: specs.facing || '',
  approval: specs.approval && specs.approval !== 'Other / not sure' ? specs.approval : '',
  corner: specs.corner === 'Yes',
  gated: specs.gated === 'Yes',
  plotArea: Number(specs.plotArea) || 0,
});
