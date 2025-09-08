import { render, screen, fireEvent } from '@testing-library/react';
import { Card } from '../Card';

// Mock the cn utility
jest.mock('@/lib/utils', () => ({
  cn: (...classes: any[]) => classes.filter(Boolean).join(' '),
}));

describe('Card Component', () => {
  describe('Basic Rendering', () => {
    it('renders card with children', () => {
      render(<Card>Card content</Card>);
      
      expect(screen.getByText('Card content')).toBeInTheDocument();
    });

    it('applies base card class', () => {
      render(<Card>Test</Card>);
      
      const card = screen.getByText('Test').closest('div');
      expect(card).toHaveClass('card');
    });

    it('renders as div element', () => {
      const { container } = render(<Card>Test</Card>);
      
      expect(container.firstChild?.nodeName).toBe('DIV');
    });
  });

  describe('Hover Prop', () => {
    it('does not apply hover styles by default', () => {
      render(<Card>No hover</Card>);
      
      const card = screen.getByText('No hover').closest('div');
      expect(card).not.toHaveClass('hover:bg-white/10');
      expect(card).not.toHaveClass('transition-all');
      expect(card).not.toHaveClass('cursor-pointer');
    });

    it('applies hover styles when hover=true', () => {
      render(<Card hover>Hover enabled</Card>);
      
      const card = screen.getByText('Hover enabled').closest('div');
      expect(card).toHaveClass('hover:bg-white/10');
      expect(card).toHaveClass('transition-all');
      expect(card).toHaveClass('duration-200');
      expect(card).toHaveClass('cursor-pointer');
    });

    it('applies hover styles when hover=false explicitly', () => {
      render(<Card hover={false}>No hover explicit</Card>);
      
      const card = screen.getByText('No hover explicit').closest('div');
      expect(card).not.toHaveClass('hover:bg-white/10');
    });
  });

  describe('Click Handler', () => {
    it('does not apply cursor-pointer without onClick', () => {
      render(<Card>No click</Card>);
      
      const card = screen.getByText('No click').closest('div');
      expect(card).not.toHaveClass('cursor-pointer');
    });

    it('applies cursor-pointer when onClick is provided', () => {
      const handleClick = jest.fn();
      render(<Card onClick={handleClick}>Clickable</Card>);
      
      const card = screen.getByText('Clickable').closest('div');
      expect(card).toHaveClass('cursor-pointer');
    });

    it('handles click events', () => {
      const handleClick = jest.fn();
      render(<Card onClick={handleClick}>Click me</Card>);
      
      const card = screen.getByText('Click me').closest('div')!;
      fireEvent.click(card);
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('handles multiple clicks', () => {
      const handleClick = jest.fn();
      render(<Card onClick={handleClick}>Multi click</Card>);
      
      const card = screen.getByText('Multi click').closest('div')!;
      fireEvent.click(card);
      fireEvent.click(card);
      fireEvent.click(card);
      
      expect(handleClick).toHaveBeenCalledTimes(3);
    });
  });

  describe('Custom Styling', () => {
    it('accepts custom className', () => {
      render(<Card className="custom-class">Custom</Card>);
      
      const card = screen.getByText('Custom').closest('div');
      expect(card).toHaveClass('custom-class');
    });

    it('merges custom className with default classes', () => {
      render(<Card className="custom-class">Merged</Card>);
      
      const card = screen.getByText('Merged').closest('div');
      expect(card).toHaveClass('card');
      expect(card).toHaveClass('custom-class');
    });

    it('allows overriding default styles', () => {
      render(<Card className="bg-red-500">Override</Card>);
      
      const card = screen.getByText('Override').closest('div');
      expect(card).toHaveClass('bg-red-500');
    });
  });

  describe('Props Forwarding', () => {
    it('forwards additional props', () => {
      render(<Card data-testid="test-card">Test</Card>);
      
      expect(screen.getByTestId('test-card')).toBeInTheDocument();
    });

    it('forwards aria attributes', () => {
      render(<Card role="button" aria-label="Card button">Aria</Card>);
      
      const card = screen.getByRole('button');
      expect(card).toHaveAttribute('aria-label', 'Card button');
    });

    it('forwards id attribute', () => {
      render(<Card id="unique-card">ID test</Card>);
      
      const card = screen.getByText('ID test').closest('div');
      expect(card).toHaveAttribute('id', 'unique-card');
    });

    it('forwards style attribute', () => {
      render(<Card style={{ margin: '10px' }}>Styled</Card>);
      
      const card = screen.getByText('Styled').closest('div');
      expect(card).toHaveStyle({ margin: '10px' });
    });
  });

  describe('Complex Children', () => {
    it('renders complex children', () => {
      render(
        <Card>
          <h2>Title</h2>
          <p>Description</p>
          <button>Action</button>
        </Card>
      );
      
      expect(screen.getByRole('heading', { name: 'Title' })).toBeInTheDocument();
      expect(screen.getByText('Description')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument();
    });

    it('renders nested components', () => {
      render(
        <Card>
          <Card>Nested card</Card>
        </Card>
      );
      
      expect(screen.getByText('Nested card')).toBeInTheDocument();
    });

    it('handles React fragments', () => {
      render(
        <Card>
          <>Fragment content</>
        </Card>
      );
      
      expect(screen.getByText('Fragment content')).toBeInTheDocument();
    });

    it('handles conditional rendering', () => {
      const showContent = true;
      render(
        <Card>
          {showContent && <span>Conditional content</span>}
          {!showContent && <span>Alternative content</span>}
        </Card>
      );
      
      expect(screen.getByText('Conditional content')).toBeInTheDocument();
      expect(screen.queryByText('Alternative content')).not.toBeInTheDocument();
    });
  });

  describe('Combination of Props', () => {
    it('combines hover and onClick', () => {
      const handleClick = jest.fn();
      render(<Card hover onClick={handleClick}>Hover + Click</Card>);
      
      const card = screen.getByText('Hover + Click').closest('div');
      expect(card).toHaveClass('hover:bg-white/10', 'transition-all', 'cursor-pointer');
      
      fireEvent.click(card!);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('combines hover, onClick, and custom className', () => {
      const handleClick = jest.fn();
      render(
        <Card hover onClick={handleClick} className="custom-style">
          All props
        </Card>
      );
      
      const card = screen.getByText('All props').closest('div');
      expect(card).toHaveClass('card');
      expect(card).toHaveClass('hover:bg-white/10', 'transition-all', 'cursor-pointer');
      expect(card).toHaveClass('custom-style');
      
      fireEvent.click(card!);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('combines all possible props', () => {
      const handleClick = jest.fn();
      render(
        <Card 
          hover
          onClick={handleClick}
          className="comprehensive-test"
          data-testid="full-card"
          role="button"
          aria-label="Full feature card"
          id="complete-card"
        >
          Complete feature test
        </Card>
      );
      
      const card = screen.getByTestId('full-card');
      expect(card).toHaveClass('card', 'hover:bg-white/10', 'cursor-pointer', 'comprehensive-test');
      expect(card).toHaveAttribute('role', 'button');
      expect(card).toHaveAttribute('aria-label', 'Full feature card');
      expect(card).toHaveAttribute('id', 'complete-card');
      
      fireEvent.click(card);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('Event Handling', () => {
    it('handles keyboard events when clickable', () => {
      const handleClick = jest.fn();
      render(<Card onClick={handleClick}>Keyboard accessible</Card>);
      
      const card = screen.getByText('Keyboard accessible').closest('div')!;
      fireEvent.keyDown(card, { key: 'Enter' });
      
      // Note: The component doesn't implement keyboard click handling,
      // this test verifies it doesn't crash
      expect(card).toBeInTheDocument();
    });

    it('handles mouse events', () => {
      const handleClick = jest.fn();
      render(<Card onClick={handleClick}>Mouse events</Card>);
      
      const card = screen.getByText('Mouse events').closest('div')!;
      
      fireEvent.mouseEnter(card);
      fireEvent.mouseLeave(card);
      fireEvent.click(card);
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('Edge Cases', () => {
    it('handles empty children', () => {
      render(<Card>{''}</Card>);
      
      const card = document.querySelector('.card');
      expect(card).toBeInTheDocument();
      expect(card).toHaveTextContent('');
    });

    it('handles null children', () => {
      render(<Card>{null}</Card>);
      
      const card = document.querySelector('.card');
      expect(card).toBeInTheDocument();
    });

    it('handles undefined children', () => {
      render(<Card>{undefined}</Card>);
      
      const card = document.querySelector('.card');
      expect(card).toBeInTheDocument();
    });

    it('handles zero as children', () => {
      render(<Card>{0}</Card>);
      
      expect(screen.getByText('0')).toBeInTheDocument();
    });

    it('handles false as children', () => {
      render(<Card>{false}</Card>);
      
      const card = document.querySelector('.card');
      expect(card).toBeInTheDocument();
      expect(card).toHaveTextContent('');
    });
  });
});