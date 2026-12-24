import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, RotateCcw, ChevronRight } from 'lucide-react';
import { MaskedHeading } from './MaskedHeading';

gsap.registerPlugin(ScrollTrigger);

interface HeroVideoShowcaseProps {
  onScrollDown?: () => void;
  onOpenEnrol?: () => void;
}

export const HeroVideoShowcase: React.FC<HeroVideoShowcaseProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const desktopVideoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const checkIsMobile = () => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia && window.matchMedia('(max-width: 767px)').matches) return true;
    return window.innerWidth < 768 || (window.innerWidth < 1024 && window.innerHeight > window.innerWidth);
  };

  const [isMobile, setIsMobile] = useState(checkIsMobile);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [isSkipping, setIsSkipping] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isEndingFrame, setIsEndingFrame] = useState(false);

  const isPlayingRef = useRef(false);
  const isStartingRef = useRef(false);
  const isFastSkippingRef = useRef(false);
  const hasCompletedRef = useRef(false);
  const isEndingFrameRef = useRef(false);
  const isLoadedRef = useRef(false);
  const scrollIntensityRef = useRef(0);
  const currentRateRef = useRef(1.0);
  const skipTargetRateRef = useRef(7.5);
  const touchStartYRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const skipTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const blobUrlRef = useRef<string | null>(null);
  const playRejectedRef = useRef(false);

  const skipActionRef = useRef<() => void>(() => {});
  const replayActionRef = useRef<() => void>(() => {});

  useEffect(() => {
    const handleResize = () => {
      const mobile = checkIsMobile();
      setIsMobile((prev) => {
        if (prev !== mobile) {
          if (mobile) {
            desktopVideoRef.current?.pause();
          } else {
            mobileVideoRef.current?.pause();
          }
          return mobile;
        }
        return prev;
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const getActiveVideo = () => (isMobile ? mobileVideoRef.current : desktopVideoRef.current);

    // 1. Reset state on mount or breakpoint change
    (window as any).__heroVideoCompleted = false;
    hasCompletedRef.current = false;
    isPlayingRef.current = false;
    isStartingRef.current = false;
    isFastSkippingRef.current = false;
    isLoadedRef.current = false;
    playRejectedRef.current = false;
    scrollIntensityRef.current = 0;
    currentRateRef.current = 1.0;
    setIsLoaded(false);
    setLoadProgress(0);
    setIsCompleted(false);
    setHasStarted(false);
    setIsSkipping(false);

    const activeVid = getActiveVideo();
    const inactiveVid = isMobile ? desktopVideoRef.current : mobileVideoRef.current;

    if (inactiveVid) {
      inactiveVid.pause();
      inactiveVid.currentTime = 0;
      inactiveVid.playbackRate = 1.0;
    }

    if (activeVid) {
      activeVid.pause();
      activeVid.currentTime = 0;
      activeVid.playbackRate = 1.0;
    }

    if (overlayRef.current) {
      overlayRef.current.style.display = 'flex';
      overlayRef.current.style.opacity = '1';
      overlayRef.current.style.pointerEvents = 'auto';
      overlayRef.current.style.transform = 'none';
    }

    (window as any).__scrollLocked = true;
    if ((window as any).__lenis) {
      (window as any).__lenis.stop();
      (window as any).__lenis.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    // Broadcast reset event so Navbar and main-content are initially hidden
    window.dispatchEvent(new CustomEvent('lenor-hero-reset'));

    const stopTicker = () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };

    const clearSkipTimer = () => {
      if (skipTimeoutRef.current) {
        clearTimeout(skipTimeoutRef.current);
        skipTimeoutRef.current = null;
      }
    };

    // 2. Finish Hero and Unlock Page for the rest of the site
    const finishHeroAndUnlock = (autoScrollDown: boolean) => {
      if (hasCompletedRef.current) return;
      hasCompletedRef.current = true;
      isPlayingRef.current = false;
      isStartingRef.current = false;
      isFastSkippingRef.current = false;
      clearSkipTimer();
      stopTicker();
      setIsSkipping(false);
      setIsCompleted(true);

      // Detach non-passive scroll interceptors so rest of site scrolls natively
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);

      [mobileVideoRef.current, desktopVideoRef.current].forEach((vid) => {
        if (!vid) return;
        vid.playbackRate = 1.0;
        vid.pause();
        const dur = (vid.duration && !isNaN(vid.duration) && vid.duration > 0) ? vid.duration : 10.0;
        try {
          vid.currentTime = Math.max(0, dur - 0.15);
        } catch {
          // ignore
        }
      });

      if (overlayRef.current) {
        gsap.killTweensOf(overlayRef.current);
        overlayRef.current.style.display = 'none';
        overlayRef.current.style.opacity = '0';
        overlayRef.current.style.pointerEvents = 'none';
      }

      // Signal completion so Navbar & main-content show!
      (window as any).__heroVideoCompleted = true;
      window.dispatchEvent(new CustomEvent('lenor-hero-completed'));

      // Unlock scroll across window, body, and Lenis
      (window as any).__scrollLocked = false;
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';

      if (autoScrollDown) {
        if ((window as any).__lenis) {
          (window as any).__lenis.start();
          (window as any).__lenis.scrollTo(window.innerHeight, { duration: 1.2 });
        } else {
          window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
        }
      } else {
        if ((window as any).__lenis) {
          (window as any).__lenis.start();
          (window as any).__lenis.scrollTo(0, { immediate: true });
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }

      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 300);
    };

    // 3. RAF Ticker: smoothly ramps playback speed for both scroll-boost and Skip Intro fast-forward
    const tick = () => {
      rafIdRef.current = null;
      const vid = getActiveVideo();
      if (!vid || hasCompletedRef.current) return;

      if (isPlayingRef.current) {
        let targetRate = 1.0;

        if (isFastSkippingRef.current) {
          // Very fast smooth forward playback through remaining frames
          targetRate = skipTargetRateRef.current;
          currentRateRef.current += (targetRate - currentRateRef.current) * 0.35;
        } else {
          scrollIntensityRef.current = Math.min(scrollIntensityRef.current * 0.92, 160);
          if (scrollIntensityRef.current < 0.01) scrollIntensityRef.current = 0;
          const maxBoostRate = checkIsMobile() ? 2.25 : 3.5;
          targetRate = Math.min(Math.max(1.0, 1.0 + scrollIntensityRef.current * 0.012), maxBoostRate);
          currentRateRef.current += (targetRate - currentRateRef.current) * 0.2;
        }

        const safeRate = Math.min(Math.max(1.0, Number(currentRateRef.current.toFixed(2))), 8.0);
        const rateThreshold = checkIsMobile() ? 0.25 : 0.08;
        if (Math.abs(vid.playbackRate - safeRate) >= rateThreshold) {
          try {
            vid.playbackRate = safeRate;
          } catch {
            // Fallback to lower supported rate on strict browsers
            vid.playbackRate = Math.min(safeRate, 4.0);
          }
        }

        if (vid.duration && !isEndingFrameRef.current && vid.currentTime >= vid.duration - 2.3) {
          isEndingFrameRef.current = true;
          setIsEndingFrame(true);
        }

        const finishOffset = isFastSkippingRef.current ? 0.18 : 0.45;
        if (vid.duration && vid.currentTime >= vid.duration - finishOffset) {
          finishHeroAndUnlock(!isFastSkippingRef.current);
          return;
        }
      }

      if (!hasCompletedRef.current && (isPlayingRef.current || isStartingRef.current || isFastSkippingRef.current)) {
        rafIdRef.current = requestAnimationFrame(tick);
      }
    };

    const startTicker = () => {
      if (!rafIdRef.current && !hasCompletedRef.current) {
        rafIdRef.current = requestAnimationFrame(tick);
      }
    };

    // 4. Start Video Playback on First Scroll
    const startPlayback = () => {
      if (isPlayingRef.current || isStartingRef.current || hasCompletedRef.current) return;
      const vid = getActiveVideo();
      if (!vid) return;

      isStartingRef.current = true;
      if (vid.currentTime > 0.05) {
        vid.currentTime = 0;
      }

      // On mobile (< 768px), call play() synchronously inside the gesture before GSAP animations
      // so iPhone Low Power Mode does not expire the user-gesture token.
      if (window.innerWidth < 768) {
        vid.play().then(() => {
          playRejectedRef.current = false;
        }).catch(() => {
          playRejectedRef.current = true;
        });
      }

      const triggerPlay = () => {
        if (hasCompletedRef.current || isPlayingRef.current) return;
        isPlayingRef.current = true;
        isStartingRef.current = false;
        setHasStarted(true);
        startTicker();
        const currentVid = getActiveVideo();
        if (currentVid) {
          currentVid.play().catch(() => {
            // Browser blocked autoplay (e.g. Low Power Mode): allow direct scroll-scrubbing fallback
            playRejectedRef.current = true;
          });
        }
      };

      if (overlayRef.current) {
        gsap.killTweensOf(overlayRef.current);
        const tl = gsap.timeline();
        tl.to(overlayRef.current, {
          opacity: 0,
          y: -15,
          duration: 0.25,
          ease: 'power1.inOut',
          pointerEvents: 'none',
          onComplete: () => {
            if (overlayRef.current) {
              overlayRef.current.style.display = 'none';
            }
            triggerPlay();
          }
        });
        tl.call(triggerPlay, [], 0.16);
      } else {
        triggerPlay();
      }
    };

    // 5. Handle Scroll Delta
    const handleScrollInput = (delta: number) => {
      if (!isLoadedRef.current || hasCompletedRef.current || isFastSkippingRef.current || window.scrollY > 15) return;

      if (!isPlayingRef.current && !isStartingRef.current) {
        startPlayback();
        return;
      }

      if (isPlayingRef.current) {
        scrollIntensityRef.current = Math.min(scrollIntensityRef.current + Math.abs(delta), 160);
        const vid = getActiveVideo();
        if (vid && playRejectedRef.current) {
          const dur = (vid.duration && !isNaN(vid.duration) && vid.duration > 0) ? vid.duration : 10.0;
          const step = Math.max(0.08, Math.abs(delta) * 0.012);
          try {
            vid.currentTime = Math.min(dur, vid.currentTime + step);
          } catch {
            // ignore seek errors
          }
          if (vid.currentTime >= dur - 0.35) {
            finishHeroAndUnlock(true);
          }
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (hasCompletedRef.current || window.scrollY > 15) return;
      e.preventDefault();
      handleScrollInput(e.deltaY);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (hasCompletedRef.current || window.scrollY > 15) return;
      touchStartYRef.current = e.touches[0].clientY;

      // Mobile Low Power Mode unlock: retry play() synchronously on touch
      if (window.innerWidth < 768 && isLoadedRef.current) {
        const vid = getActiveVideo();
        if (vid && (playRejectedRef.current || (isPlayingRef.current && vid.paused))) {
          vid.play().then(() => {
            playRejectedRef.current = false;
          }).catch(() => {});
        }
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (hasCompletedRef.current || window.scrollY > 15) return;
      e.preventDefault();
      const currentY = e.touches[0].clientY;
      const deltaY = (touchStartYRef.current - currentY) * 2.2;
      touchStartYRef.current = currentY;
      handleScrollInput(deltaY);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (hasCompletedRef.current || window.scrollY > 15) return;
      if (['ArrowDown', 'PageDown', 'Space'].includes(e.code)) {
        e.preventDefault();
        handleScrollInput(35);
      }
    };

    const attachScrollInterceptors = () => {
      window.addEventListener('wheel', onWheel, { passive: false });
      window.addEventListener('touchstart', onTouchStart, { passive: true });
      window.addEventListener('touchmove', onTouchMove, { passive: false });
      window.addEventListener('keydown', onKeyDown, { passive: false });
    };

    attachScrollInterceptors();

    // 6. Fast-forward Skip Intro: smoothly plays through remaining frames at high speed to the final frame
    skipActionRef.current = () => {
      if (hasCompletedRef.current || isFastSkippingRef.current) return;
      const vid = getActiveVideo();
      if (!vid) {
        finishHeroAndUnlock(false);
        return;
      }

      isFastSkippingRef.current = true;
      isStartingRef.current = false;
      setIsSkipping(true);
      setHasStarted(true);

      const dur = (vid.duration && !isNaN(vid.duration) && vid.duration > 0) ? vid.duration : 10.0;
      const remaining = Math.max(0.2, dur - vid.currentTime);

      // Already right near the end: finish immediately without stalling
      if (remaining <= 0.25) {
        finishHeroAndUnlock(false);
        return;
      }

      // Target ~0.85s-1.25s fast-forward playback within browser-supported rate [5.5x..8.0x]
      skipTargetRateRef.current = Math.min(8.0, Math.max(5.5, remaining / 0.85));
      currentRateRef.current = Math.max(currentRateRef.current, 4.0);

      if (overlayRef.current) {
        gsap.killTweensOf(overlayRef.current);
        gsap.to(overlayRef.current, {
          opacity: 0,
          y: -15,
          duration: 0.16,
          ease: 'power2.out',
          pointerEvents: 'none',
          onComplete: () => {
            if (overlayRef.current) {
              overlayRef.current.style.display = 'none';
            }
          }
        });
      }

      isPlayingRef.current = true;
      try {
        vid.playbackRate = Math.min(skipTargetRateRef.current, 8.0);
      } catch {
        vid.playbackRate = 4.0;
      }

      vid.play().catch(() => {
        finishHeroAndUnlock(false);
      });
      startTicker();

      // Safety watchdog so fast-forward never hangs on slow decoders or buffered stalls
      clearSkipTimer();
      skipTimeoutRef.current = setTimeout(() => {
        if (!hasCompletedRef.current) {
          finishHeroAndUnlock(false);
        }
      }, 2200);
    };

    // 7. Replay Hero: re-locks page and restores scroll-driven playback & Skip Intro
    replayActionRef.current = () => {
      const vid = getActiveVideo();
      if (!vid) return;

      clearSkipTimer();
      stopTicker();
      (window as any).__heroVideoCompleted = false;
      (window as any).__scrollLocked = true;

      if ((window as any).__lenis) {
        (window as any).__lenis.stop();
        (window as any).__lenis.scrollTo(0, { immediate: true });
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';

      window.dispatchEvent(new CustomEvent('lenor-hero-reset'));

      hasCompletedRef.current = false;
      isEndingFrameRef.current = false;
      isFastSkippingRef.current = false;
      isStartingRef.current = false;
      isPlayingRef.current = true;
      isLoadedRef.current = true;
      scrollIntensityRef.current = 0;
      currentRateRef.current = 1.0;
      setIsSkipping(false);
      setIsCompleted(false);
      setIsEndingFrame(false);
      setHasStarted(true);

      attachScrollInterceptors();

      vid.pause();
      vid.currentTime = 0;
      vid.playbackRate = 1.0;
      vid.play().catch(() => {});
      startTicker();

      if (overlayRef.current) {
        gsap.killTweensOf(overlayRef.current);
        overlayRef.current.style.display = 'none';
        overlayRef.current.style.opacity = '0';
        overlayRef.current.style.pointerEvents = 'none';
      }
    };

    // Native ended listener
    const onEnded = () => {
      finishHeroAndUnlock(!isFastSkippingRef.current);
    };
    const currentActive = getActiveVideo();
    currentActive?.addEventListener('ended', onEnded);

    // 8. Full-video download & buffer tracking before opening experience
    let readyTriggered = false;
    let isDisposed = false;
    const abortController = new AbortController();

    const unlockWhenReady = () => {
      if (readyTriggered || isDisposed) return;
      readyTriggered = true;

      setLoadProgress(100);
      isLoadedRef.current = true;
      const vid = getActiveVideo();
      if (vid) {
        try {
          vid.currentTime = 0;
        } catch {
          // ignore
        }
      }

      setTimeout(() => {
        if (!isDisposed) setIsLoaded(true);
      }, 250);
    };

    const videoSrc = isMobile ? '/hero-scroll-mobile.mp4?v=2' : '/Hero-scroll.mp4?v=2';
    let fallbackTimer: ReturnType<typeof setInterval> | null = null;

    const loadDirectVideoFallback = () => {
      if (!currentActive || isDisposed) {
        unlockWhenReady();
        return;
      }
      const onCanPlayThrough = () => {
        if (fallbackTimer) clearInterval(fallbackTimer);
        unlockWhenReady();
      };
      currentActive.addEventListener('canplaythrough', onCanPlayThrough, { once: true });
      currentActive.src = videoSrc;
      currentActive.load();

      let pct = 10;
      fallbackTimer = setInterval(() => {
        if (isDisposed || readyTriggered) {
          if (fallbackTimer) clearInterval(fallbackTimer);
          return;
        }
        if (currentActive.readyState >= 4) {
          if (fallbackTimer) clearInterval(fallbackTimer);
          unlockWhenReady();
          return;
        }
        pct = Math.min(95, pct + 3);
        setLoadProgress(pct);
      }, 250);
    };

    const preloadFullVideo = async () => {
      if (!currentActive) {
        unlockWhenReady();
        return;
      }

      try {
        const res = await fetch(videoSrc, { signal: abortController.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const contentLength = Number(res.headers.get('content-length') || 0);
        const reader = res.body?.getReader();

        let blob: Blob;
        if (reader) {
          const chunks: Uint8Array[] = [];
          let received = 0;
          let fallbackPct = 5;

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (value) {
              chunks.push(value);
              received += value.byteLength;
              if (contentLength > 0) {
                const pct = Math.min(97, Math.round((received / contentLength) * 97));
                setLoadProgress(pct);
              } else {
                fallbackPct = Math.min(92, fallbackPct + 4);
                setLoadProgress(fallbackPct);
              }
            }
          }
          blob = new Blob(chunks as BlobPart[], { type: 'video/mp4' });
        } else {
          setLoadProgress(60);
          blob = await res.blob();
        }

        if (isDisposed) return;

        if (blobUrlRef.current) {
          URL.revokeObjectURL(blobUrlRef.current);
        }
        const objectUrl = URL.createObjectURL(blob);
        blobUrlRef.current = objectUrl;

        const onDecoded = () => unlockWhenReady();
        currentActive.addEventListener('canplay', onDecoded, { once: true });
        currentActive.addEventListener('loadeddata', onDecoded, { once: true });
        currentActive.src = objectUrl;
        currentActive.load();

        if (currentActive.readyState >= 2) {
          unlockWhenReady();
        }
      } catch (err: any) {
        if (err?.name === 'AbortError' || isDisposed) return;
        loadDirectVideoFallback();
      }
    };

    preloadFullVideo();

    const skipToSectionHash = (hash: string) => {
      const targetId = hash.replace(/^#/, '');
      if (!targetId) return;
      finishHeroAndUnlock(false);
      setTimeout(() => {
        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;
        if ((window as any).__lenis) {
          (window as any).__lenis.scrollTo(targetEl, { offset: -80, duration: 0.9 });
        } else {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    };

    if (window.location.hash === '#faqs' || window.location.hash === '#programmes') {
      skipToSectionHash(window.location.hash);
    }

    const onSkipToHash = (e: Event) => {
      const hash = (e as CustomEvent<{ hash?: string }>).detail?.hash;
      if (hash) skipToSectionHash(hash);
    };
    window.addEventListener('lenor-hero-skip-to-hash', onSkipToHash);

    return () => {
      window.removeEventListener('lenor-hero-skip-to-hash', onSkipToHash);
      isDisposed = true;
      abortController.abort();
      if (fallbackTimer) clearInterval(fallbackTimer);
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
      clearSkipTimer();
      stopTicker();
      currentActive?.removeEventListener('ended', onEnded);

      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);

      (window as any).__heroVideoCompleted = false;
      (window as any).__scrollLocked = false;
      if ((window as any).__lenis) {
        (window as any).__lenis.start();
      }
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isMobile]);

  const handleReplay = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    replayActionRef.current();
  };

  const handleSkip = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    skipActionRef.current();
  };

  return (
    <div
      id="hero-scroll-container"
      ref={containerRef}
      className="relative w-full h-screen bg-black overflow-hidden select-none"
    >
      {/* Background Cinematic Video Elements (active breakpoint preloaded fully into memory) */}
      {/* 1. Mobile Portrait Video (< 768px) */}
      <video
        ref={mobileVideoRef}
        poster="/assets/hero/hero-poster-mobile-v2.webp"
        preload="auto"
        muted
        playsInline
        className={`block md:hidden w-full h-full object-contain transition-transform duration-700 ease-out ${isEndingFrame || isCompleted ? 'scale-100' : 'scale-[1.22]'} pointer-events-none transform-gpu will-change-transform`}
      />

      {/* 2. Desktop Landscape Video (>= 768px) */}
      <video
        ref={desktopVideoRef}
        poster="/assets/hero/hero-poster-v2.webp"
        preload="auto"
        muted
        playsInline
        className="hidden md:block w-full h-full object-cover pointer-events-none transform-gpu will-change-transform"
      />

      {/* Brand Logo in Top-Left — Visible while video is active; hands over to main Navbar on completion */}
      {!isCompleted && (
        <div className="absolute top-5 left-5 sm:top-6 sm:left-8 z-40 flex items-center gap-2.5 pointer-events-auto select-none pt-[env(safe-area-inset-top)]">
          <img
            src="/assets/brand/lenor-logo-mark.webp"
            alt="Lenor Academy"
            className="h-6 sm:h-7 w-auto object-contain brightness-105 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/assets/brand/White_Lenor_OG_Logo_Master_File.webp';
            }}
          />
          <span className="tracking-[0.06em] font-black uppercase text-sm sm:text-base text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            LENOR ACADEMY®
          </span>
        </div>
      )}

      {/* Skip Intro Button (Top-Right) — Triggers very fast playback to the last frame */}
      {isLoaded && !isCompleted && !isSkipping && (
        <button
          type="button"
          onClick={handleSkip}
          className="absolute top-5 right-5 sm:top-6 sm:right-8 z-50 mt-[env(safe-area-inset-top)] px-4 py-2 rounded-full bg-black/60 hover:bg-white text-neutral-200 hover:text-black border border-white/20 hover:border-white text-xs font-mono tracking-wider uppercase transition-all duration-300 backdrop-blur-md flex items-center gap-1.5 cursor-pointer shadow-2xl group"
          aria-label="Skip video intro"
        >
          <span className="font-bold">Skip Intro</span>
          <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      )}

      {/* Minimalist Cinema Equipment Loading Screen */}
      <div
        className={`absolute inset-0 z-40 flex flex-col items-center justify-center bg-black transition-all duration-700 ease-out select-none ${isLoaded ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100 pointer-events-auto scale-100'
          }`}
      >
        <div className="flex flex-col items-center justify-center text-center px-4 max-w-lg w-full">
          {/* Camera Equipments Row */}
          <div className="relative w-full max-w-[320px] sm:max-w-[420px] mb-2 flex items-center justify-center">
            <img
              src="/assets/hero/camera-equipments.webp"
              alt="Cinema Equipments"
              className="w-full h-auto object-contain filter drop-shadow-[0_0_24px_rgba(255,255,255,0.2)] brightness-110 contrast-105"
            />
            <div className="absolute inset-0 bg-white/5 blur-2xl rounded-full pointer-events-none" />
          </div>

          {/* Hairline Luminous Progress Bar */}
          <div className="w-32 sm:w-44 h-[1.5px] bg-white/10 rounded-full overflow-hidden relative mt-4 mb-4">
            <div
              className="h-full bg-gradient-to-r from-neutral-400 via-white to-neutral-200 transition-all duration-300 ease-out rounded-full shadow-[0_0_10px_rgba(255,255,255,0.85)]"
              style={{ width: `${loadProgress}%` }}
            />
          </div>

          {/* Sole Text: "Preparing your Experience" */}
          <p className="text-[11px] sm:text-xs font-sans tracking-[0.3em] uppercase text-neutral-400 font-light">
            Preparing your Experience
          </p>
        </div>
      </div>

      {/* First Frame MaskedHeading Overlay (Fades out smoothly on first scroll or Skip Intro) */}
      <div
        ref={overlayRef}
        className={`absolute inset-0 z-20 flex flex-col items-center justify-center px-4 sm:px-8 select-none bg-black will-change-[opacity,transform] ${isLoaded && !hasStarted ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      >
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center">
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.3em] uppercase text-neutral-400 mb-3 block">
            Academy of Media &amp; Cinema Arts
          </span>

          {/* Mobile Masked Heading (Strictly uses mobile portrait poster) */}
          <div className="block md:hidden w-full" aria-hidden="true">
            <MaskedHeading
              text="LENOR ACADEMY"
              tag="div"
              mediaType="image"
              src="/assets/hero/hero-poster-mobile-v2.webp"
              fillScale={1.15}
              parallax={30}
              reveal="rise"
              trigger="view"
              spotlight={true}
              spotlightRadius={180}
              outline={true}
              outlineColor="rgba(255, 255, 255, 0.45)"
              outlineWidth={1}
              weight={900}
              tracking={-0.03}
              textScale={0.105}
              className="font-black uppercase tracking-tight drop-shadow-2xl"
            />
          </div>

          {/* Desktop Masked Heading (Strictly uses desktop landscape poster) */}
          <div className="hidden md:block w-full" aria-hidden="true">
            <MaskedHeading
              text="LENOR ACADEMY"
              tag="div"
              mediaType="image"
              src="/assets/hero/hero-poster-v2.webp"
              fillScale={1.3}
              parallax={30}
              reveal="rise"
              trigger="view"
              spotlight={true}
              spotlightRadius={180}
              outline={true}
              outlineColor="rgba(255, 255, 255, 0.45)"
              outlineWidth={1}
              weight={900}
              tracking={-0.03}
              textScale={0.105}
              className="font-black uppercase tracking-tight drop-shadow-2xl"
            />
          </div>

          <div className="text-xs sm:text-sm font-sans tracking-[0.25em] uppercase text-neutral-300 mt-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-white/40" />
            <span>Learn What You Love</span>
            <span className="w-8 h-[1px] bg-white/40" />
          </div>

          <div className="mt-8 sm:mt-12 flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-neutral-400">
            <ArrowDown className="w-4 h-4 text-white animate-bounce" />
            <span className="text-white font-bold tracking-widest block md:hidden">
              Swipe to Play Experience
            </span>
            <span className="text-white font-bold tracking-widest hidden md:block">
              Scroll to Play Experience
            </span>
          </div>
        </div>
      </div>

      {/* Replay Pill when user scrolls back to top after completing */}
      {isCompleted && (
        <button
          type="button"
          onClick={handleReplay}
          className="absolute bottom-8 sm:bottom-8 bottom-[max(2rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-30 px-6 py-2.5 rounded-full bg-black/60 hover:bg-white text-white hover:text-black border border-white/25 hover:border-white text-xs font-mono tracking-widest uppercase flex items-center gap-2 backdrop-blur-md transition-all duration-300 cursor-pointer shadow-2xl group"
          aria-label="Replay hero video from start"
        >
          <RotateCcw className="w-3.5 h-3.5 transition-transform duration-500 group-hover:-rotate-180" />
          <span className="font-bold">Replay Video</span>
        </button>
      )}
    </div>
  );
};

export default HeroVideoShowcase;
