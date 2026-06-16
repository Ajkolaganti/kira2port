"use client";

import { useEffect, useRef } from "react";
import { useScroll } from "framer-motion";

const FRAME_DURATION = 1 / 24; // seconds per frame at 24fps
const EASE = 0.12;

export default function ScrollScrubHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let raf = 0;
    let displayedTime = 0;
    let duration = 0;

    const onLoaded = () => {
      duration = video.duration || 0;
    };
    video.addEventListener("loadedmetadata", onLoaded);

    // iOS Safari only allows currentTime scrubbing after a user-initiated
    // play/pause cycle has unlocked the media element.
    const unlock = video.play();
    if (unlock && typeof unlock.then === "function") {
      unlock.then(() => video.pause()).catch(() => {});
    } else {
      video.pause();
    }

    const tick = () => {
      if (duration > 0) {
        const target = scrollYProgress.get() * duration;
        displayedTime += (target - displayedTime) * EASE;

        if (Math.abs(video.currentTime - displayedTime) > FRAME_DURATION) {
          video.currentTime = displayedTime;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      video.removeEventListener("loadedmetadata", onLoaded);
    };
  }, [scrollYProgress]);

  return (
    <section ref={sectionRef} className="relative h-[400vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          src="/hero.mp4"
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        />

        <div className="absolute bottom-[var(--space-3)] left-[var(--space-3)] bg-ink px-[var(--space-2)] py-[var(--space-1)] md:bottom-[var(--space-4)] md:left-[var(--space-4)]">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-paper-dim">
            Java / J2EE Developer — 9 Years
          </p>
          <h1 className="mt-1 font-display text-xl leading-tight text-paper md:text-2xl">
            Backend systems that hold up under load.
          </h1>
        </div>
      </div>
    </section>
  );
}
