'use client';

import React, { memo, useEffect, useLayoutEffect, useRef } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkBadge01Icon, FingerPrintIcon } from '@hugeicons/core-free-icons';

import './ReflectiveCard.css';

const THEMES: Record<string, Record<string, string>> = {
  dark: {
    '--rc-base': '#000000',
    '--rc-shadow': '0 12px 24px -8px rgba(0, 0, 0, 0.75)',
    '--rc-ink': '#ffffff',
    '--rc-muted': 'rgba(255, 255, 255, 0.7)',
    '--rc-tile': 'linear-gradient(180deg, #18181b 0%, #08080a 100%)',
    '--rc-tile-edge': 'rgba(255, 255, 255, 0.1)',
    '--rc-tile-highlight': 'rgba(255, 255, 255, 0.2)',
    '--rc-tile-shadow': '0 2px 8px -2px rgba(0, 0, 0, 0.8)',
    '--rc-rim': 'rgba(255, 255, 255, 0.14)',
    '--rc-rim-highlight': 'rgba(255, 255, 255, 0.28)'
  },
  light: {
    '--rc-base': '#e7e7ea',
    '--rc-shadow': '0 12px 24px -10px rgba(24, 24, 27, 0.22)',
    '--rc-ink': '#18181b',
    '--rc-muted': 'rgba(24, 24, 27, 0.6)',
    '--rc-tile': 'linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)',
    '--rc-tile-edge': 'rgba(24, 24, 27, 0.08)',
    '--rc-tile-highlight': 'rgba(255, 255, 255, 1)',
    '--rc-tile-shadow': '0 2px 8px -3px rgba(24, 24, 27, 0.2)',
    '--rc-rim': 'rgba(24, 24, 27, 0.08)',
    '--rc-rim-highlight': 'rgba(255, 255, 255, 0.8)'
  }
};

const INTRO_MS = 1400;
const SCROLL_COOLDOWN_MS = 140;

// Shared lightweight scroll tracker across all ReflectiveCard instances so scrolling fast
// never wakes hover tilt animations or forces getBoundingClientRect() reflows underneath the cursor.
let lastScrollTimestamp = 0;
let scrollListenersInstalled = false;

const installGlobalScrollTracker = () => {
  if (scrollListenersInstalled || typeof window === 'undefined') return;
  scrollListenersInstalled = true;
  const markScroll = () => {
    lastScrollTimestamp = performance.now();
  };
  window.addEventListener('scroll', markScroll, { passive: true, capture: true });
  window.addEventListener('wheel', markScroll, { passive: true });
  window.addEventListener('touchmove', markScroll, { passive: true });
};

const isScrollingRecently = () => performance.now() - lastScrollTimestamp < SCROLL_COOLDOWN_MS;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const toPx = (value?: number | string) => {
  if (typeof value === 'number') return `${value}px`;
  return value ?? '';
};

export type ReflectivePreset =
  | 'default'
  | 'gold'
  | 'bursts'
  | 'stars'
  | 'shards'
  | 'cosmos'
  | 'rainbow'
  | 'swirl'
  | 'glitter';

export interface ReflectiveCardProps {
  name?: string;
  role?: string;
  badge?: string;
  status?: string;
  statusColor?: string;
  idLabel?: string;
  idValue?: string;
  children?: React.ReactNode;
  theme?: 'dark' | 'light';
  preset?: ReflectivePreset;
  videoSrc?: string;
  webcam?: boolean;
  onWebcamError?: (error: Error) => void;
  tint?: string;
  metalness?: number;
  roughness?: number;
  blurStrength?: number;
  grayscale?: number;
  warp?: number;
  warpScale?: number;
  shine?: number;
  bevel?: number;
  glare?: number;
  enableTilt?: boolean;
  tiltStrength?: number;
  intro?: boolean;
  width?: number | string;
  height?: number | string;
  radius?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const ReflectiveCard: React.FC<ReflectiveCardProps> = ({
  name = 'Alexander Doe',
  role = 'Senior Developer',
  badge = 'Verified',
  status = 'Active',
  statusColor = '#22c55e',
  idLabel = 'ID number',
  idValue = '8901 2345 6789',
  children,
  theme = 'dark',
  preset = 'default',
  tint,
  roughness = 0.3,
  shine = 1,
  glare = 0.5,
  enableTilt = true,
  tiltStrength = 12,
  intro = true,
  width = 320,
  height = 500,
  radius = 24,
  className = '',
  style
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  const palette = theme === 'light' ? 'light' : 'dark';
  const settingsRef = useRef({
    enableTilt,
    tiltStrength: clamp(tiltStrength, 0, 30),
    intro
  });
  settingsRef.current = {
    enableTilt,
    tiltStrength: clamp(tiltStrength, 0, 30),
    intro
  };

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.style.setProperty('--rc-presence', '1');
    root.style.setProperty('--rc-lift', '0px');
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    installGlobalScrollTracker();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const x = { p: 0, v: 0, target: 0 };
    const y = { p: 0, v: 0, target: 0 };
    const light = { p: 0, target: 0 };
    const glareTarget = { px: 0, py: 0 };
    const glarePos = { px: 0, py: 0 };

    let cachedRect: { left: number; top: number; width: number; height: number } | null = null;
    let presence = 1;
    let presenceStart = 0;
    let slowUntil = 0;
    let touchId: number | null = null;
    let raf = 0;
    let last = 0;
    let activeClass = false;

    const write = (active: boolean) => {
      const { enableTilt: tiltOn, tiltStrength: strength } = settingsRef.current;
      const angle = tiltOn && !reduced ? strength : 0;
      const s = root.style;
      s.setProperty('--rc-rotate-x', `${(y.p * angle).toFixed(2)}deg`);
      s.setProperty('--rc-rotate-y', `${(-x.p * angle).toFixed(2)}deg`);
      s.setProperty('--rc-shift-x', `${(-x.p * 22).toFixed(1)}px`);
      s.setProperty('--rc-shift-y', `${(-y.p * 16).toFixed(1)}px`);
      s.setProperty('--rc-gx', `${glarePos.px.toFixed(1)}px`);
      s.setProperty('--rc-gy', `${glarePos.py.toFixed(1)}px`);
      s.setProperty('--rc-glare', light.p.toFixed(3));
      const eased = 1 - Math.pow(1 - presence, 3);
      s.setProperty('--rc-presence', eased.toFixed(3));
      s.setProperty('--rc-lift', `${((1 - eased) * 14).toFixed(1)}px`);
      if (active !== activeClass) {
        activeClass = active;
        root.classList.toggle('reflective-card--active', active);
      }
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const slow = now < slowUntil;
      const stiffness = slow ? 24 : 120;
      const damping = slow ? 9 : 16;
      const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        for (const axis of [x, y]) {
          axis.v += (stiffness * (axis.target - axis.p) - damping * axis.v) * h;
          axis.p += axis.v * h;
        }
      }
      const tau = light.target > light.p ? 0.18 : slow ? 0.9 : 0.45;
      light.p += (light.target - light.p) * (1 - Math.exp(-dt / tau));
      const glareFactor = 1 - Math.exp(-dt / 0.12);
      glarePos.px += (glareTarget.px - glarePos.px) * glareFactor;
      glarePos.py += (glareTarget.py - glarePos.py) * glareFactor;
      if (presence < 1) presence = clamp((now - presenceStart) / 650, 0, 1);

      const moving =
        Math.abs(x.target - x.p) > 0.001 ||
        Math.abs(y.target - y.p) > 0.001 ||
        Math.abs(x.v) > 0.001 ||
        Math.abs(y.v) > 0.001 ||
        Math.abs(light.target - light.p) > 0.004 ||
        presence < 1;

      if (!moving) {
        x.p = x.target;
        y.p = y.target;
        x.v = 0;
        y.v = 0;
        light.p = light.target;
      }

      const isActive =
        moving ||
        light.target > 0 ||
        Math.abs(x.p) > 0.002 ||
        Math.abs(y.p) > 0.002;

      write(isActive);

      if (moving) {
        raf = requestAnimationFrame(frame);
      }
    };

    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const aim = (nx: number, ny: number, on = true) => {
      x.target = clamp(nx, -1, 1);
      y.target = clamp(ny, -1, 1);
      light.target = on ? 1 : 0;
      slowUntil = 0;
      wake();
    };

    const refreshRect = () => {
      const rect = root.getBoundingClientRect();
      cachedRect = rect.width && rect.height
        ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
        : null;
      return cachedRect;
    };

    const aimAt = (event: PointerEvent, forceMeasure = false) => {
      if (isScrollingRecently()) return;
      const rect = forceMeasure || !cachedRect ? refreshRect() : cachedRect;
      if (!rect) return;
      const rx = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      const ry = clamp((event.clientY - rect.top) / rect.height, 0, 1);
      const nx = rx * 2 - 1;
      const ny = ry * 2 - 1;
      glareTarget.px = nx * (rect.width * 0.45);
      glareTarget.py = ny * (rect.height * 0.45);
      aim(nx, ny);
    };

    const release = () => {
      cachedRect = null;
      if (activeClass || raf || light.target > 0 || x.target !== 0 || y.target !== 0) {
        aim(0, 0, false);
      }
    };

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && !isScrollingRecently()) aimAt(event, true);
    };
    const onMove = (event: PointerEvent) => {
      if ((event.pointerType === 'mouse' || event.pointerId === touchId) && !isScrollingRecently()) {
        aimAt(event, false);
      }
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') release();
    };
    const onDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') return;
      touchId = event.pointerId;
      aimAt(event, true);
    };
    const onUp = (event: PointerEvent) => {
      if (event.pointerId !== touchId) return;
      touchId = null;
      release();
    };

    root.addEventListener('pointerenter', onEnter);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);

    if (settingsRef.current.intro && !reduced) {
      x.p = 0.62;
      y.p = -0.55;
      light.p = 1;
      presence = 0;
      presenceStart = performance.now();
      slowUntil = performance.now() + INTRO_MS;
      write(true);
      wake();
    } else {
      write(false);
    }

    return () => {
      cancelAnimationFrame(raf);
      cachedRect = null;
      root.removeEventListener('pointerenter', onEnter);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onUp);
    };
  }, []);

  const corner = Math.max(0, radius);
  const cardStyle = {
    ...THEMES[palette],
    '--rc-width': toPx(width),
    '--rc-height': toPx(height),
    '--rc-radius': `${corner}px`,
    '--rc-pad': `${Math.round(clamp(corner * 0.8, 16, 22))}px`,
    '--rc-tile-radius': `${Math.round(clamp(corner * 0.5, 8, 14))}px`,
    '--rc-status': statusColor,
    '--rc-shine': clamp(shine, 0, 3),
    '--rc-roughness': clamp(roughness, 0, 1),
    '--rc-glare-strength': clamp(glare, 0, 1),
    ...(tint ? { '--rc-tint': tint } : {})
  } as React.CSSProperties;

  return (
    <div
      ref={rootRef}
      data-theme={palette}
      data-preset={preset}
      className={`reflective-card ${className}`.trim()}
      style={{ ...cardStyle, ...style }}
    >
      <div className="reflective-card__body">
        <div className="reflective-card__sheen" aria-hidden="true" />
        <div className="reflective-card__foil" aria-hidden="true" />
        <div className="reflective-card__glare" aria-hidden="true" />
        <div className="reflective-card__content">
          {children ?? (
            <>
              {(badge || status) && (
                <div className="reflective-card__header">
                  {badge && (
                    <span className="reflective-card__badge">
                      <HugeiconsIcon icon={CheckmarkBadge01Icon} size={16} strokeWidth={1.8} />
                      {badge}
                    </span>
                  )}
                  {status && (
                    <span className="reflective-card__status">
                      <span className="reflective-card__dot" />
                      {status}
                    </span>
                  )}
                </div>
              )}
              <div className="reflective-card__identity">
                {name && <h3 className="reflective-card__name">{name}</h3>}
                {role && <p className="reflective-card__role">{role}</p>}
              </div>
              {(idLabel || idValue) && (
                <div className="reflective-card__footer">
                  <div className="reflective-card__id">
                    {idLabel && <span className="reflective-card__label">{idLabel}</span>}
                    {idValue && <span className="reflective-card__value">{idValue}</span>}
                  </div>
                  <span className="reflective-card__tile">
                    <HugeiconsIcon icon={FingerPrintIcon} size={22} strokeWidth={1.6} />
                  </span>
                </div>
              )}
            </>
          )}
        </div>
        <span className="reflective-card__rim" />
      </div>
    </div>
  );
};

export default memo(ReflectiveCard);
