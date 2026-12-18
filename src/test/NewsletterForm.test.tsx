import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import NewsletterForm, { NEWSLETTER_WEBHOOK_URL } from '@/components/NewsletterForm';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const submit = (email: string) => {
  fireEvent.change(screen.getByLabelText('E-postadress'), { target: { value: email } });
  fireEvent.click(screen.getByRole('button'));
};

describe('NewsletterForm', () => {
  it('posts email and source, then shows success', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal('fetch', fetchMock);
    render(<NewsletterForm source="Footer" />);
    submit(' a@b.se ');
    await waitFor(() => expect(screen.getByText(/Tack!/)).toBeTruthy());
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(NEWSLETTER_WEBHOOK_URL);
    const body = JSON.parse(init.body);
    expect(body.email).toBe('a@b.se');
    expect(body.source).toBe('Footer');
  });

  it('shows error when the server rejects', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    render(<NewsletterForm source="Footer" />);
    submit('a@b.se');
    await waitFor(() => expect(screen.getByText(/Något gick fel/)).toBeTruthy());
  });

  it('disables the button while sending', async () => {
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(new Promise(() => {})));
    render(<NewsletterForm source="Footer" />);
    submit('a@b.se');
    await waitFor(() => expect((screen.getByRole('button') as HTMLButtonElement).disabled).toBe(true));
  });
});
