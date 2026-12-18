import { useState, useRef, useEffect } from 'react';
import { safeGet, safeSet } from '@/lib/safeStorage';
import { Volume2, VolumeX } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { isJourneyPath } from '@/lib/siteGate';

const MUSIC_SRC = '/audio/bg-music.opus';
const TARGET_VOLUME = 0.35;
const MUTE_STORAGE_KEY = 'fb-music-muted';
const INACTIVITY_MUTE_MS = 15000;

const BackgroundMusic = () => {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const pathnameRef = useRef(pathname);
  pathnameRef.current = pathname;
  const audioRef = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(() => safeGet('session', MUTE_STORAGE_KEY) === 'true');
  const [needsGesture, setNeedsGesture] = useState(false);
  const userMutedRef = useRef(muted);
  const scheduleAutoMuteRef = useRef<() => void>(() => {});
  const fadeTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Ramp the volume up from wherever it currently is to TARGET_VOLUME.
  const fadeIn = (audio: HTMLAudioElement) => {
    if (audio.dataset.fading === 'true') return;
    audio.dataset.fading = 'true';
    let vol = audio.volume;
    const finish = () => {
      if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
      delete audio.dataset.fading;
    };
    fadeTimerRef.current = setInterval(() => {
      vol = Math.min(vol + 0.05, TARGET_VOLUME);
      audio.volume = vol;
      // iOS Safari: audio.volume is read-only (always 1), so the write is
      // ignored. Skip the fade; the element is already audible once unmuted.
      if (Math.abs(audio.volume - vol) > 0.01 || vol >= TARGET_VOLUME) finish();
    }, 35);
  };

  // Unmute + play + fade in. On success the playback state is fully in sync:
  // gesture no longer needed, React `muted` matches the element, and the
  // inactivity timer starts (only now that something is actually playing).
  const beginPlayback = (audio: HTMLAudioElement) => {
    audio.muted = false;
    audio.volume = 0.01;
    return audio.play().then(() => {
      // User muted while play() was pending: stay silent, keep the icon muted.
      if (userMutedRef.current) {
        audio.muted = true;
        setNeedsGesture(false);
        setMuted(true);
        return;
      }
      setNeedsGesture(false);
      setMuted(false);
      fadeIn(audio);
      scheduleAutoMuteRef.current();
    });
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0;
    // Session-muted visitors start silent; unmuting later restores volume.
    audio.muted = userMutedRef.current;

    let started = false;
    const start = () => {
      if (started || userMutedRef.current) return;
      started = true;
      beginPlayback(audio).then(removeStartListeners, () => {
        // Rejected (e.g. not a real user activation): keep the listeners so the
        // next genuine gesture can try again.
        started = false;
        setNeedsGesture(true);
      });
    };

    // Only events that count as user activation on mobile (not touchstart,
    // pointerdown or wheel) can start playback; listeners stay until play() works.
    const interactionEvents: (keyof WindowEventMap)[] = ['click', 'touchend', 'pointerup', 'keydown'];
    const removeStartListeners = () => {
      interactionEvents.forEach((evt) => window.removeEventListener(evt, start));
      window.removeEventListener('flavorboss:hero-video-started', start);
    };
    interactionEvents.forEach((evt) => window.addEventListener(evt, start, { passive: true }));
    window.addEventListener('flavorboss:hero-video-started', start);

    // Try immediately (works if browser allows autoplay), then fall back to
    // the hero video's playing event, then to the first user interaction.
    start();

    // Mobile browsers (esp. iOS/Android Chrome) keep <audio> playing when the tab
    // is backgrounded or the screen is locked. Pause on hide, resume on return.
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (!audio.paused) {
          audio.dataset.wasPlaying = 'true';
          audio.pause();
        }
      } else if (audio.dataset.wasPlaying === 'true' && !userMutedRef.current) {
        delete audio.dataset.wasPlaying;
        audio.play().catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Auto-mute after 15s of no scroll/touch/click/key activity so the music
    // doesn't play on unattended forever. This only mutes (not pauses) and only
    // sets React state — it never touches sessionStorage, so it's not treated
    // as a real user preference and won't survive a refresh. The mute button
    // reflects it immediately so the visitor can see why it's silent and undo it.
    // The timer is only armed once playback has actually started.
    let inactivityTimer: ReturnType<typeof setTimeout> | null = null;
    const scheduleAutoMute = () => {
      if (inactivityTimer) clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(() => {
        // The journey has long text people read without interacting: never auto-mute there.
        if (isJourneyPath(pathnameRef.current)) return;
        if (!audio.paused && !audio.muted) {
          audio.muted = true;
          setMuted(true);
        }
      }, INACTIVITY_MUTE_MS);
    };
    scheduleAutoMuteRef.current = scheduleAutoMute;

    const handleActivity = () => {
      // Not playing yet, or already silenced (by the user or by this same
      // timer): leave it alone — only the button un-silences it.
      if (audio.paused || audio.muted) return;
      scheduleAutoMute();
    };
    const activityEvents: (keyof WindowEventMap)[] = ['pointerdown', 'touchstart', 'wheel', 'scroll', 'keydown', 'mousemove'];
    activityEvents.forEach((evt) => window.addEventListener(evt, handleActivity, { passive: true }));

    return () => {
      interactionEvents.forEach((evt) => window.removeEventListener(evt, start));
      window.removeEventListener('flavorboss:hero-video-started', start);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      activityEvents.forEach((evt) => window.removeEventListener(evt, handleActivity));
      if (inactivityTimer) clearTimeout(inactivityTimer);
      if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
      delete audio.dataset.fading;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const silent = muted || needsGesture;

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (silent) {
      // A click is a real user gesture, so play() is allowed here.
      userMutedRef.current = false;
      safeSet('session', MUTE_STORAGE_KEY, 'false');
      if (audio.paused) {
        // Autoplay was blocked, or the page reloaded while session-muted.
        beginPlayback(audio).catch(() => {});
      } else {
        // Already playing (auto-muted): restore the volume.
        audio.muted = false;
        if (audio.volume < TARGET_VOLUME) fadeIn(audio);
        setNeedsGesture(false);
        setMuted(false);
        scheduleAutoMuteRef.current();
      }
    } else {
      userMutedRef.current = true;
      audio.muted = true;
      setMuted(true);
      safeSet('session', MUTE_STORAGE_KEY, 'true');
    }
  };

  return (
    <>
      <audio ref={audioRef} src={MUSIC_SRC} loop preload="none" playsInline />
      <button
        onClick={toggle}
        className="fixed bottom-5 right-5 z-50 w-12 h-12 rounded-full bg-surface-dark flex items-center justify-center shadow-lg hover:scale-110 transition-transform border border-primary/30"
        aria-label={silent ? t('Slå på musiken', 'Unmute music') : t('Stäng av musiken', 'Mute music')}
      >
        {silent ? (
          <VolumeX className="w-5 h-5 text-primary" />
        ) : (
          <Volume2 className="w-5 h-5 text-primary" />
        )}
      </button>
    </>
  );
};

export default BackgroundMusic;
