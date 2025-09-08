import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Card } from '@/components/ui/Card'

describe('Card Component', () => {
  it('renders card with children', () => {
    render(
      <Card>
        <h2>Card Title</h2>
        <p>Card content</p>
      </Card>
    )
    
    expect(screen.getByText('Card Title')).toBeInTheDocument()
    expect(screen.getByText('Card content')).toBeInTheDocument()
  })

  it('applies base card classes', () => {
    render(<Card data-testid="card">Card Content</Card>)
    const card = screen.getByTestId('card')
    expect(card).toHaveClass('card')
  })

  it('applies hover classes when hover prop is true', () => {
    render(<Card hover data-testid="card">Hoverable Card</Card>)
    const card = screen.getByTestId('card')
    expect(card).toHaveClass('hover:bg-white/10', 'transition-all', 'duration-200', 'cursor-pointer')
  })

  it('applies cursor-pointer when onClick is provided', () => {
    const handleClick = jest.fn()
    render(<Card onClick={handleClick} data-testid="card">Clickable Card</Card>)
    const card = screen.getByTestId('card')
    expect(card).toHaveClass('cursor-pointer')
  })

  it('handles click events', async () => {
    const handleClick = jest.fn()
    const user = userEvent.setup()
    
    render(<Card onClick={handleClick} data-testid="card">Click me</Card>)
    
    await user.click(screen.getByTestId('card'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('applies custom className', () => {
    render(<Card className="custom-card" data-testid="card">Custom Card</Card>)
    const card = screen.getByTestId('card')
    expect(card).toHaveClass('custom-card')
  })

  it('does not apply hover styles by default', () => {
    render(<Card data-testid="card">Regular Card</Card>)
    const card = screen.getByTestId('card')
    expect(card).not.toHaveClass('hover:bg-white/10')
  })

  it('combines hover and onClick classes correctly', () => {
    const handleClick = jest.fn()
    render(<Card hover onClick={handleClick} data-testid="card">Interactive Card</Card>)
    const card = screen.getByTestId('card')
    expect(card).toHaveClass('hover:bg-white/10', 'cursor-pointer')
  })
})