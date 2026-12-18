// Launch date — bump this when you want to shift the countdown.
export const ADVENTURE_LAUNCH_DATE = new Date('2026-07-22T12:00:00+02:00');

export const isAdventureLive = () => Date.now() >= ADVENTURE_LAUNCH_DATE.getTime();

// Route that every "Vårt Äventyr" link points to. Forced to the coming-soon
// page for now. To bring back the launch switch, return
// `isAdventureLive() ? '/var-resa' : '/kommer-snart'` here.
export const COMING_SOON_PATH = '/kommer-snart';
export const useAdventurePath = () => COMING_SOON_PATH;
