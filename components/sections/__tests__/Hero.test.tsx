import { render, screen } from '@testing-library/react';
import { Hero } from '../Hero';

describe('Hero Component', () => {
  it('renders hero content correctly', () => {
    render(<Hero />);
    
    // The Hero component should render without crashing
    expect(screen.getByRole('heading', { name: /bienvenue à tous/i })).toBeInTheDocument();
  });
});