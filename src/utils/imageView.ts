import React from 'react';

export interface ImageViewConfig {
  x: number;
  y: number;
  zoom: number;
  fit: 'cover' | 'contain';
}

export const DEFAULT_IMAGE_VIEW: ImageViewConfig = {
  x: 50,
  y: 50,
  zoom: 100,
  fit: 'cover',
};

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

const parseAxisKeyword = (token: string, fallback: number): number => {
  const t = token.trim().toLowerCase();
  if (t === 'center') return 50;
  if (t === 'left' || t === 'top') return 0;
  if (t === 'right' || t === 'bottom') return 100;
  if (t.endsWith('%')) {
    const n = parseFloat(t.slice(0, -1));
    return Number.isFinite(n) ? clamp(Math.round(n), 0, 100) : fallback;
  }
  const n = parseFloat(t);
  return Number.isFinite(n) ? clamp(Math.round(n), 0, 100) : fallback;
};

/**
 * Parses an image view config stored in the URL fragment (`#view=x,y,zoom,fit`)
 * or falls back to a CSS object-position string such as `"center 30%"`.
 */
export function parseImageView(url?: string, fallbackPosition?: string): ImageViewConfig {
  if (url) {
    const hashIdx = url.indexOf('#view=');
    if (hashIdx !== -1) {
      const raw = url.slice(hashIdx + 6).split('#')[0];
      const [xs, ys, zs, fits] = raw.split(',');
      const x = Number.isFinite(Number(xs)) ? clamp(Math.round(Number(xs)), 0, 100) : 50;
      const y = Number.isFinite(Number(ys)) ? clamp(Math.round(Number(ys)), 0, 100) : 50;
      const zoom = Number.isFinite(Number(zs)) ? clamp(Math.round(Number(zs)), 100, 180) : 100;
      const fit: 'cover' | 'contain' = fits === 'contain' ? 'contain' : 'cover';
      return { x, y, zoom, fit };
    }
  }

  if (fallbackPosition) {
    const parts = fallbackPosition.trim().split(/\s+/);
    if (parts.length === 1) {
      const p = parts[0].toLowerCase();
      if (p === 'top' || p === 'bottom') {
        return { ...DEFAULT_IMAGE_VIEW, y: parseAxisKeyword(p, 50) };
      }
      return { ...DEFAULT_IMAGE_VIEW, x: parseAxisKeyword(p, 50) };
    }
    if (parts.length >= 2) {
      return {
        ...DEFAULT_IMAGE_VIEW,
        x: parseAxisKeyword(parts[0], 50),
        y: parseAxisKeyword(parts[1], 50),
      };
    }
  }

  return { ...DEFAULT_IMAGE_VIEW };
}

/** Strips any `#view=...` fragment so URL text inputs stay clean. */
export function stripImageView(url?: string): string {
  if (!url) return '';
  const idx = url.indexOf('#view=');
  return idx === -1 ? url : url.slice(0, idx);
}

/** Encodes viewability config into the URL fragment (or strips it when reset to defaults). */
export function applyImageView(url: string, view: ImageViewConfig): string {
  const base = stripImageView(url);
  if (!base) return '';
  const x = clamp(Math.round(view.x), 0, 100);
  const y = clamp(Math.round(view.y), 0, 100);
  const zoom = clamp(Math.round(view.zoom), 100, 180);
  const fit: 'cover' | 'contain' = view.fit === 'contain' ? 'contain' : 'cover';

  if (x === 50 && y === 50 && zoom === 100 && fit === 'cover') {
    return base;
  }
  return `${base}#view=${x},${y},${zoom},${fit}`;
}

/** Computes inline CSS styles (`objectPosition`, `objectFit`, and zoom transform) for an uploaded image. */
export function getImageViewStyle(url?: string, fallbackPosition?: string): React.CSSProperties {
  const { x, y, zoom, fit } = parseImageView(url, fallbackPosition);
  const style: React.CSSProperties = {
    objectFit: fit,
    objectPosition: `${x}% ${y}%`,
  };
  if (zoom > 100) {
    style.transform = `scale(${(zoom / 100).toFixed(2)})`;
    style.transformOrigin = `${x}% ${y}%`;
  }
  return style;
}
