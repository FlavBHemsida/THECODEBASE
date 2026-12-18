import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import ErrorBoundary from '@/components/ErrorBoundary';
import { LanguageProvider } from '@/contexts/LanguageContext';

const Bomb = ({ explode }: { explode: boolean }) => {
  if (explode) throw new Error('boom');
  return <p>fine</p>;
};

const tree = (resetKey: string, explode: boolean) => (
  <LanguageProvider>
    <ErrorBoundary resetKey={resetKey}>
      <Bomb explode={explode} />
    </ErrorBoundary>
  </LanguageProvider>
);

describe('ErrorBoundary', () => {
  it('shows the fallback on a render error and recovers when resetKey changes', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const { rerender } = render(tree('/meny', true));
    expect(screen.getByRole('alert')).toBeInTheDocument();
    // Same route: stays failed.
    rerender(tree('/meny', false));
    expect(screen.getByRole('alert')).toBeInTheDocument();
    // Navigating away clears it.
    rerender(tree('/faq', false));
    expect(screen.getByText('fine')).toBeInTheDocument();
    vi.restoreAllMocks();
  });
});
