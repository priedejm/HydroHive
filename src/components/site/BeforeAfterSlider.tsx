import { useCallback, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { photoAlt, photoClass, type PhotoOptions } from "@/cms/photo";

export function BeforeAfterSlider({
  before,
  after,
  alt,
  className,
  beforeLook,
  afterLook,
}: {
  before: string;
  after: string;
  alt: string;
  className?: string;
  /** Display options of each picture (colour, fit, focus, description). */
  beforeLook?: PhotoOptions;
  afterLook?: PhotoOptions;
}) {
  const [pos, setPos] = useState(50);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  }, []);

  // Touch: `touch-action: pan-y` lets the browser keep vertical swipes (page scroll) and
  // hands us only sideways ones, so the slider never traps scrolling. A touch that
  // turns into a scroll gets pointercancel, so the slider doesn't jump when a
  // scroll starts on it; a plain tap still moves the divider.
  const touchStart = useRef<{ x: number; moved: boolean } | null>(null);

  const onPointerDown = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "touch") {
        touchStart.current = { x: e.clientX, moved: false };
        return;
      }
      dragging.current = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
      setFromClientX(e.clientX);
      e.preventDefault();
    },
    [setFromClientX],
  );

  const onPointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      const t = touchStart.current;
      if (e.pointerType === "touch" && t) {
        if (!t.moved && Math.abs(e.clientX - t.x) < 4) return;
        t.moved = true;
        setFromClientX(e.clientX);
        return;
      }
      if (!dragging.current) return;
      setFromClientX(e.clientX);
      e.preventDefault();
    },
    [setFromClientX],
  );

  const onPointerUp = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      const t = touchStart.current;
      if (e.pointerType === "touch" && t && !t.moved) setFromClientX(e.clientX); // tap
      touchStart.current = null;
      dragging.current = false;
    },
    [setFromClientX],
  );

  const stopDragging = useCallback(() => {
    touchStart.current = null;
    dragging.current = false;
  }, []);

  return (
    <div
      ref={wrapRef}
      className={cn(
        "relative aspect-[3/4] w-full select-none overflow-hidden rounded-2xl border-2 border-dashed border-navy/20 bg-muted touch-pan-y",
        className,
      )}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={stopDragging}
      onContextMenu={(e) => e.preventDefault()}
    >
      <img
        src={after}
        alt={photoAlt(afterLook, `${alt} - after`)}
        className={photoClass(afterLook, "absolute inset-0 h-full w-full")}
        draggable={false}
 loading="lazy"
 decoding="async"
        onDragStart={(e) => e.preventDefault()}
      />
      <img
        src={before}
        alt={photoAlt(beforeLook, `${alt} - before`)}
        className={photoClass(beforeLook, "absolute inset-0 h-full w-full")}
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        draggable={false}
 loading="lazy"
 decoding="async"
        onDragStart={(e) => e.preventDefault()}
      />

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-navy/80 px-2.5 py-1 text-xs font-semibold text-white">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-gold px-2.5 py-1 text-xs font-semibold text-navy">
        After
      </span>

      <div
        className="pointer-events-none absolute inset-y-0"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      >
        <div className="h-full w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white shadow-lg grid place-items-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1B2A4A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="10 6 4 12 10 18" />
            <polyline points="14 6 20 12 14 18" />
          </svg>
        </div>
      </div>
    </div>
  );
}
