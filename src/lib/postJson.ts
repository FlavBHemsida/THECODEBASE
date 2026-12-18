export const POST_TIMEOUT_MS = 15000;

/** The server answered, but with an error status (so we know the request was refused). */
export class PostRejectedError extends Error {
  constructor(public readonly status: number) {
    super(`Request failed (${status})`);
    this.name = 'PostRejectedError';
  }
}

const timeoutSignal = (ms: number): { signal: AbortSignal; cancel: () => void } => {
  if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
    return { signal: AbortSignal.timeout(ms), cancel: () => {} };
  }
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), ms);
  return { signal: controller.signal, cancel: () => clearTimeout(id) };
};

/**
 * POSTs `payload` as JSON. Throws when the network fails, the request takes
 * longer than 15 s, OR the server answers with an error status (fetch alone
 * only throws on network failure), so callers can treat "no throw" as "the
 * server accepted it".
 */
export const postJson = async (url: string, payload: unknown): Promise<Response> => {
  const { signal, cancel } = timeoutSignal(POST_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
    });
    if (!res.ok) throw new PostRejectedError(res.status);
    return res;
  } finally {
    cancel();
  }
};
