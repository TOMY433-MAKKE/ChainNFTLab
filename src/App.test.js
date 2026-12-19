// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ChainNFTLab title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ChainNFTLab/i);
    expect(titleElement).toBeInTheDocument();
});
