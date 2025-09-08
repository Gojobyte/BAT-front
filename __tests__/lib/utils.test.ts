import { cn, formatDate, formatPrice, truncate } from '@/lib/utils'

describe('Utils Library', () => {
  describe('cn function', () => {
    it('combines class names correctly', () => {
      expect(cn('class1', 'class2')).toBe('class1 class2')
    })

    it('handles conditional classes', () => {
      expect(cn('base', true && 'conditional', false && 'hidden')).toBe('base conditional')
    })

    it('merges Tailwind classes correctly', () => {
      expect(cn('p-4', 'p-2')).toBe('p-2') // Should override with p-2
    })

    it('handles undefined and null values', () => {
      expect(cn('base', undefined, null, 'end')).toBe('base end')
    })
  })

  describe('formatDate function', () => {
    it('formats string date correctly', () => {
      const result = formatDate('2024-01-15')
      expect(result).toBe('15 janvier 2024')
    })

    it('formats Date object correctly', () => {
      const date = new Date('2024-01-15')
      const result = formatDate(date)
      expect(result).toBe('15 janvier 2024')
    })

    it('handles different months', () => {
      expect(formatDate('2024-12-25')).toBe('25 décembre 2024')
      expect(formatDate('2024-06-01')).toBe('1 juin 2024')
    })
  })

  describe('formatPrice function', () => {
    it('formats price with Euro currency', () => {
      expect(formatPrice(10.99)).toMatch(/10[,.]99.+€/)
    })

    it('formats integer prices', () => {
      expect(formatPrice(25)).toMatch(/25[,.]00.+€/)
    })

    it('handles large numbers', () => {
      expect(formatPrice(1234.56)).toMatch(/1.?234[,.]56.+€/)
    })

    it('handles zero', () => {
      expect(formatPrice(0)).toMatch(/0[,.]00.+€/)
    })

    it('handles negative prices', () => {
      expect(formatPrice(-10.50)).toMatch(/-10[,.]50.+€/)
    })
  })

  describe('truncate function', () => {
    it('truncates text longer than limit', () => {
      const longText = 'This is a very long text that should be truncated because it exceeds the default limit of one hundred characters which is the default length for truncation.'
      const result = truncate(longText)
      expect(result).toBe(longText.slice(0, 100) + '...')
      expect(result.length).toBe(103) // 100 + '...'
    })

    it('does not truncate text shorter than limit', () => {
      const shortText = 'This is short'
      expect(truncate(shortText)).toBe(shortText)
    })

    it('respects custom length parameter', () => {
      const text = 'This is a test text'
      expect(truncate(text, 10)).toBe('This is a ...')
    })

    it('handles empty string', () => {
      expect(truncate('')).toBe('')
    })

    it('handles text exactly at limit', () => {
      const text = 'A'.repeat(100)
      expect(truncate(text, 100)).toBe(text)
    })

    it('handles text one character over limit', () => {
      const text = 'A'.repeat(101)
      expect(truncate(text, 100)).toBe('A'.repeat(100) + '...')
    })
  })
})