/** Clamp a slide index into [0, length - 1]. Returns 0 for an empty list. */
export const clampIndex = (index: number, length: number): number => {
  if (length <= 0 || !Number.isFinite(index)) return 0;
  return Math.min(Math.max(Math.trunc(index), 0), length - 1);
};

/** Index of `param` in `labels`, or -1 when missing/invalid (e.g. ?year=abc). */
export const findYearIndex = (labels: readonly string[], param: string | null | undefined): number =>
  param ? labels.indexOf(param) : -1;

/** Returns `param` only if it is one of `labels`, otherwise undefined. */
export const validYearParam = (labels: readonly string[], param: string | null | undefined): string | undefined =>
  findYearIndex(labels, param) >= 0 ? (param as string) : undefined;

/**
 * Navigation lock for slide transitions. `lock()` blocks navigation until
 * `unlock()` is called, or automatically after `timeoutMs` (safety net so the
 * lock can never stay stuck if an exit animation never completes).
 */
export const createTransitionLock = (timeoutMs = 1500) => {
  let locked = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const clear = () => {
    if (timer !== undefined) clearTimeout(timer);
    timer = undefined;
  };
  const unlock = () => {
    locked = false;
    clear();
  };
  return {
    isLocked: () => locked,
    lock: () => {
      locked = true;
      clear();
      timer = setTimeout(unlock, timeoutMs);
    },
    unlock,
    dispose: clear,
  };
};
