import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router';
import LandingPage from './LandingPage';

describe('LandingPage', () => {
  const renderWithRouter = () => {
    return render(
      <BrowserRouter>
        <LandingPage />
      </BrowserRouter>
    );
  };

  it('renders without crashing', () => {
    renderWithRouter();
    expect(screen.getByText(/Trade Smarter/i)).toBeInTheDocument();
  });

  it('renders the Header', () => {
    renderWithRouter();
    expect(screen.getAllByText('Paper Trading')[0]).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Log in/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Sign up/i })).toBeInTheDocument();
  });

  it('renders the Hero section', () => {
    renderWithRouter();
    expect(screen.getByText(/Invest Faster/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Get Started/i })).toBeInTheDocument();
  });

  it('renders the Features section', () => {
    renderWithRouter();
    expect(screen.getByText('Everything you need to trade')).toBeInTheDocument();
    expect(screen.getByText('Real-Time Market Watch')).toBeInTheDocument();
  });

  it('renders the Why Choose Us section', () => {
    renderWithRouter();
    expect(screen.getByText('Why choose Paper Trading?')).toBeInTheDocument();
    expect(screen.getByText('Low Latency')).toBeInTheDocument();
  });

  it('renders the Statistics section', () => {
    renderWithRouter();
    expect(screen.getByText('Active Traders')).toBeInTheDocument();
    expect(screen.getByText('1M+')).toBeInTheDocument();
  });

  it('renders the Testimonials section', () => {
    renderWithRouter();
    expect(screen.getByText('Loved by traders worldwide')).toBeInTheDocument();
    expect(screen.getByText('Sarah Jenkins')).toBeInTheDocument();
  });

  it('renders the CTA section', () => {
    renderWithRouter();
    expect(screen.getByText('Ready to Start Trading?')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Register Now/i })).toBeInTheDocument();
  });

  it('renders the Footer', () => {
    renderWithRouter();
    expect(screen.getByText(/All rights reserved/i)).toBeInTheDocument();
    expect(screen.getByText('Privacy Policy')).toBeInTheDocument();
  });
});
