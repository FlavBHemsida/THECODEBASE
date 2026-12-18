import { useRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import { useModalFocus } from '@/hooks/useModalFocus';

const Modal = ({ active, label, onEscape }: { active: boolean; label: string; onEscape?: () => void }) => {
  const ref = useRef<HTMLDivElement>(null);
  useModalFocus(active, ref, onEscape);
  return <div ref={ref} data-testid={label} />;
};

const Page = ({ a, b, onEscA, onEscB }: { a: boolean; b: boolean; onEscA?: () => void; onEscB?: () => void }) => (
  <div>
    <main data-testid="page">page</main>
    <Modal active={a} label="A" onEscape={onEscA} />
    <Modal active={b} label="B" onEscape={onEscB} />
  </div>
);

describe('useModalFocus', () => {
  it('keeps the page inert until the last overlapping modal closes', () => {
    const { rerender, getByTestId } = render(<Page a b={false} />);
    const page = getByTestId('page');
    expect(page).toHaveAttribute('inert');
    rerender(<Page a b />);
    expect(page).toHaveAttribute('inert');
    // A closes first: B is still open, so the page must stay inert.
    rerender(<Page a={false} b />);
    expect(page).toHaveAttribute('inert');
    rerender(<Page a={false} b={false} />);
    expect(page).not.toHaveAttribute('inert');
  });

  it('does not remove an inert attribute it did not set', () => {
    const { rerender, getByTestId } = render(<Page a={false} b={false} />);
    const page = getByTestId('page');
    page.setAttribute('inert', '');
    rerender(<Page a b={false} />);
    rerender(<Page a={false} b={false} />);
    expect(page).toHaveAttribute('inert');
  });

  it('sends Escape only to the top-most modal', () => {
    const escA = vi.fn();
    const escB = vi.fn();
    const { rerender } = render(<Page a b={false} onEscA={escA} onEscB={escB} />);
    rerender(<Page a b onEscA={escA} onEscB={escB} />);
    fireEvent.keyDown(document.body, { key: 'Escape' });
    expect(escB).toHaveBeenCalledTimes(1);
    expect(escA).not.toHaveBeenCalled();
    rerender(<Page a b={false} onEscA={escA} onEscB={escB} />);
    fireEvent.keyDown(document.body, { key: 'Escape' });
    expect(escA).toHaveBeenCalledTimes(1);
  });

  it('calls the latest onEscape callback', () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender } = render(<Page a b={false} onEscA={first} />);
    rerender(<Page a b={false} onEscA={second} />);
    fireEvent.keyDown(document.body, { key: 'Escape' });
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });
});
