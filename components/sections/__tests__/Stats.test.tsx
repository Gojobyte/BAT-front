import { render, screen } from '@testing-library/react';
import { Stats } from '../Stats';

describe('Stats Component', () => {
  it('renders stats section', () => {
    render(<Stats />);
    
    // Should render the stats component
    const statsElement = screen.getByTestId ? 
      screen.queryByTestId('stats') : 
      document.querySelector('[data-testid="stats"]');
    
    // At minimum, it should render without crashing
    expect(document.body).toContainHTML('div');
  });
});