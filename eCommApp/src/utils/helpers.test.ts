import { describe, it, expect } from 'vitest';
import { formatPrice, calculateTotal, validateEmail } from './helpers';

describe('formatPrice', () => {
  it('should format a positive price correctly', () => {
    expect(formatPrice(29.99)).toBe('$29.99');
  });

  it('should format a zero price', () => {
    expect(formatPrice(0)).toBe('$0.00');
  });

  it('should format a large price with thousands separator', () => {
    expect(formatPrice(1234.56)).toBe('$1,234.56');
  });

  it('should format a decimal price correctly', () => {
    expect(formatPrice(99.99)).toBe('$99.99');
  });

  it('should handle price with one decimal place', () => {
    expect(formatPrice(10.5)).toBe('$10.50');
  });

  it('should handle very large numbers', () => {
    expect(formatPrice(999999.99)).toBe('$999,999.99');
  });
});

describe('calculateTotal', () => {
  it('should calculate total for single item', () => {
    const items = [{ price: 29.99, quantity: 2 }];
    expect(calculateTotal(items)).toBe(59.98);
  });

  it('should calculate total for multiple items', () => {
    const items = [
      { price: 29.99, quantity: 2 },
      { price: 49.99, quantity: 1 }
    ];
    expect(calculateTotal(items)).toBeCloseTo(109.97, 2);
  });

  it('should return 0 for empty array', () => {
    expect(calculateTotal([])).toBe(0);
  });

  it('should handle zero quantity', () => {
    const items = [{ price: 29.99, quantity: 0 }];
    expect(calculateTotal(items)).toBe(0);
  });

  it('should handle quantity of 1', () => {
    const items = [{ price: 29.99, quantity: 1 }];
    expect(calculateTotal(items)).toBe(29.99);
  });

  it('should handle negative values (edge case)', () => {
    const items = [{ price: 29.99, quantity: -1 }];
    expect(calculateTotal(items)).toBe(-29.99);
  });

  it('should handle decimal prices and quantities', () => {
    const items = [{ price: 10.5, quantity: 3.5 }];
    expect(calculateTotal(items)).toBe(36.75);
  });
});

describe('validateEmail', () => {
  it('should validate a valid email', () => {
    expect(validateEmail('user@example.com')).toBe(true);
  });

  it('should validate an email with numbers', () => {
    expect(validateEmail('user123@example.com')).toBe(true);
  });

  it('should validate an email with multiple domains', () => {
    expect(validateEmail('user@sub.example.com')).toBe(true);
  });

  it('should reject email without @', () => {
    expect(validateEmail('userexample.com')).toBe(false);
  });

  it('should reject email without domain', () => {
    expect(validateEmail('user@')).toBe(false);
  });

  it('should reject email without local part', () => {
    expect(validateEmail('@example.com')).toBe(false);
  });

  it('should reject email with spaces', () => {
    expect(validateEmail('user name@example.com')).toBe(false);
  });

  it('should reject email without TLD', () => {
    expect(validateEmail('user@example')).toBe(false);
  });

  it('should reject empty string', () => {
    expect(validateEmail('')).toBe(false);
  });

  it('should validate email with special characters in local part', () => {
    expect(validateEmail('user+tag@example.com')).toBe(true);
  });

  it('should accept email with hyphens in domain', () => {
    expect(validateEmail('user@example-site.com')).toBe(true);
  });
});
