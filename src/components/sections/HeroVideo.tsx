"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type HeroVideoProps = {
  src?: string;
  className?: string;
  /** Optional static frame when motion is reduced or video fails */
  poster?: string;
};

/**
 * Full-bleed muted looping hero video.
 * Brand §7: no autoplay when prefers-reduced-motion; easeOut-only elsewhere.
 */
export function HeroVideo({
  src = "/hero-video.mp4",
  className,
  poster,
}: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (shouldReduceMotion) {
      video.pause();
      video.removeAttribute("autoplay");
      return;
    }

    // Best-effort autoplay (browsers allow muted inline)
    const play = async () => {
      try {
        await video.play();
      } catch {
        // Leave poster / first frame visible if autoplay is blocked
      }
    };
    void play();
  }, [shouldReduceMotion]);

  return (
    <div
      className={cn(
        "absolute inset-0 overflow-hidden bg-midnight-navy",
        className,
      )}
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay={!shouldReduceMotion}
        preload="metadata"
        tabIndex={-1}
      />
    </div>
  );
}
