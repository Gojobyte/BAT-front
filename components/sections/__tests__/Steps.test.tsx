import { render } from '@testing-library/react';
import { Steps } from '../Steps';

describe('Steps Component', () => {
  it('renders without crashing', () => {
    render(<Steps />);
    
    // Component should render successfully
    expect(document.body).toContainHTML('div');
  });
});