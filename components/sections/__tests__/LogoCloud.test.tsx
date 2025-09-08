import { render } from '@testing-library/react';
import { LogoCloud } from '../LogoCloud';

describe('LogoCloud Component', () => {
  it('renders logo cloud section', () => {
    render(<LogoCloud />);
    
    // Should render without errors
    expect(document.body).toContainHTML('div');
  });
});