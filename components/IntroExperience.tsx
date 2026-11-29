"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Phase = "loading" | "video" | "done";

const SESSION_KEY = "at_intro_seen_v3";
const VIDEO_VERSION = "3";
const MIN_LOAD_MS = 2400;
const MAX_LOAD_MS = 7000;
const RADIUS = 92;
const CENTER = 100;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const STEP_COUNT = 4;

function attemptSeek(video: HTMLVideoElement, time: number) {
  try {
    video.currentTime = time;
  } catch {
    /* seeking can fail before the metadata is ready */
  }
}

const CAR_PATH =
  "M7.6 9.1 9.3 6.4c.4-.6 1-.9 1.7-.9h5.4c.7 0 1.3.3 1.7.9l1.7 2.7 2 .6c.6.2 1 .7 1 1.3v1.6c0 .5-.4.9-.9.9h-1.1a2.5 2.5 0 0 1-4.9 0H9.8a2.5 2.5 0 0 1-4.9 0H4.1c-.5 0-.9-.4-.9-.9V10c0-.5.3-.9.8-1l3.6-.4Zm2.1-.9-1.2 1.9 9.9.2-1.1-2.1a.4.4 0 0 0-.3-.2H9.9a.4.4 0 0 0-.2.2Z";

export default function IntroExperience() {
  const [mounted, setMounted] = useState(true);
  const [phase, setPhase] = useState<Phase>("loading");
  const [progress, setProgress] = useState(1);
  const [videoSrc, setVideoSrc] = useState(
    `/video/intro-desktop.mp4?v=${VIDEO_VERSION}`,
  );
  const [videoFailed, setVideoFailed] = useState(false);

  const progressRef = useRef(1);
  const assetsReady = useRef(false);
  const startedRef = useRef(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const carRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<SVGCircleElement | null>(null);
  const pctRef = useRef<HTMLSpanElement | null>(null);
  const stepRef = useRef(0);
  const targetTimeRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const lastStepRef = useRef(0);
  const touchStartRef = useRef<number | null>(null);

  const setProgressMonotonic = useCallback((value: number) => {
    if (value < progressRef.current) return;
    progressRef.current = value;
    setProgress(value);
    if (pctRef.current) {
      pctRef.current.textContent = String(Math.round(value)).padStart(2, "0");
    }
    if (ringRef.current) {
      ringRef.current.style.strokeDashoffset = String(
        CIRCUMFERENCE * (1 - value / 100),
      );
    }
    if (carRef.current) {
      const angle = (value / 100) * 360 - 90;
      const rad = (angle * Math.PI) / 180;
      const x = CENTER + RADIUS * Math.cos(rad);
      const y = CENTER + RADIUS * Math.sin(rad);
      carRef.current.style.transform = `translate(${x}px, ${y}px) rotate(${
        angle + 90
      }deg)`;
    }
  }, []);

  const finish = useCallback(() => {
    setPhase("done");
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* storage can be unavailable in private modes */
    }
    document.body.classList.remove("is-locked");
    window.setTimeout(() => setMounted(false), 950);
  }, []);

  // Decide whether the intro should play at all, and pick the correct film.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const forced = params.get("intro") === "1";
    const suppressed = params.get("intro") === "0";
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
      setMounted(false);
      document.body.classList.remove("is-locked");
      return;
    }

    if (seen && !forced) {
      setMounted(false);
      document.body.classList.remove("is-locked");
      return;
    }

    if (suppressed) {
      setMounted(false);
      document.body.classList.remove("is-locked");
      return;
    }

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const src = mobile
      ? `/video/intro-mobile.mp4?v=${VIDEO_VERSION}`
      : `/video/intro-desktop.mp4?v=${VIDEO_VERSION}`;
    setVideoSrc(src);

    document.body.classList.add("is-locked");
    startedRef.current = performance.now();

    // Preload the chosen film and the logo while the ring fills.
    const preload = document.createElement("video");
    preload.preload = "auto";
    preload.muted = true;
    preload.playsInline = true;
    preload.src = src;
    preload.load();

    const logo = new window.Image();
    let logoDone = false;
    let videoDone = false;
    const checkReady = () => {
      if (logoDone && videoDone) assetsReady.current = true;
    };
    logo.onload = () => {
      logoDone = true;
      checkReady();
    };
    logo.onerror = () => {
      logoDone = true;
      checkReady();
    };
    logo.src = "/brand/alpine-tourismo-logo-wide.png";
    preload.oncanplay = () => {
      videoDone = true;
      checkReady();
    };
    preload.onerror = () => {
      videoDone = true;
      checkReady();
    };
    const readyTimeout = window.setTimeout(() => {
      assetsReady.current = true;
    }, 4200);

    return () => {
      window.clearTimeout(readyTimeout);
      preload.removeAttribute("src");
      try {
        preload.load();
      } catch {
        /* ignore */
      }
    };
  }, []);

  // Loading ring animation, driven by requestAnimationFrame.
  useEffect(() => {
    if (!mounted || phase !== "loading") return;
    let frame = 0;

    const tick = (now: number) => {
      const elapsed = now - startedRef.current;
      const timeRatio = Math.min(elapsed / MIN_LOAD_MS, 1);
      const eased = 1 - Math.pow(1 - timeRatio, 3);
      const cap = assetsReady.current ? 100 : 88;
      let target = 1 + (cap - 1) * eased;

      if (assetsReady.current && timeRatio >= 1) {
        target = 100;
      }
      if (elapsed > MAX_LOAD_MS) {
        target = 100;
      }

      setProgressMonotonic(Math.min(target, 100));

      if (progressRef.current >= 99.9) {
        setProgressMonotonic(100);
        window.setTimeout(() => setPhase("video"), 420);
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    setProgressMonotonic(1);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [mounted, phase, setProgressMonotonic]);

  // Scroll-driven film: four scrolls advance the film in four smooth parts.
  useEffect(() => {
    if (phase !== "video") return;
    const video = videoRef.current;
    if (!video) return;

    video.pause();
    attemptSeek(video, 0);
    stepRef.current = 0;
    targetTimeRef.current = 0;
    wheelAccumRef.current = 0;
    lastStepRef.current = 0;

    let frame = 0;
    const smooth = () => {
      const el = videoRef.current;
      if (el && Number.isFinite(el.duration) && el.duration > 0) {
        const diff = targetTimeRef.current - el.currentTime;
        if (Math.abs(diff) > 0.015) {
          attemptSeek(el, el.currentTime + diff * 0.16);
        }
      }
      frame = requestAnimationFrame(smooth);
    };
    frame = requestAnimationFrame(smooth);

    const advance = () => {
      const el = videoRef.current;
      if (!el || stepRef.current >= STEP_COUNT) return;
      const now = performance.now();
      if (now - lastStepRef.current < 320) return;
      lastStepRef.current = now;

      stepRef.current += 1;
      const duration = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : 10;
      targetTimeRef.current = Math.min(
        duration - 0.05,
        (duration * stepRef.current) / STEP_COUNT,
      );

      if (stepRef.current >= STEP_COUNT) {
        window.setTimeout(finish, 420);
      }
    };

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (event.deltaY <= 0) {
        wheelAccumRef.current = 0;
        return;
      }
      wheelAccumRef.current += event.deltaY;
      if (wheelAccumRef.current >= 40) {
        wheelAccumRef.current = 0;
        advance();
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      touchStartRef.current = event.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (event: TouchEvent) => {
      event.preventDefault();
    };

    const onTouchEnd = (event: TouchEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      const end = event.changedTouches[0]?.clientY;
      if (start === null || end === undefined) return;
      if (start - end > 36) advance();
    };

    const onKey = (event: KeyboardEvent) => {
      if (
        event.key === "ArrowDown" ||
        event.key === "PageDown" ||
        event.key === " " ||
        event.key === "Enter"
      ) {
        event.preventDefault();
        advance();
      }
    };

    const safety = window.setTimeout(() => {
      const el = videoRef.current;
      if (!el || el.readyState < 2) setVideoFailed(true);
    }, 6000);

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(safety);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey);
    };
  }, [phase, finish]);

  // Global replay trigger from the footer.
  useEffect(() => {
    const onReplay = () => {
      setVideoFailed(false);
      progressRef.current = 1;
      setProgress(1);
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
      }
      setPhase("loading");
      setMounted(true);
      startedRef.current = performance.now();
      document.body.classList.add("is-locked");
    };
    window.addEventListener("at:replay-intro", onReplay);
    return () => window.removeEventListener("at:replay-intro", onReplay);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mounted]);

  if (!mounted) return null;

  const ringOffset = CIRCUMFERENCE * (1 - progress / 100);
  const carAngle = (progress / 100) * 360 - 90;
  const carX = CENTER + RADIUS * Math.cos((carAngle * Math.PI) / 180);
  const carY = CENTER + RADIUS * Math.sin((carAngle * Math.PI) / 180);

  return (
    <div
      className="intro"
      data-fading={phase === "done" ? "true" : "false"}
      aria-hidden={phase === "done"}
    >
      {phase !== "loading" && (
        <div className="intro__stage">
          <video
            key={videoSrc}
            ref={videoRef}
            className="intro__video"
            src={videoSrc}
            poster="/images/hero-alpine.jpg"
            muted
            playsInline
            preload="auto"
            onPlaying={() => {
              setVideoFailed(false);
            }}
            onEnded={finish}
            onError={() => {
              setVideoFailed(true);
            }}
            aria-label="Alpine Tourismo cinematic introduction"
          />
          {videoFailed && (
            <div className="intro__fallback">
              <Image
                src="/brand/alpine-tourismo-logo-wide.png"
                alt="Alpine Tourismo"
                width={815}
                height={324}
                style={{ width: "min(260px, 62vw)", height: "auto" }}
              />
              <p>The film could not be loaded. Your journey continues below.</p>
              <button type="button" className="btn" onClick={finish}>
                Enter the website
              </button>
            </div>
          )}

        </div>
      )}

      {phase === "loading" && (
        <div className="loader" data-complete={progress >= 100 ? "true" : "false"}>
          <Image
            src="/brand/alpine-tourismo-logo-wide.png"
            alt="Alpine Tourismo — Europe Van Tours"
            width={815}
            height={324}
            priority
            className="loader__logo"
          />

          <div className="loader__ring">
            <span className="loader__glow" aria-hidden="true" />
            <svg
              viewBox="0 0 200 200"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
              aria-label="Preparing your journey"
            >
              <defs>
                <linearGradient id="loaderGold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#9d7f4b" />
                  <stop offset="45%" stopColor="#c6a46a" />
                  <stop offset="100%" stopColor="#e3c99a" />
                </linearGradient>
              </defs>
              <circle
                className="loader__track"
                cx={CENTER}
                cy={CENTER}
                r={RADIUS}
              />
              <circle
                ref={ringRef}
                className="loader__progress"
                cx={CENTER}
                cy={CENTER}
                r={RADIUS}
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={ringOffset}
              />
            </svg>

            <div
              ref={carRef}
              className="loader__car"
              aria-hidden="true"
              style={{
                transform: `translate(${carX}px, ${carY}px) rotate(${
                  carAngle + 90
                }deg)`,
              }}
            >
              <svg viewBox="0 0 24 20" width="34" height="22" role="presentation">
                <path d={CAR_PATH} fill="#e3c99a" />
                <circle cx="7.4" cy="14.9" r="1.7" fill="#0b0b0b" />
                <circle cx="16.6" cy="14.9" r="1.7" fill="#0b0b0b" />
              </svg>
            </div>
          </div>

          <p className="loader__pct" aria-live="off">
            <span ref={pctRef}>01</span>
            <small>%</small>
          </p>
          <p className="loader__label">Preparing your journey</p>
        </div>
      )}
    </div>
  );
}
