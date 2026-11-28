import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

interface WelcomeScreenProps {
  onComplete: () => void;
  onExitAnimationStart: () => void;
}

const PRELOAD_ASSETS = [
  "/tegar-photo.jpg",
  "/projects/page_5.png",
  "/projects/page_7.png",
  "/projects/page_9.png",
];

function preloadImage(src: string, signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    if (signal.aborted) {
      resolve();
      return;
    }
    const img = new Image();
    const done = () => resolve();
    img.onload = done;
    img.onerror = done;
    signal.addEventListener("abort", done, { once: true });
    img.src = src;
  });
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onComplete,
  onExitAnimationStart,
}) => {
  const [isLeaving, setIsLeaving] = useState(false);
  const [progress, setProgress] = useState(0);
  const completeTimerRef = useRef<number>(0);
  const exitTimerRef = useRef<number>(0);
  const finishedRef = useRef(false);
  const unlockScrollRef = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    const { body, documentElement } = document;
    const saved = {
      htmlOverflow: documentElement.style.overflow,
      htmlScrollBehavior: documentElement.style.scrollBehavior,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyWidth: body.style.width,
      bodyHeight: body.style.height,
      bodyOverflow: body.style.overflow,
    };

    let locked = true;
    const preventScroll = (e: Event) => e.preventDefault();
    const preventKeys = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLElement &&
        e.target.closest('button, a, input, textarea, select, [contenteditable="true"]')
      ) {
        return;
      }
      if (["ArrowDown", "ArrowUp", " ", "End", "Home", "PageDown", "PageUp"].includes(e.key)) {
        e.preventDefault();
      }
    };

    documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    documentElement.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = "0";
    body.style.left = "0";
    body.style.width = "100%";
    body.style.height = "100%";
    body.style.overflow = "hidden";

    document.addEventListener("wheel", preventScroll, { passive: false });
    document.addEventListener("touchmove", preventScroll, { passive: false });
    document.addEventListener("keydown", preventKeys);

    const unlock = () => {
      if (!locked) return;
      locked = false;
      document.removeEventListener("wheel", preventScroll);
      document.removeEventListener("touchmove", preventScroll);
      document.removeEventListener("keydown", preventKeys);
      documentElement.style.overflow = saved.htmlOverflow;
      documentElement.style.scrollBehavior = saved.htmlScrollBehavior;
      body.style.position = saved.bodyPosition;
      body.style.top = saved.bodyTop;
      body.style.left = saved.bodyLeft;
      body.style.width = saved.bodyWidth;
      body.style.height = saved.bodyHeight;
      body.style.overflow = saved.bodyOverflow;
      window.scrollTo(0, 0);
    };

    unlockScrollRef.current = unlock;
    return () => {
      unlock();
      unlockScrollRef.current = null;
    };
  }, []);

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    unlockScrollRef.current?.();
    setIsLeaving(true);
    exitTimerRef.current = window.setTimeout(onExitAnimationStart, 200);
    completeTimerRef.current = window.setTimeout(onComplete, 700);
  }, [onComplete, onExitAnimationStart]);

  useEffect(() => {
    const controller = new AbortController();
    finishedRef.current = false;

    let completedCount = 0;
    const total = PRELOAD_ASSETS.length;

    // Smooth counter progression even if cached
    let visual = 0;
    const tick = window.setInterval(() => {
      const target = Math.max(visual, Math.floor((completedCount / total) * 95));
      if (visual < 95) {
        visual = Math.min(95, Math.max(visual + 5, target));
        setProgress(visual);
      }
    }, 45);

    Promise.all(
      PRELOAD_ASSETS.map((src) =>
        preloadImage(src, controller.signal).then(() => {
          completedCount += 1;
          if (!controller.signal.aborted) {
            const pct = Math.floor((completedCount / total) * 95);
            setProgress((prev) => Math.max(prev, pct));
          }
        })
      )
    ).then(() => {
      if (controller.signal.aborted) return;
      window.clearInterval(tick);
      setProgress(100);
      window.setTimeout(finishIntro, 180);
    });

    return () => {
      controller.abort();
      window.clearInterval(tick);
      window.clearTimeout(completeTimerRef.current);
      window.clearTimeout(exitTimerRef.current);
    };
  }, [finishIntro]);

  return (
    <div className={`welcome-screen-root${isLeaving ? " is-leaving" : ""}`}>
      <div className="welcome-loader">
        <span
          className="welcome-loader-number"
          role="status"
          aria-live="polite"
          aria-label={`Memuat aset portfolio ${progress}%`}
        >
          {progress}
          <span>%</span>
        </span>
        <div className="welcome-progress-track" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <span className="welcome-loader-count">Memuat assets...</span>
      </div>
    </div>
  );
};
