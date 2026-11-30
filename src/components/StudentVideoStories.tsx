import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Instagram,
  Pause,
  Play,
  Volume2,
  VolumeX,
  ArrowUpRight,
} from 'lucide-react';
import { useStoryVideos } from '../hooks/useAcademyData';
import { AnimatedContent } from './AnimatedContent';

export const StudentVideoStories: React.FC = () => {
  const { storyVideos } = useStoryVideos();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const safeIndex = Math.min(activeIndex, Math.max(0, storyVideos.length - 1));
  const activeVideo = storyVideos[safeIndex];

  useEffect(() => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [safeIndex, activeVideo?.videoUrl]);

  if (!storyVideos.length || !activeVideo) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + storyVideos.length) % storyVideos.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % storyVideos.length);
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.muted = isMuted;
      vid.play().then(() => setIsPlaying(true)).catch(() => {
        vid.muted = true;
        setIsMuted(true);
        vid.play().then(() => setIsPlaying(true)).catch(() => {});
      });
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const rawHandle = activeVideo.instagramHandle?.trim();
  const isOfficialAcademyHandle =
    !rawHandle ||
    rawHandle.toLowerCase() === '@lenoracademy' ||
    rawHandle.toLowerCase() === 'lenoracademy' ||
    rawHandle.toLowerCase() === '@lenor_academy' ||
    rawHandle.toLowerCase() === 'lenor_academy';

  const normalizedHandle = isOfficialAcademyHandle
    ? '@lenor_academy'
    : rawHandle.startsWith('@')
      ? rawHandle
      : `@${rawHandle}`;

  const instagramHref =
    activeVideo.instagramUrl &&
    !activeVideo.instagramUrl.includes('instagram.com/lenoracademy')
      ? activeVideo.instagramUrl
      : isOfficialAcademyHandle
        ? 'https://www.instagram.com/lenor_academy?hvrq=bzVidWxpb2pncW0z'
        : `https://instagram.com/${normalizedHandle.replace(/^@/, '')}`;

  const videoSrcWithPreview = activeVideo.posterUrl
    ? activeVideo.videoUrl
    : activeVideo.videoUrl.includes('#')
      ? activeVideo.videoUrl
      : `${activeVideo.videoUrl}#t=0.1`;

  return (
    <AnimatedContent distance={45} duration={0.8} threshold={0.1} className="px-4 sm:px-10 pt-4">
      <section className="rounded-[28px] bg-white text-black p-6 sm:p-12 lg:p-14 border border-neutral-100 shadow-2xl">
        {/* Header Matching Reference */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-amber-700 mb-2">
            <span className="w-5 h-[1.5px] bg-amber-600 inline-block" />
            <span>From late-night sparks to daylight careers.</span>
          </div>
          <h2 className="h1 text-3xl sm:text-5xl font-black text-black tracking-tight leading-[1.05]">
            Hear It From Our Students.
          </h2>
          <p className="text-xs sm:text-base text-neutral-600 font-light mt-3 leading-relaxed">
            Turn what you love into what you do.
          </p>
        </div>

        {/* Centered Vertical Video Reel Player + Navigation Arrows */}
        <div className="max-w-sm mx-auto">
          <div className="relative">
            {/* Prev Button */}
            {storyVideos.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous student video"
                className="absolute -left-3 sm:-left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black text-white border border-white/20 shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {/* Next Button */}
            {storyVideos.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next student video"
                className="absolute -right-3 sm:-right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black text-white border border-white/20 shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            {/* Portrait Video Frame */}
            <div
              onClick={togglePlay}
              className="relative aspect-[9/14] w-full rounded-[24px] overflow-hidden bg-neutral-950 border border-neutral-200 shadow-2xl cursor-pointer group"
            >
              <video
                ref={videoRef}
                key={activeVideo.id}
                src={videoSrcWithPreview}
                poster={activeVideo.posterUrl}
                preload="metadata"
                playsInline
                muted={isMuted}
                onEnded={() => setIsPlaying(false)}
                className="w-full h-full object-cover"
              />

              {/* Top-Left Instagram Badge */}
              <a
                href={instagramHref}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Open ${normalizedHandle} on Instagram`}
                className="absolute top-3.5 left-3.5 z-10 w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
              >
                <Instagram className="w-4 h-4" />
              </a>

              {/* Top-Right Mute / Counter */}
              <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-white text-[10px] font-mono font-bold border border-white/15">
                  {safeIndex + 1} / {storyVideos.length}
                </span>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  className="w-8 h-8 rounded-full bg-black/65 backdrop-blur-md text-white border border-white/15 flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Center/Bottom Play-Pause Glass Control */}
              <div
                className={`absolute inset-0 flex items-end justify-center pb-8 transition-opacity duration-300 ${
                  isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
                }`}
              >
                <div className="w-16 h-16 rounded-full bg-white/85 backdrop-blur-md border border-white shadow-2xl flex items-center justify-center text-black group-hover:scale-105 transition-transform">
                  {isPlaying ? (
                    <Pause className="w-7 h-7 fill-black" />
                  ) : (
                    <Play className="w-7 h-7 fill-black ml-0.5" />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Small Info Container Below Video: Brief Explanation + Instagram ID */}
          <div className="mt-4 rounded-2xl bg-neutral-50 border border-neutral-200 p-4 sm:p-5 space-y-2.5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-black text-black leading-snug">
                  {activeVideo.studentName}
                </h3>
                {activeVideo.roleOrBatch && (
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-700 mt-0.5">
                    {activeVideo.roleOrBatch}
                  </div>
                )}
              </div>

              <a
                href={instagramHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-neutral-300 hover:border-black text-[11px] font-mono font-bold text-black transition-colors shrink-0 shadow-xs"
              >
                <Instagram className="w-3 h-3 text-pink-600" />
                <span>{normalizedHandle}</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-400" />
              </a>
            </div>

            {activeVideo.description && (
              <p className="text-xs sm:text-sm text-neutral-700 font-light leading-relaxed">
                {activeVideo.description}
              </p>
            )}
          </div>

          {/* Slide Dots */}
          {storyVideos.length > 1 && (
            <div className="mt-4 flex items-center justify-center gap-2">
              {storyVideos.map((vid, idx) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Play story ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === safeIndex ? 'w-7 bg-black' : 'w-2 bg-neutral-300 hover:bg-neutral-500'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </AnimatedContent>
  );
};
