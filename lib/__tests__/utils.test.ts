import { cn, formatDate, formatPrice, truncate } from '../utils';

// Mock clsx and twMerge to test the cn function behavior
jest.mock('clsx', () => ({
  clsx: jest.fn((...args) => args.flat().filter(Boolean).join(' ')),
}));

jest.mock('tailwind-merge', () => ({
  twMerge: jest.fn((str) => str),
}));

describe('Utils Functions', () => {
  describe('cn (classname utility)', () => {
    it('combines class names correctly', () => {
      const result = cn('class1', 'class2', 'class3');
      expect(result).toContain('class1');
      expect(result).toContain('class2');
      expect(result).toContain('class3');
    });

    it('handles conditional classes', () => {
      const condition = true;
      const result = cn('base-class', condition && 'conditional-class');
      expect(result).toContain('base-class');
      expect(result).toContain('conditional-class');
    });

    it('handles false conditional classes', () => {
      const condition = false;
      const result = cn('base-class', condition && 'conditional-class');
      expect(result).toContain('base-class');
      expect(result).not.toContain('conditional-class');
    });

    it('handles undefined and null values', () => {
      const result = cn('class1', null, undefined, 'class2');
      expect(result).toContain('class1');
      expect(result).toContain('class2');
      expect(result).not.toContain('null');
      expect(result).not.toContain('undefined');
    });

    it('handles empty strings', () => {
      const result = cn('class1', '', 'class2');
      expect(result).toContain('class1');
      expect(result).toContain('class2');
    });

    it('handles arrays of classes', () => {
      const result = cn(['class1', 'class2'], 'class3');
      expect(result).toContain('class1');
      expect(result).toContain('class2');
      expect(result).toContain('class3');
    });

    it('handles objects with boolean values', () => {
      const result = cn('base', 'class1', false && 'class2', 'class3');
      expect(result).toContain('class1');
      expect(result).not.toContain('class2');
      expect(result).toContain('class3');
    });
  });

  describe('formatDate', () => {
    // Mock Intl.DateTimeFormat to ensure consistent testing
    const mockFormat = jest.fn();
    
    beforeEach(() => {
      mockFormat.mockClear();
      (global as any).Intl = {
        DateTimeFormat: jest.fn().mockImplementation(() => ({
          format: mockFormat
        }))
      };
    });

    it('formats date string correctly', () => {
      mockFormat.mockReturnValue('15 janvier 2024');
      
      const result = formatDate('2024-01-15');
      expect(result).toBe('15 janvier 2024');
      expect(mockFormat).toHaveBeenCalledWith(new Date('2024-01-15'));
    });

    it('formats Date object correctly', () => {
      mockFormat.mockReturnValue('20 février 2024');
      const date = new Date('2024-02-20');
      
      const result = formatDate(date);
      expect(result).toBe('20 février 2024');
      expect(mockFormat).toHaveBeenCalledWith(date);
    });

    it('uses French locale formatting', () => {
      mockFormat.mockReturnValue('1 mars 2024');
      
      formatDate('2024-03-01');
      
      expect(global.Intl.DateTimeFormat).toHaveBeenCalledWith('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    });

    it('handles ISO date strings', () => {
      mockFormat.mockReturnValue('31 décembre 2023');
      
      const result = formatDate('2023-12-31T23:59:59.999Z');
      expect(result).toBe('31 décembre 2023');
    });

    it('handles invalid date strings gracefully', () => {
      // When Date constructor gets invalid string, it creates Invalid Date
      // which Intl.DateTimeFormat.format() typically throws on
      mockFormat.mockImplementation(() => {
        throw new RangeError('Invalid time value');
      });

      expect(() => formatDate('invalid-date')).toThrow('Invalid time value');
    });

    it('handles edge case dates', () => {
      mockFormat.mockReturnValue('1 janvier 1970');
      
      const result = formatDate(new Date(0)); // Unix epoch
      expect(result).toBe('1 janvier 1970');
    });
  });

  describe('formatPrice', () => {
    const mockFormat = jest.fn();
    
    beforeEach(() => {
      mockFormat.mockClear();
      (global as any).Intl = {
        NumberFormat: jest.fn().mockImplementation(() => ({
          format: mockFormat
        }))
      };
    });

    it('formats price correctly in EUR', () => {
      mockFormat.mockReturnValue('15,99 €');
      
      const result = formatPrice(15.99);
      expect(result).toBe('15,99 €');
      expect(mockFormat).toHaveBeenCalledWith(15.99);
    });

    it('uses French locale and EUR currency', () => {
      mockFormat.mockReturnValue('100,00 €');
      
      formatPrice(100);
      
      expect(global.Intl.NumberFormat).toHaveBeenCalledWith('fr-FR', {
        style: 'currency',
        currency: 'EUR',
      });
    });

    it('handles zero price', () => {
      mockFormat.mockReturnValue('0,00 €');
      
      const result = formatPrice(0);
      expect(result).toBe('0,00 €');
      expect(mockFormat).toHaveBeenCalledWith(0);
    });

    it('handles large numbers', () => {
      mockFormat.mockReturnValue('1 234,56 €');
      
      const result = formatPrice(1234.56);
      expect(result).toBe('1 234,56 €');
    });

    it('handles small decimal numbers', () => {
      mockFormat.mockReturnValue('0,01 €');
      
      const result = formatPrice(0.01);
      expect(result).toBe('0,01 €');
    });

    it('handles negative prices', () => {
      mockFormat.mockReturnValue('-25,50 €');
      
      const result = formatPrice(-25.50);
      expect(result).toBe('-25,50 €');
    });

    it('handles very large numbers', () => {
      mockFormat.mockReturnValue('999 999,99 €');
      
      const result = formatPrice(999999.99);
      expect(result).toBe('999 999,99 €');
    });

    it('handles numbers with many decimal places', () => {
      mockFormat.mockReturnValue('10,13 €');
      
      const result = formatPrice(10.12345);
      expect(result).toBe('10,13 €');
    });
  });

  describe('truncate', () => {
    it('returns original text when under length limit', () => {
      const text = 'Short text';
      const result = truncate(text, 20);
      
      expect(result).toBe('Short text');
    });

    it('truncates text when over length limit', () => {
      const text = 'This is a very long text that should be truncated';
      const result = truncate(text, 20);
      
      expect(result).toBe('This is a very long ...');
      expect(result.length).toBe(23); // 20 characters + '...'
    });

    it('uses default length of 100 when not specified', () => {
      const text = 'A'.repeat(150); // 150 characters
      const result = truncate(text);
      
      expect(result).toBe('A'.repeat(100) + '...');
      expect(result.length).toBe(103); // 100 characters + '...'
    });

    it('handles text exactly at length limit', () => {
      const text = 'A'.repeat(100);
      const result = truncate(text, 100);
      
      expect(result).toBe(text);
      expect(result.length).toBe(100);
    });

    it('handles empty string', () => {
      const result = truncate('', 10);
      
      expect(result).toBe('');
    });

    it('handles single character truncation', () => {
      const text = 'Hello world';
      const result = truncate(text, 1);
      
      expect(result).toBe('H...');
    });

    it('handles zero length truncation', () => {
      const text = 'Hello world';
      const result = truncate(text, 0);
      
      expect(result).toBe('...');
    });

    it('handles negative length gracefully', () => {
      const text = 'Hello world';
      const result = truncate(text, -5);
      
      expect(result).toBe('Hello ...');
    });

    it('preserves spaces and special characters in truncation', () => {
      const text = 'Hello world! This is a test with special chars: @#$%';
      const result = truncate(text, 25);
      
      expect(result).toBe('Hello world! This is a te...');
    });

    it('handles Unicode characters', () => {
      const text = 'Café très spécial avec des caractères accentués';
      const result = truncate(text, 20);
      
      expect(result).toBe('Café très spécial av...');
    });

    it('handles whitespace-only strings', () => {
      const text = '   '; // 3 spaces
      const result = truncate(text, 5);
      
      expect(result).toBe('   '); // Should return as-is since under limit
    });

    it('handles very long strings with small limits', () => {
      const text = 'A'.repeat(1000);
      const result = truncate(text, 5);
      
      expect(result).toBe('AAAAA...');
      expect(result.length).toBe(8); // 5 characters + '...'
    });
  });

  describe('Edge Cases and Error Handling', () => {
    it('cn handles complex nested conditions', () => {
      const isActive = true;
      const isDisabled = false;
      const variant = 'primary';
      
      const result = cn(
        'base-class',
        isActive && 'active',
        !isDisabled && 'enabled',
        variant === 'primary' && 'primary-variant',
        'conditional-true',
        false && 'conditional-false'
      );
      
      expect(result).toContain('base-class');
      expect(result).toContain('active');
      expect(result).toContain('enabled');
      expect(result).toContain('primary-variant');
      expect(result).toContain('conditional-true');
      expect(result).not.toContain('conditional-false');
    });

    it('formatDate handles different date formats consistently', () => {
      const mockFormat = jest.fn();
      (global as any).Intl = {
        DateTimeFormat: jest.fn().mockImplementation(() => ({
          format: mockFormat
        }))
      };
      
      mockFormat.mockReturnValue('5 mai 2024');
      
      // Test different input formats that should produce same output
      formatDate('2024-05-05');
      formatDate('05/05/2024');
      formatDate(new Date(2024, 4, 5)); // Month is 0-indexed
      
      expect(mockFormat).toHaveBeenCalledTimes(3);
    });

    it('truncate handles boundary conditions', () => {
      const text = 'Boundary test';
      
      // Test at exact boundary
      expect(truncate(text, text.length)).toBe(text);
      
      // Test one character over
      expect(truncate(text, text.length - 1)).toBe('Boundary tes...');
      
      // Test one character under
      expect(truncate(text, text.length + 1)).toBe(text);
    });
  });
});