/**
 * Idempotency key for a form submission.
 *
 * A request that timed out may still have reached the server. If the customer
 * presses Send again with the SAME content, we want the same id so the receiving
 * workflow can drop the duplicate. If they changed anything first, the id must
 * change too, or a correction would be mistaken for a duplicate and dropped.
 */
export interface RequestIdState {
  id: string;
  fingerprint: string;
}

export const requestIdFor = (
  current: RequestIdState | null,
  fingerprint: string,
  makeId: () => string,
): RequestIdState => (current && current.fingerprint === fingerprint ? current : { id: makeId(), fingerprint });
