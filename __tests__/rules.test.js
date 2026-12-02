import { daysLeft, statusFor, sortItems, validateItem, SOON_THRESHOLD } from '../src/rules';

const today = new Date(2026, 11, 2); // 2 Dec 2026
const plus = (n) => new Date(2026, 11, 2 + n).toISOString();

describe('status rule (threshold = 2)', () => {
  test('-1 day -> Expired', () => expect(statusFor(daysLeft(plus(-1), today))).toBe('Expired'));
  test('0 days -> Soon', () => expect(statusFor(daysLeft(plus(0), today))).toBe('Soon'));
  test('threshold (2) -> Soon', () => expect(statusFor(SOON_THRESHOLD)).toBe('Soon'));
  test('threshold + 1 (3) -> OK', () => expect(statusFor(SOON_THRESHOLD + 1)).toBe('OK'));
});

describe('sort rule (by expiry date)', () => {
  test('fewest days left first', () => {
    const items = [
      { name: 'Milk', expiry: plus(5) },
      { name: 'Eggs', expiry: plus(-1) },
      { name: 'Bread', expiry: plus(1) },
    ];
    expect(sortItems(items, today).map((i) => i.name)).toEqual(['Eggs', 'Bread', 'Milk']);
  });
  test('tie-break: same days left -> name A-Z', () => {
    const items = [
      { name: 'yogurt', expiry: plus(2) },
      { name: 'Apple', expiry: plus(2) },
      { name: 'Cheese', expiry: plus(2) },
    ];
    expect(sortItems(items, today).map((i) => i.name)).toEqual(['Apple', 'Cheese', 'yogurt']);
  });
});

describe('form validation', () => {
  test('empty name, past date and negative price are rejected', () => {
    const e = validateItem({ name: ' ', expiry: plus(-1), price: '-1' }, true, today);
    expect(Object.keys(e).sort()).toEqual(['expiry', 'name', 'price']);
  });
  test('valid item has no errors', () => {
    expect(validateItem({ name: 'Milk', expiry: plus(0), price: '3.5' }, true, today)).toEqual({});
  });
});
