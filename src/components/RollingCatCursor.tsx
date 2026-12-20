import { useEffect, useRef, useState } from 'react';
import { ASTRO_CAT_LINES } from '../data/worldDialogue';
import { playSfx } from '../utils/sfx';

interface RollingCatCursorProps {
  enabled: boolean;
  soundEnabled: boolean;
}

const CAT_SIZE = 38;
const RADIUS = CAT_SIZE / 2;

export function RollingCatCursor({ enabled, soundEnabled }: RollingCatCursorProps) {
  const catRef = useRef<HTMLDivElement | null>(null);
  const thrustRef = useRef<SVGGElement | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);
  const lineIdxRef = useRef<number>(-1);
  const bubbleTimerRef = useRef<number | null>(null);
  const soundRef = useRef<boolean>(soundEnabled);
  const [dragging, setDragging] = useState(false);
  const [line, setLine] = useState<string | null>(null);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    return () => {
      if (bubbleTimerRef.current !== null) window.clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  const speak = () => {
    const nextIdx = (lineIdxRef.current + 1) % ASTRO_CAT_LINES.length;
    lineIdxRef.current = nextIdx;
    setLine(ASTRO_CAT_LINES[nextIdx]);
    if (bubbleTimerRef.current !== null) window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => setLine(null), 2600);
  };

  const physicsRef = useRef({
    x: 120,
    y: 120,
    vx: 0,
    vy: 0,
    angle: 0,
    targetX: 120,
    targetY: 120,
    hasPointer: false,
    dragging: false,
    dragOffsetX: 0,
    dragOffsetY: 0,
    lastDragX: 0,
    lastDragY: 0,
    flingTimer: 0,
    facing: 1 as 1 | -1,
  });

  useEffect(() => {
    if (!enabled) return;

    const p = physicsRef.current;
    // Start gracefully near the lower-right corner of the viewport
    p.x = Math.max(40, window.innerWidth - 76);
    p.y = Math.max(80, window.innerHeight - 130);
    p.targetX = p.x;
    p.targetY = p.y;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    const onPointerMove = (e: PointerEvent) => {
      if (p.dragging) {
        const nextX = e.clientX - p.dragOffsetX;
        const nextY = e.clientY - p.dragOffsetY;
        const dx = nextX - p.lastDragX;
        const dy = nextY - p.lastDragY;
        p.vx = dx * 22;
        p.vy = dy * 22;
        if (Math.abs(dx) > 0.5) p.facing = dx >= 0 ? 1 : -1;
        p.angle += dx / (RADIUS * 0.72);
        p.x = Math.max(RADIUS, Math.min(window.innerWidth - RADIUS, nextX));
        p.y = Math.max(RADIUS, Math.min(window.innerHeight - RADIUS, nextY));
        p.lastDragX = nextX;
        p.lastDragY = nextY;
      } else if (isFinePointer) {
        p.hasPointer = true;
        // Offset gently away from the exact pointer tip so it never covers clickable text
        p.targetX = e.clientX + 24;
        p.targetY = e.clientY + 24;
      }
    };

    const onPointerUp = () => {
      if (!p.dragging) return;
      p.dragging = false;
      setDragging(false);
      // Let it tumble freely after being tossed before resuming cursor follow
      const speed = Math.hypot(p.vx, p.vy);
      p.flingTimer = speed > 90 ? 2.4 : 0.8;
      playSfx(speed > 90 ? 'toss' : 'boop', soundRef.current);
      speak();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    let rafId = 0;
    let lastTs = performance.now();

    const step = (ts: number) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      const maxX = window.innerWidth - RADIUS;
      const maxY = window.innerHeight - RADIUS;

      if (!p.dragging) {
        if (p.flingTimer > 0) {
          // Free rolling/bouncing fling physics
          p.flingTimer = Math.max(0, p.flingTimer - dt);
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          // Soft damping
          const damp = Math.pow(0.28, dt);
          p.vx *= damp;
          p.vy *= damp;

          // Bounce softly off viewport edges
          if (p.x < RADIUS) {
            p.x = RADIUS;
            p.vx = Math.abs(p.vx) * 0.72;
          } else if (p.x > maxX) {
            p.x = maxX;
            p.vx = -Math.abs(p.vx) * 0.72;
          }
          if (p.y < RADIUS) {
            p.y = RADIUS;
            p.vy = Math.abs(p.vy) * 0.72;
          } else if (p.y > maxY) {
            p.y = maxY;
            p.vy = -Math.abs(p.vy) * 0.72;
          }

          if (Math.abs(p.vx) > 4) p.facing = p.vx >= 0 ? 1 : -1;
          p.angle += (p.vx * dt) / (RADIUS * 0.78);
        } else if (p.hasPointer && isFinePointer && !reducedMotion) {
          // Smooth spring follow behind cursor
          const tx = Math.max(RADIUS, Math.min(maxX, p.targetX));
          const ty = Math.max(RADIUS, Math.min(maxY, p.targetY));
          const dx = tx - p.x;
          const dy = ty - p.y;
          const dist = Math.hypot(dx, dy);

          if (dist > 1.2) {
            const accel = 18;
            const prevX = p.x;
            p.vx += (dx * accel - p.vx * 6.5) * dt;
            p.vy += (dy * accel - p.vy * 6.5) * dt;
            p.x += p.vx * dt;
            p.y += p.vy * dt;

            const movedX = p.x - prevX;
            if (Math.abs(movedX) > 0.15) {
              p.facing = movedX >= 0 ? 1 : -1;
            }
            // Roll physically proportional to horizontal travel speed
            p.angle += movedX / (RADIUS * 0.78);
          } else {
            // Settle gently upright toward 0 deg when resting next to cursor
            p.vx *= 0.8;
            p.vy *= 0.8;
            const normAngle = Math.atan2(Math.sin(p.angle), Math.cos(p.angle));
            p.angle -= normAngle * Math.min(1, dt * 6);
          }
        }
      }

      if (catRef.current) {
        const scale = p.dragging ? 1.12 : 1;
        catRef.current.style.transform = `translate3d(${(p.x - RADIUS).toFixed(1)}px, ${(p.y - RADIUS).toFixed(1)}px, 0) scale(${scale})`;
        const sprite = catRef.current.firstElementChild as SVGElement | null;
        if (sprite) {
          sprite.style.transform = `rotate(${((p.angle * 180) / Math.PI).toFixed(1)}deg) scaleX(${p.facing})`;
        }
      }
      if (thrustRef.current) {
        const speed = Math.hypot(p.vx, p.vy);
        thrustRef.current.style.opacity = speed > 65 || p.dragging ? '1' : '0';
      }
      if (bubbleRef.current) {
        const bx = Math.max(88, Math.min(window.innerWidth - 88, p.x));
        const by = Math.max(38, p.y - 26);
        bubbleRef.current.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 0) translate(-50%, -100%)`;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const p = physicsRef.current;
    p.dragging = true;
    p.dragOffsetX = e.clientX - p.x;
    p.dragOffsetY = e.clientY - p.y;
    p.lastDragX = p.x;
    p.lastDragY = p.y;
    p.vx = 0;
    p.vy = 0;
    p.flingTimer = 0;
    setDragging(true);
  };

  return (
    <>
    <div
      ref={catRef}
      role="img"
      aria-label="Draggable rolling pixel astronaut cat cursor buddy"
      title="Drag & toss the astro-cat!"
      onPointerDown={handlePointerDown}
      style={{
        width: `${CAT_SIZE}px`,
        height: `${CAT_SIZE}px`,
        transform: 'translate3d(120px, 120px, 0)',
      }}
      className={`fixed top-0 left-0 z-40 select-none touch-none ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* Rolling Mistral pixel-mosaic astronaut cat */}
      <svg
        width={CAT_SIZE}
        height={CAT_SIZE}
        viewBox="0 0 20 20"
        shapeRendering="crispEdges"
        className="w-full h-full block drop-shadow-[0_1px_1px_rgba(26,25,24,0.22)]"
      >
        {/* Tiny thruster puff when zooming/tossed */}
        <g ref={thrustRef} style={{ opacity: 0, transition: 'opacity 120ms ease-out' }}>
          <rect x="0" y="10" width="2" height="2" fill="#F49B4E" />
          <rect x="1" y="11" width="2" height="1" fill="#FCE17B" />
        </g>

        {/* Little oxygen jetpack on back */}
        <rect x="2" y="7" width="3" height="6" fill="#2B2829" />
        <rect x="3" y="8" width="2" height="4" fill="#D7D1C7" />
        <rect x="3" y="9" width="1" height="2" fill="#699A9E" />

        {/* Bubble space helmet outer glass ring */}
        <rect x="6" y="2" width="8" height="1" fill="#2B2829" />
        <rect x="5" y="3" width="10" height="1" fill="#2B2829" />
        <rect x="4" y="4" width="12" height="8" fill="#2B2829" />
        <rect x="5" y="12" width="10" height="1" fill="#2B2829" />

        {/* Helmet glass tint fill */}
        <rect x="6" y="3" width="8" height="9" fill="#CDE5EB" className="dark:fill-[#5E8290]" />
        <rect x="5" y="4" width="10" height="8" fill="#CDE5EB" className="dark:fill-[#5E8290]" />

        {/* Cute cat head inside the glass helmet */}
        <rect x="7" y="5" width="2" height="2" fill="#2B2829" />
        <rect x="12" y="5" width="2" height="2" fill="#2B2829" />
        <rect x="8" y="6" width="1" height="1" fill="#D6A49B" />
        <rect x="12" y="6" width="1" height="1" fill="#D6A49B" />
        <rect x="7" y="7" width="7" height="4" fill="#FFFFFF" className="dark:fill-[#EFEBE4]" />
        <rect x="7" y="6" width="3" height="2" fill="#4B4849" />
        <rect x="12" y="6" width="2" height="2" fill="#4B4849" />
        {/* Eyes & tiny pink nose */}
        <rect x="8" y="8" width="1" height="2" fill="#2B2829" />
        <rect x="12" y="8" width="1" height="2" fill="#2B2829" />
        <rect x="10" y="9" width="1" height="1" fill="#D6A49B" />

        {/* Glossy visor glint on upper-left glass */}
        <rect x="6" y="4" width="2" height="1" fill="#FFFFFF" opacity="0.9" />
        <rect x="6" y="5" width="1" height="1" fill="#FFFFFF" opacity="0.9" />

        {/* Orange-amber astronaut collar ring */}
        <rect x="5" y="12" width="10" height="2" fill="#2B2829" />
        <rect x="6" y="12" width="8" height="1" fill="#E5713B" />

        {/* Round tucked white space suit body */}
        <rect x="5" y="14" width="10" height="3" fill="#2B2829" />
        <rect x="6" y="14" width="8" height="2" fill="#F5F2EC" />
        <rect x="9" y="14" width="2" height="1" fill="#699A9E" />
        <rect x="6" y="17" width="3" height="1" fill="#2B2829" />
        <rect x="11" y="17" width="3" height="1" fill="#2B2829" />
        <rect x="7" y="16" width="2" height="1" fill="#E5713B" />
        <rect x="11" y="16" width="2" height="1" fill="#E5713B" />

        {/* Tiny floating tail peeking behind suit */}
        <rect x="3" y="14" width="2" height="2" fill="#4B4849" />
        <rect x="2" y="15" width="1" height="1" fill="#2B2829" />

        {/* Tiny space antenna on helmet top */}
        <rect x="10" y="1" width="1" height="1" fill="#2B2829" />
        <rect x="10" y="0" width="1" height="1" fill="#F8BE54" />
      </svg>
    </div>
    {line && (
      <div
        ref={bubbleRef}
        role="status"
        aria-live="polite"
        style={{
          transform: `translate3d(${Math.max(88, Math.min(window.innerWidth - 88, physicsRef.current.x))}px, ${Math.max(38, physicsRef.current.y - 26)}px, 0) translate(-50%, -100%)`,
        }}
        className="pointer-events-none fixed top-0 left-0 z-40 max-w-[200px] px-2 py-1 rounded-sm border border-on-surface bg-surface text-on-surface font-label text-[10px] leading-[14px] text-center shadow-sm"
      >
        {line}
      </div>
    )}
    </>
  );
}
