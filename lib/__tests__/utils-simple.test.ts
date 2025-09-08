import { cn, formatDate, formatPrice, truncate } from '../utils';

describe('Utils Functions - Simple Tests', () => {
  describe('cn (classname utility)', () => {
    it('combines class names correctly', () => {
      const result = cn('class1', 'class2');
      expect(result).toContain('class1');
      expect(result).toContain('class2');
    });

    it('handles conditional classes', () => {
      const result = cn('base', true && 'conditional');
      expect(result).toContain('base');
      expect(result).toContain('conditional');
    });

    it('handles false conditional classes', () => {
      const result = cn('base', false && 'hidden');
      expect(result).toContain('base');
      expect(result).not.toContain('hidden');
    });

    it('handles undefined and null values', () => {
      const result = cn('base', undefined, null);
      expect(result).toContain('base');
    });

    it('handles empty strings', () => {
      const result = cn('base', '', '  ');
      expect(result).toContain('base');
    });
  });

  describe('formatDate', () => {
    it('formats date string correctly', () => {
      const result = formatDate('2024-01-15');
      expect(result).toMatch(/janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre/);
      expect(result).toContain('2024');
    });

    it('formats Date object correctly', () => {
      const date = new Date('2024-01-15');
      const result = formatDate(date);
      expect(result).toMatch(/janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre/);
    });

    it('uses French locale formatting', () => {
      const result = formatDate('2024-12-25');
      expect(result).toContain('décembre');
    });
  });

  describe('formatPrice', () => {
    it('formats price correctly in EUR', () => {
      const result = formatPrice(29.99);
      expect(result).toContain('29,99');
      expect(result).toContain('€');
    });

    it('handles zero price', () => {
      const result = formatPrice(0);
      expect(result).toContain('0');
      expect(result).toContain('€');
    });

    it('handles large numbers', () => {
      const result = formatPrice(1234567);
      expect(result).toContain('€');
      expect(result.length).toBeGreaterThan(3);
    });
  });

  describe('truncate', () => {
    it('returns original text when under length limit', () => {
      const text = 'Hello World';
      const result = truncate(text, 20);
      expect(result).toBe(text);
    });

    it('truncates text when over length limit', () => {
      const text = 'This is a very long text that should be truncated';
      const result = truncate(text, 10);
      expect(result).toBe('This is a ...');
    });

    it('uses default length of 100 when not specified', () => {
      const text = 'Short text';
      const result = truncate(text);
      expect(result).toBe(text);
    });

    it('handles empty string', () => {
      const result = truncate('');
      expect(result).toBe('');
    });

    it('handles zero length truncation', () => {
      const result = truncate('Hello', 0);
      expect(result).toBe('...');
    });
  });
});