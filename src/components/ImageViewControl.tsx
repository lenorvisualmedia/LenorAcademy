import React from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import {
  ImageViewConfig,
  parseImageView,
  applyImageView,
  getImageViewStyle,
  DEFAULT_IMAGE_VIEW,
} from '../utils/imageView';

interface ImageViewControlProps {
  value: string;
  onChange: (nextUrlWithView: string) => void;
  aspectClass?: string;
  hidePreview?: boolean;
  fallbackPosition?: string;
  onPositionTextChange?: (cssPosition: string) => void;
}

/**
 * Compact framing & viewability controller for Admin image uploads.
 * Stores crop focus (X/Y%), zoom scale, and fit mode cleanly without requiring extra DB columns.
 */
export const ImageViewControl: React.FC<ImageViewControlProps> = ({
  value,
  onChange,
  aspectClass = 'aspect-[16/10]',
  hidePreview = false,
  fallbackPosition,
  onPositionTextChange,
}) => {
  const view = parseImageView(value, fallbackPosition);

  const commit = (partial: Partial<ImageViewConfig>) => {
    const next: ImageViewConfig = { ...view, ...partial };
    onChange(applyImageView(value, next));
    if (onPositionTextChange) {
      onPositionTextChange(`${Math.round(next.x)}% ${Math.round(next.y)}%`);
    }
  };

  if (!value) return null;

  return (
    <div className="p-3 rounded-2xl bg-neutral-900/70 border border-neutral-800 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-300 flex items-center gap-1.5">
          <Sliders className="w-3.5 h-3.5 text-amber-400" />
          <span>Image View &amp; Crop Adjuster</span>
        </span>
        <button
          type="button"
          onClick={() => commit(DEFAULT_IMAGE_VIEW)}
          className="text-[10px] font-mono uppercase text-neutral-400 hover:text-white flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {!hidePreview && (
        <div className={`w-full mx-auto rounded-xl overflow-hidden bg-black border border-white/10 ${aspectClass}`}>
          <img
            src={value}
            alt="Framing preview"
            className="w-full h-full"
            style={getImageViewStyle(value, fallbackPosition)}
          />
        </div>
      )}

      {/* Quick Presets */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => commit({ x: 50, y: 15, fit: 'cover' })}
          className={`px-2 py-1 rounded-lg text-[10px] font-mono border transition-colors cursor-pointer ${
            view.fit === 'cover' && view.y <= 25
              ? 'bg-amber-400/20 text-amber-300 border-amber-400/40'
              : 'bg-neutral-950 text-neutral-400 border-neutral-800 hover:text-white'
          }`}
        >
          Top (Faces)
        </button>
        <button
          type="button"
          onClick={() => commit({ x: 50, y: 50, fit: 'cover' })}
          className={`px-2 py-1 rounded-lg text-[10px] font-mono border transition-colors cursor-pointer ${
            view.fit === 'cover' && view.x === 50 && view.y === 50
              ? 'bg-amber-400/20 text-amber-300 border-amber-400/40'
              : 'bg-neutral-950 text-neutral-400 border-neutral-800 hover:text-white'
          }`}
        >
          Center
        </button>
        <button
          type="button"
          onClick={() => commit({ x: 50, y: 85, fit: 'cover' })}
          className={`px-2 py-1 rounded-lg text-[10px] font-mono border transition-colors cursor-pointer ${
            view.fit === 'cover' && view.y >= 75
              ? 'bg-amber-400/20 text-amber-300 border-amber-400/40'
              : 'bg-neutral-950 text-neutral-400 border-neutral-800 hover:text-white'
          }`}
        >
          Bottom
        </button>
        <button
          type="button"
          onClick={() => commit({ fit: view.fit === 'contain' ? 'cover' : 'contain', zoom: 100 })}
          className={`px-2 py-1 rounded-lg text-[10px] font-mono border transition-colors cursor-pointer ${
            view.fit === 'contain'
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
              : 'bg-neutral-950 text-neutral-400 border-neutral-800 hover:text-white'
          }`}
        >
          {view.fit === 'contain' ? 'Showing Full Photo' : 'Fit Full Photo'}
        </button>
      </div>

      {/* Fine Position & Zoom Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-0.5">
        <div>
          <div className="flex justify-between text-[10px] font-mono text-neutral-400 mb-1">
            <span>Vertical (Y)</span>
            <span className="text-neutral-200">{view.y}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={view.y}
            onChange={(e) => commit({ y: Number(e.target.value) })}
            className="w-full accent-amber-400 cursor-pointer h-1.5"
          />
        </div>

        <div>
          <div className="flex justify-between text-[10px] font-mono text-neutral-400 mb-1">
            <span>Horizontal (X)</span>
            <span className="text-neutral-200">{view.x}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={view.x}
            onChange={(e) => commit({ x: Number(e.target.value) })}
            className="w-full accent-amber-400 cursor-pointer h-1.5"
          />
        </div>

        <div>
          <div className="flex justify-between text-[10px] font-mono text-neutral-400 mb-1">
            <span>Zoom</span>
            <span className="text-neutral-200">{view.zoom}%</span>
          </div>
          <input
            type="range"
            min={100}
            max={180}
            step={5}
            value={view.zoom}
            onChange={(e) => commit({ zoom: Number(e.target.value) })}
            className="w-full accent-amber-400 cursor-pointer h-1.5"
          />
        </div>
      </div>
    </div>
  );
};
