import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../Button';

// Mock the cn utility
jest.mock('@/lib/utils', () => ({
  cn: (...classes: any[]) => classes.filter(Boolean).join(' '),
}));

describe('Button Component', () => {
  describe('Basic Rendering', () => {
    it('renders button with children', () => {
      render(<Button>Click me</Button>);
      
      expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument();
    });

    it('applies base styles by default', () => {
      render(<Button>Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('inline-flex', 'items-center', 'justify-center');
      expect(button).toHaveClass('font-semibold', 'rounded-xl', 'transition-all', 'duration-200');
      expect(button).toHaveClass('disabled:opacity-50', 'disabled:cursor-not-allowed');
    });

    it('renders as button element by default', () => {
      render(<Button>Test</Button>);
      
      const element = screen.getByRole('button');
      expect(element.tagName).toBe('BUTTON');
    });
  });

  describe('Variants', () => {
    it('applies primary variant by default', () => {
      render(<Button>Primary</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-primary-600', 'hover:bg-primary-700', 'text-white');
      expect(button).toHaveClass('shadow-lg', 'hover:shadow-xl');
    });

    it('applies primary variant when explicitly specified', () => {
      render(<Button variant="primary">Primary</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-primary-600', 'hover:bg-primary-700', 'text-white');
    });

    it('applies secondary variant styling', () => {
      render(<Button variant="secondary">Secondary</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-glass', 'hover:bg-white/10', 'text-white');
      expect(button).toHaveClass('border', 'border-white/20', 'backdrop-blur-sm');
    });

    it('applies ghost variant styling', () => {
      render(<Button variant="ghost">Ghost</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('text-white', 'hover:bg-white/10');
    });
  });

  describe('Sizes', () => {
    it('applies medium size by default', () => {
      render(<Button>Medium</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('px-6', 'py-3', 'text-base');
    });

    it('applies small size styling', () => {
      render(<Button size="sm">Small</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('px-4', 'py-2', 'text-sm');
    });

    it('applies medium size styling when explicitly specified', () => {
      render(<Button size="md">Medium</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('px-6', 'py-3', 'text-base');
    });

    it('applies large size styling', () => {
      render(<Button size="lg">Large</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('px-8', 'py-4', 'text-lg');
    });
  });

  describe('Custom Styling', () => {
    it('accepts custom className', () => {
      render(<Button className="custom-class">Custom</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-class');
    });

    it('merges custom className with default styles', () => {
      render(<Button className="custom-class">Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-class');
      expect(button).toHaveClass('inline-flex', 'items-center'); // Default styles should still be present
    });

    it('allows overriding default styles with custom className', () => {
      render(<Button className="bg-red-500">Override</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-red-500');
    });
  });

  describe('Props Forwarding', () => {
    it('forwards HTML button props', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Clickable</Button>);
      
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('supports disabled prop', () => {
      render(<Button disabled>Disabled</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
      expect(button).toHaveClass('disabled:opacity-50', 'disabled:cursor-not-allowed');
    });

    it('supports type prop', () => {
      render(<Button type="submit">Submit</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('type', 'submit');
    });

    it('supports id prop', () => {
      render(<Button id="custom-button">Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('id', 'custom-button');
    });

    it('supports aria-label prop', () => {
      render(<Button aria-label="Custom label">Icon</Button>);
      
      const button = screen.getByRole('button', { name: 'Custom label' });
      expect(button).toBeInTheDocument();
    });

    it('supports data attributes', () => {
      render(<Button data-testid="test-button">Test</Button>);
      
      const button = screen.getByTestId('test-button');
      expect(button).toBeInTheDocument();
    });
  });

  describe('Interaction Behavior', () => {
    it('handles click events', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Click me</Button>);
      
      fireEvent.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('prevents click when disabled', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick} disabled>Disabled</Button>);
      
      fireEvent.click(screen.getByRole('button'));
      expect(handleClick).not.toHaveBeenCalled();
    });

    it('handles keyboard events', () => {
      const handleKeyDown = jest.fn();
      render(<Button onKeyDown={handleKeyDown}>Keyboard</Button>);
      
      fireEvent.keyDown(screen.getByRole('button'), { key: 'Enter' });
      expect(handleKeyDown).toHaveBeenCalledTimes(1);
    });

    it('supports focus events', () => {
      const handleFocus = jest.fn();
      render(<Button onFocus={handleFocus}>Focusable</Button>);
      
      screen.getByRole('button').focus();
      expect(handleFocus).toHaveBeenCalledTimes(1);
    });

    it('supports blur events', () => {
      const handleBlur = jest.fn();
      render(<Button onBlur={handleBlur}>Blurrable</Button>);
      
      const button = screen.getByRole('button');
      button.focus();
      button.blur();
      expect(handleBlur).toHaveBeenCalledTimes(1);
    });
  });

  describe('Accessibility', () => {
    it('is keyboard accessible', () => {
      render(<Button>Accessible</Button>);
      
      const button = screen.getByRole('button');
      expect(button).not.toHaveAttribute('tabIndex', '-1');
    });

    it('maintains proper role', () => {
      render(<Button>Role test</Button>);
      
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('supports screen reader attributes', () => {
      render(
        <Button aria-describedby="help-text" aria-expanded={false}>
          Dropdown
        </Button>
      );
      
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-describedby', 'help-text');
      expect(button).toHaveAttribute('aria-expanded', 'false');
    });
  });

  describe('Complex Children', () => {
    it('renders complex children', () => {
      render(
        <Button>
          <span>Icon</span>
          <span>Text</span>
        </Button>
      );
      
      expect(screen.getByText('Icon')).toBeInTheDocument();
      expect(screen.getByText('Text')).toBeInTheDocument();
    });

    it('renders with React fragments', () => {
      render(
        <Button>
          <>Complex</>
          <> Content</>
        </Button>
      );
      
      expect(screen.getByRole('button')).toHaveTextContent('Complex Content');
    });

    it('handles undefined children gracefully', () => {
      render(<Button>{undefined}</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
      expect(button).toHaveTextContent('');
    });
  });

  describe('Combination of Props', () => {
    it('combines variant, size, and custom className', () => {
      render(
        <Button 
          variant="secondary" 
          size="lg" 
          className="custom-spacing"
        >
          Combined
        </Button>
      );
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-glass', 'hover:bg-white/10'); // Secondary variant
      expect(button).toHaveClass('px-8', 'py-4', 'text-lg'); // Large size
      expect(button).toHaveClass('custom-spacing'); // Custom class
    });

    it('combines all props correctly', () => {
      const handleClick = jest.fn();
      render(
        <Button 
          variant="ghost"
          size="sm"
          className="test-class"
          onClick={handleClick}
          disabled={false}
          type="button"
          id="combo-button"
        >
          All Props
        </Button>
      );
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('text-white', 'hover:bg-white/10'); // Ghost variant
      expect(button).toHaveClass('px-4', 'py-2', 'text-sm'); // Small size
      expect(button).toHaveClass('test-class'); // Custom class
      expect(button).toHaveAttribute('type', 'button');
      expect(button).toHaveAttribute('id', 'combo-button');
      expect(button).not.toBeDisabled();
      
      fireEvent.click(button);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });
});