import { render, screen } from '@testing-library/react';
import { Badge } from '../Badge';

describe('Badge Component', () => {
  it('renders with default variant', () => {
    render(<Badge>Default Badge</Badge>);
    
    expect(screen.getByText('Default Badge')).toBeInTheDocument();
    expect(screen.getByText('Default Badge')).toHaveClass('bg-primary-100', 'text-primary-800', 'border-primary-200');
  });

  it('renders with secondary variant', () => {
    render(<Badge variant="secondary">Secondary Badge</Badge>);
    
    const badge = screen.getByText('Secondary Badge');
    expect(badge).toHaveClass('bg-gray-100', 'text-gray-800', 'border-gray-200');
  });

  it('renders with success variant', () => {
    render(<Badge variant="success">Success Badge</Badge>);
    
    const badge = screen.getByText('Success Badge');
    expect(badge).toHaveClass('bg-green-100', 'text-green-800', 'border-green-200');
  });

  it('renders with warning variant', () => {
    render(<Badge variant="warning">Warning Badge</Badge>);
    
    const badge = screen.getByText('Warning Badge');
    expect(badge).toHaveClass('bg-yellow-100', 'text-yellow-800', 'border-yellow-200');
  });

  it('renders with danger variant', () => {
    render(<Badge variant="danger">Danger Badge</Badge>);
    
    const badge = screen.getByText('Danger Badge');
    expect(badge).toHaveClass('bg-red-100', 'text-red-800', 'border-red-200');
  });

  it('applies custom className', () => {
    render(<Badge className="custom-class">Custom Badge</Badge>);
    
    const badge = screen.getByText('Custom Badge');
    expect(badge).toHaveClass('custom-class');
    expect(badge).toHaveClass('bg-primary-100'); // Default variant should still apply
  });

  it('passes through additional props', () => {
    render(<Badge data-testid="test-badge" title="Test Title">Badge with Props</Badge>);
    
    const badge = screen.getByTestId('test-badge');
    expect(badge).toHaveAttribute('title', 'Test Title');
    expect(badge).toHaveTextContent('Badge with Props');
  });

  it('has correct base classes', () => {
    render(<Badge>Base Classes</Badge>);
    
    const badge = screen.getByText('Base Classes');
    expect(badge).toHaveClass(
      'inline-flex',
      'items-center',
      'px-2.5',
      'py-0.5',
      'rounded-full',
      'text-xs',
      'font-medium',
      'border'
    );
  });

  it('renders children correctly', () => {
    render(
      <Badge>
        <span>Complex</span>
        <span> Content</span>
      </Badge>
    );
    
    expect(screen.getByText('Complex')).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('merges classNames correctly with cn utility', () => {
    render(<Badge variant="success" className="extra-margin">Test Badge</Badge>);
    
    const badge = screen.getByText('Test Badge');
    expect(badge).toHaveClass('bg-green-100', 'extra-margin');
  });
});