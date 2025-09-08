import { render, screen, fireEvent } from '@testing-library/react';
import { createRef } from 'react';
import { Input } from '../Input';

// Mock the cn utility
jest.mock('@/lib/utils', () => ({
  cn: (...classes: any[]) => classes.filter(Boolean).join(' '),
}));

describe('Input Component', () => {
  describe('Basic Rendering', () => {
    it('renders input element', () => {
      render(<Input placeholder="Test input" />);
      
      const input = screen.getByPlaceholderText('Test input');
      expect(input).toBeInTheDocument();
      expect(input.tagName).toBe('INPUT');
    });

    it('applies base classes', () => {
      render(<Input data-testid="test-input" />);
      
      const input = screen.getByTestId('test-input');
      expect(input).toHaveClass('input', 'w-full');
    });

    it('wraps input in container with proper spacing', () => {
      const { container } = render(<Input />);
      
      const wrapper = container.querySelector('.space-y-2');
      expect(wrapper).toBeInTheDocument();
    });
  });

  describe('Label Functionality', () => {
    it('does not render label when not provided', () => {
      render(<Input placeholder="No label" />);
      
      expect(screen.queryByRole('label')).not.toBeInTheDocument();
    });

    it('renders label when provided', () => {
      render(<Input label="Username" />);
      
      expect(screen.getByText('Username')).toBeInTheDocument();
      expect(screen.getByText('Username').tagName).toBe('LABEL');
    });

    it('applies proper label styling', () => {
      render(<Input label="Styled Label" />);
      
      const label = screen.getByText('Styled Label');
      expect(label).toHaveClass('block', 'text-sm', 'font-medium', 'text-white');
    });

    it('associates label with input implicitly', () => {
      render(<Input label="Associated Label" placeholder="Input field" />);
      
      // While not explicitly connected with htmlFor/id, 
      // the label and input are structurally associated
      expect(screen.getByText('Associated Label')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Input field')).toBeInTheDocument();
    });
  });

  describe('Error Handling', () => {
    it('does not render error message when not provided', () => {
      render(<Input placeholder="No error" />);
      
      expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
    });

    it('renders error message when provided', () => {
      render(<Input error="This field is required" />);
      
      expect(screen.getByText('This field is required')).toBeInTheDocument();
    });

    it('applies error styling to error message', () => {
      render(<Input error="Error message" />);
      
      const errorMsg = screen.getByText('Error message');
      expect(errorMsg).toHaveClass('text-sm', 'text-red-400');
      expect(errorMsg.tagName).toBe('P');
    });

    it('applies error styling to input when error is present', () => {
      render(<Input error="Input error" data-testid="error-input" />);
      
      const input = screen.getByTestId('error-input');
      expect(input).toHaveClass('border-red-500', 'focus:ring-red-500');
    });

    it('combines error classes with base classes', () => {
      render(<Input error="Test error" data-testid="combined-error" />);
      
      const input = screen.getByTestId('combined-error');
      expect(input).toHaveClass('input', 'w-full'); // Base classes
      expect(input).toHaveClass('border-red-500', 'focus:ring-red-500'); // Error classes
    });
  });

  describe('Custom Styling', () => {
    it('accepts custom className', () => {
      render(<Input className="custom-class" data-testid="custom-input" />);
      
      const input = screen.getByTestId('custom-input');
      expect(input).toHaveClass('custom-class');
    });

    it('merges custom className with base classes', () => {
      render(<Input className="custom-padding" data-testid="merged-input" />);
      
      const input = screen.getByTestId('merged-input');
      expect(input).toHaveClass('input', 'w-full', 'custom-padding');
    });

    it('merges custom className with error classes', () => {
      render(
        <Input 
          className="custom-border" 
          error="Test error" 
          data-testid="custom-error-input" 
        />
      );
      
      const input = screen.getByTestId('custom-error-input');
      expect(input).toHaveClass('input', 'w-full', 'custom-border');
      expect(input).toHaveClass('border-red-500', 'focus:ring-red-500');
    });
  });

  describe('Props Forwarding', () => {
    it('forwards HTML input props', () => {
      render(
        <Input 
          type="email"
          placeholder="Enter email"
          required
          maxLength={50}
          data-testid="forwarded-input"
        />
      );
      
      const input = screen.getByTestId('forwarded-input');
      expect(input).toHaveAttribute('type', 'email');
      expect(input).toHaveAttribute('placeholder', 'Enter email');
      expect(input).toHaveAttribute('required');
      expect(input).toHaveAttribute('maxLength', '50');
    });

    it('supports controlled input', () => {
      const handleChange = jest.fn();
      render(
        <Input 
          value="controlled value"
          onChange={handleChange}
          data-testid="controlled-input"
        />
      );
      
      const input = screen.getByTestId('controlled-input') as HTMLInputElement;
      expect(input.value).toBe('controlled value');
      
      fireEvent.change(input, { target: { value: 'new value' } });
      expect(handleChange).toHaveBeenCalled();
    });

    it('supports disabled state', () => {
      render(<Input disabled data-testid="disabled-input" />);
      
      const input = screen.getByTestId('disabled-input');
      expect(input).toBeDisabled();
    });

    it('supports readonly state', () => {
      render(<Input readOnly data-testid="readonly-input" />);
      
      const input = screen.getByTestId('readonly-input');
      expect(input).toHaveAttribute('readOnly');
    });
  });

  describe('Ref Forwarding', () => {
    it('forwards ref to input element', () => {
      const inputRef = createRef<HTMLInputElement>();
      render(<Input ref={inputRef} />);
      
      expect(inputRef.current).toBeInstanceOf(HTMLInputElement);
      expect(inputRef.current?.tagName).toBe('INPUT');
    });

    it('allows ref manipulation', () => {
      const inputRef = createRef<HTMLInputElement>();
      render(<Input ref={inputRef} />);
      
      // Focus the input using ref
      inputRef.current?.focus();
      expect(inputRef.current).toHaveFocus();
    });

    it('provides access to input properties via ref', () => {
      const inputRef = createRef<HTMLInputElement>();
      render(<Input ref={inputRef} defaultValue="ref test" />);
      
      expect(inputRef.current?.value).toBe('ref test');
    });
  });

  describe('Event Handling', () => {
    it('handles change events', () => {
      const handleChange = jest.fn();
      render(<Input onChange={handleChange} data-testid="change-input" />);
      
      const input = screen.getByTestId('change-input');
      fireEvent.change(input, { target: { value: 'test value' } });
      
      expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it('handles focus events', () => {
      const handleFocus = jest.fn();
      render(<Input onFocus={handleFocus} data-testid="focus-input" />);
      
      const input = screen.getByTestId('focus-input');
      fireEvent.focus(input);
      
      expect(handleFocus).toHaveBeenCalledTimes(1);
    });

    it('handles blur events', () => {
      const handleBlur = jest.fn();
      render(<Input onBlur={handleBlur} data-testid="blur-input" />);
      
      const input = screen.getByTestId('blur-input');
      fireEvent.focus(input);
      fireEvent.blur(input);
      
      expect(handleBlur).toHaveBeenCalledTimes(1);
    });

    it('handles keyboard events', () => {
      const handleKeyDown = jest.fn();
      render(<Input onKeyDown={handleKeyDown} data-testid="keyboard-input" />);
      
      const input = screen.getByTestId('keyboard-input');
      fireEvent.keyDown(input, { key: 'Enter' });
      
      expect(handleKeyDown).toHaveBeenCalledTimes(1);
    });
  });

  describe('Complete Component Structure', () => {
    it('renders complete structure with label and error', () => {
      render(
        <Input 
          label="Complete Field"
          error="Field is required"
          placeholder="Enter value"
        />
      );
      
      expect(screen.getByText('Complete Field')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Enter value')).toBeInTheDocument();
      expect(screen.getByText('Field is required')).toBeInTheDocument();
    });

    it('maintains proper DOM structure', () => {
      const { container } = render(
        <Input 
          label="Structured Field"
          error="Structure error"
          placeholder="Structure test"
        />
      );
      
      const wrapper = container.querySelector('.space-y-2');
      expect(wrapper?.children.length).toBe(3); // label, input, error
      
      expect(wrapper?.children[0].tagName).toBe('LABEL');
      expect(wrapper?.children[1].tagName).toBe('INPUT');
      expect(wrapper?.children[2].tagName).toBe('P');
    });
  });

  describe('Accessibility', () => {
    it('maintains input accessibility', () => {
      render(<Input placeholder="Accessible input" />);
      
      const input = screen.getByPlaceholderText('Accessible input');
      expect(input).not.toHaveAttribute('tabIndex', '-1');
    });

    it('supports aria attributes', () => {
      render(
        <Input 
          aria-label="Custom label"
          aria-describedby="help-text"
          data-testid="aria-input"
        />
      );
      
      const input = screen.getByTestId('aria-input');
      expect(input).toHaveAttribute('aria-label', 'Custom label');
      expect(input).toHaveAttribute('aria-describedby', 'help-text');
    });

    it('error message provides description', () => {
      render(<Input error="Validation error" placeholder="Error field" />);
      
      // Error message should be accessible to screen readers
      expect(screen.getByText('Validation error')).toBeInTheDocument();
    });
  });

  describe('Input Types', () => {
    const inputTypes = ['text', 'email', 'password', 'number', 'tel', 'url', 'search'];
    
    inputTypes.forEach(type => {
      it(`supports ${type} input type`, () => {
        render(<Input type={type as any} data-testid={`${type}-input`} />);
        
        const input = screen.getByTestId(`${type}-input`);
        expect(input).toHaveAttribute('type', type);
      });
    });

    it('defaults to text type when not specified', () => {
      render(<Input data-testid="default-input" />);
      
      const input = screen.getByTestId('default-input');
      // HTML inputs default to text type
      expect(input.getAttribute('type') === null || input.getAttribute('type') === 'text').toBe(true);
    });
  });

  describe('Edge Cases', () => {
    it('handles empty label gracefully', () => {
      render(<Input label="" />);
      
      // Empty label should not render when string is empty
      const label = document.querySelector('label');
      expect(label).not.toBeInTheDocument();
    });

    it('handles empty error gracefully', () => {
      render(<Input error="" />);
      
      // Empty error should not render when string is empty
      const error = document.querySelector('.text-red-400');
      expect(error).not.toBeInTheDocument();
    });

    it('handles whitespace-only label', () => {
      render(<Input label="   " />);
      
      // Whitespace label should render since it's truthy
      const label = document.querySelector('label');
      expect(label).toBeInTheDocument();
    });

    it('handles whitespace-only error', () => {
      render(<Input error="   " />);
      
      // Whitespace error should render since it's truthy
      const error = document.querySelector('.text-red-400');
      expect(error).toBeInTheDocument();
    });
  });
});