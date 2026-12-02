// Personal rules for student ID 202400640
// A. Last digit 0            -> Soon threshold = 2 days
// B. Second-to-last digit 4  -> even -> sort by expiry date (tie-break: name A-Z)
// C. Digit sum 18, 18 % 3 = 0 -> extra field = Price (number >= 0, "3.50 USD")
export const SOON_THRESHOLD = 2;
export const CURRENCY = 'USD';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Date only (local midnight), so hours never change the day count.
function startOfDay(date) {
  const d = new Date(date);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

// daysLeft = expiry date minus today, in calendar days.
// Math.round absorbs the 1-hour shift on daylight-saving days.
export function daysLeft(expiry, today = new Date()) {
  return Math.round((startOfDay(expiry) - startOfDay(today)) / MS_PER_DAY);
}

// < 0 -> Expired; 0..threshold -> Soon; above -> OK
export function statusFor(days) {
  if (days < 0) return 'Expired';
  if (days <= SOON_THRESHOLD) return 'Soon';
  return 'OK';
}

export const STATUS_COLORS = { Expired: '#d32f2f', Soon: '#f59e0b', OK: '#2e7d32' };

export function daysText(days) {
  if (days === 0) return 'today';
  if (days === 1) return 'in 1 day';
  if (days > 1) return `in ${days} days`;
  if (days === -1) return '1 day ago';
  return `${-days} days ago`;
}

export function formatPrice(price) {
  return `${Number(price).toFixed(2)} ${CURRENCY}`;
}

// Sort by expiry: fewest days left first; same days -> name A-Z.
// Returns a new array (does not change the original).
export function sortItems(items, today = new Date()) {
  return [...items].sort((a, b) => {
    const diff = daysLeft(a.expiry, today) - daysLeft(b.expiry, today);
    if (diff !== 0) return diff;
    return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
  });
}

// Form validation. Returns an object { field: message } (empty = valid).
export function validateItem({ name, expiry, price }, isAdding, today = new Date()) {
  const errors = {};
  const trimmed = (name || '').trim();
  if (!trimmed) errors.name = 'Name is required';
  else if (trimmed.length > 40) errors.name = 'Name must be at most 40 characters';

  if (!expiry) errors.expiry = 'Choose an expiry date';
  else if (isAdding && daysLeft(expiry, today) < 0) errors.expiry = 'Expiry date cannot be in the past';

  const p = String(price ?? '').trim().replace(',', '.');
  if (p === '') errors.price = 'Price is required';
  else if (!/^\d+(\.\d+)?$/.test(p)) errors.price = 'Price must be a number ≥ 0 (e.g. 3.50)';
  return errors;
}
