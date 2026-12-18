import { afterEach, describe, expect, it, vi } from 'vitest';
import { postJson, PostRejectedError } from '@/lib/postJson';

describe('postJson', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('sends the payload as JSON and resolves on a 200', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal('fetch', fetchMock);
    await postJson('https://example.test/hook', { a: 1 });
    expect(fetchMock).toHaveBeenCalledWith('https://example.test/hook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ a: 1 }),
      signal: expect.any(AbortSignal),
    });
  });

  it('throws when the server answers with an error status (e.g. n8n is down)', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    await expect(postJson('https://example.test/hook', {})).rejects.toThrow('500');
  });

  it('marks a server error as PostRejectedError, but a network failure or timeout is not', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 502 }));
    await expect(postJson('https://example.test/hook', {})).rejects.toBeInstanceOf(PostRejectedError);
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    await expect(postJson('https://example.test/hook', {})).rejects.not.toBeInstanceOf(PostRejectedError);
  });

  it('throws when the network fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    await expect(postJson('https://example.test/hook', {})).rejects.toThrow('Failed to fetch');
  });

  const hangingFetch = () =>
    vi.fn((_url: string, init: RequestInit) =>
      new Promise((_resolve, reject) => {
        init.signal?.addEventListener('abort', () => reject(init.signal?.reason ?? new Error('aborted')));
      }));

  it('gives up after 15 s with a thrown error (AbortSignal.timeout)', async () => {
    const ctrl = new AbortController();
    const original = (AbortSignal as { timeout?: unknown }).timeout;
    const spy = vi.fn().mockReturnValue(ctrl.signal);
    (AbortSignal as unknown as { timeout: unknown }).timeout = spy;
    try {
      vi.stubGlobal('fetch', hangingFetch());
      const pending = postJson('https://example.test/hook', {});
      ctrl.abort(new DOMException('timed out', 'TimeoutError'));
      await expect(pending).rejects.toThrow('timed out');
      expect(spy).toHaveBeenCalledWith(15000);
    } finally {
      (AbortSignal as unknown as { timeout: unknown }).timeout = original;
    }
  });

  it('falls back to AbortController + setTimeout when AbortSignal.timeout is missing', async () => {
    vi.useFakeTimers();
    const original = (AbortSignal as { timeout?: unknown }).timeout;
    (AbortSignal as unknown as { timeout: unknown }).timeout = undefined; // simulate an older browser
    try {
      vi.stubGlobal('fetch', hangingFetch());
      const pending = postJson('https://example.test/hook', {});
      const assertion = expect(pending).rejects.toBeDefined();
      await vi.advanceTimersByTimeAsync(15000);
      await assertion;
    } finally {
      (AbortSignal as unknown as { timeout: unknown }).timeout = original;
      vi.useRealTimers();
    }
  });
});
