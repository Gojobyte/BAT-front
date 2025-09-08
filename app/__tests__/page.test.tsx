import { render, screen } from '@testing-library/react';
import HomePage from '../page';

// Mock components
jest.mock('@/components/sections/Hero', () => ({
  Hero: function MockHero() {
    return <div data-testid="hero-section">Hero Section</div>;
  }
}));

jest.mock('@/components/sections/Stats', () => ({
  Stats: function MockStats() {
    return <div data-testid="stats-section">Stats Section</div>;
  }
}));

jest.mock('@/components/sections/Steps', () => ({
  Steps: function MockSteps() {
    return <div data-testid="steps-section">Steps Section</div>;
  }
}));

jest.mock('@/components/sections/LogoCloud', () => ({
  LogoCloud: function MockLogoCloud() {
    return <div data-testid="logocloud-section">Logo Cloud Section</div>;
  }
}));

describe('Home Page', () => {
  it('renders all main sections', () => {
    render(<HomePage />);
    
    expect(screen.getByTestId('hero-section')).toBeInTheDocument();
    expect(screen.getByTestId('stats-section')).toBeInTheDocument();
    expect(screen.getByTestId('steps-section')).toBeInTheDocument();
    expect(screen.getByTestId('logocloud-section')).toBeInTheDocument();
  });

  it('has correct page structure', () => {
    render(<HomePage />);
    
    // Main container should exist
    const mainContent = screen.getByTestId('hero-section').closest('div');
    expect(mainContent).toBeInTheDocument();
  });

  it('renders without crashing', () => {
    expect(() => render(<HomePage />)).not.toThrow();
  });
});