"use client";

import { useEffect, useRef, useState } from "react";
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
 * Neutral (non-blue) shell until the first frame is paint-ready.
 */
export function HeroVideo({
  src = "/hero-video.mp4",
  className,
  poster,
}: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (shouldReduceMotion) {
      video.pause();
      video.removeAttribute("autoplay");
      setReady(Boolean(poster) || video.readyState >= 2);
      return;
    }

    const markReady = () => setReady(true);

    if (video.readyState >= 2) {
      markReady();
    } else {
      video.addEventListener("loadeddata", markReady);
      video.addEventListener("canplay", markReady);
    }

    const play = async () => {
      try {
        await video.play();
        markReady();
      } catch {
        // Leave poster / first frame visible if autoplay is blocked
        markReady();
      }
    };
    void play();

    return () => {
      video.removeEventListener("loadeddata", markReady);
      video.removeEventListener("canplay", markReady);
    };
  }, [shouldReduceMotion, poster, src]);

  return (
    <div
      className={cn(
        /* Neutral shell — avoid solid brand navy flash while the file buffers */
        "absolute inset-0 overflow-hidden bg-[#f5f4f0]",
        className,
      )}
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        className={cn(
          "h-full w-full object-cover transition-opacity duration-500 ease-out",
          ready ? "opacity-100" : "opacity-0",
        )}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay={!shouldReduceMotion}
        preload="auto"
        tabIndex={-1}
      />
    </div>
  );
}
