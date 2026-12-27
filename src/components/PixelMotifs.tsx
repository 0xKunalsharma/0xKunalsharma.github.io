import { useEffect, useRef } from 'react';

interface IconProps {
  className?: string;
}

function px(ctx: CanvasRenderingContext2D, x: number, y: number, w = 1, h = 1) {
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

export function PixelSunIcon({ className = '' }: IconProps) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="5" y="0" width="2" height="2" fill="#F49B4E" />
      <rect x="5" y="10" width="2" height="2" fill="#F49B4E" />
      <rect x="0" y="5" width="2" height="2" fill="#F49B4E" />
      <rect x="10" y="5" width="2" height="2" fill="#F49B4E" />
      <rect x="2" y="2" width="1" height="1" fill="#F8BE54" />
      <rect x="9" y="2" width="1" height="1" fill="#F8BE54" />
      <rect x="2" y="9" width="1" height="1" fill="#F8BE54" />
      <rect x="9" y="9" width="1" height="1" fill="#F8BE54" />
      <rect x="4" y="3" width="4" height="6" fill="#FCE17B" />
      <rect x="3" y="4" width="6" height="4" fill="#FCE17B" />
      <rect x="5" y="5" width="2" height="2" fill="#F49B4E" />
    </svg>
  );
}

export function PixelMoonIcon({ className = '' }: IconProps) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="1" width="4" height="1" fill="#5C5A55" />
      <rect x="2" y="2" width="3" height="2" fill="#5C5A55" />
      <rect x="1" y="4" width="3" height="4" fill="#5C5A55" />
      <rect x="2" y="8" width="3" height="2" fill="#5C5A55" />
      <rect x="4" y="10" width="5" height="1" fill="#5C5A55" />
      <rect x="8" y="8" width="2" height="2" fill="#5C5A55" />
      <rect x="4" y="2" width="2" height="2" fill="#8C8880" />
      <rect x="3" y="4" width="2" height="4" fill="#8C8880" />
      <rect x="9" y="2" width="1" height="1" fill="#F49B4E" />
      <rect x="10" y="3" width="1" height="1" fill="#FCE17B" />
      <rect x="8" y="3" width="1" height="1" fill="#FCE17B" />
    </svg>
  );
}

export function PixelCatIcon({ className = '' }: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="3" height="3" fill="#2B2829" />
      <rect x="11" y="2" width="3" height="3" fill="#2B2829" />
      <rect x="3" y="3" width="1" height="2" fill="#D6A49B" />
      <rect x="12" y="3" width="1" height="2" fill="#D6A49B" />
      <rect x="2" y="5" width="12" height="8" fill="#2B2829" />
      <rect x="3" y="13" width="10" height="1" fill="#2B2829" />
      <rect x="3" y="6" width="10" height="6" fill="#FFFFFF" />
      <rect x="4" y="12" width="8" height="1" fill="#FFFFFF" />
      <rect x="3" y="5" width="4" height="3" fill="#4B4849" />
      <rect x="10" y="5" width="3" height="2" fill="#4B4849" />
      <rect x="5" y="8" width="1" height="2" fill="#2B2829" />
      <rect x="10" y="8" width="1" height="2" fill="#2B2829" />
      <rect x="7" y="10" width="2" height="1" fill="#D6A49B" />
    </svg>
  );
}

export function PixelPaperIcon({ className = '' }: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="1" width="9" height="14" fill="#2B2829" />
      <rect x="4" y="2" width="7" height="12" fill="#F5EFE4" />
      <rect x="10" y="1" width="3" height="3" fill="#EE8849" />
      <rect x="5" y="5" width="5" height="1" fill="#8C8880" />
      <rect x="5" y="7" width="5" height="1" fill="#8C8880" />
      <rect x="5" y="9" width="4" height="1" fill="#8C8880" />
      <rect x="5" y="11" width="3" height="1" fill="#E36B39" />
    </svg>
  );
}

export function PixelRobotIcon({ className = '' }: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="7" y="1" width="2" height="1" fill="#E5713B" />
      <rect x="7" y="2" width="2" height="3" fill="#2B2829" />
      <rect x="2" y="5" width="12" height="9" fill="#2B2829" />
      <rect x="3" y="6" width="10" height="7" fill="#E7E4DC" />
      <rect x="3" y="12" width="10" height="1" fill="#BCB8AE" />
      <rect x="4" y="7" width="8" height="4" fill="#2D3438" />
      <rect x="5" y="8" width="2" height="2" fill="#79DFD9" />
      <rect x="9" y="8" width="2" height="2" fill="#79DFD9" />
      <rect x="1" y="8" width="1" height="3" fill="#699A9E" />
      <rect x="14" y="8" width="1" height="3" fill="#699A9E" />
    </svg>
  );
}

export function PixelTrophyIcon({ className = '' }: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="2" width="8" height="6" fill="#2B2829" />
      <rect x="2" y="3" width="2" height="3" fill="#E36B39" />
      <rect x="12" y="3" width="2" height="3" fill="#E36B39" />
      <rect x="5" y="3" width="6" height="4" fill="#F8BE54" />
      <rect x="5" y="3" width="2" height="3" fill="#FCE17B" />
      <rect x="6" y="7" width="4" height="3" fill="#E36B39" />
      <rect x="7" y="10" width="2" height="2" fill="#2B2829" />
      <rect x="4" y="12" width="8" height="2" fill="#2B2829" />
      <rect x="5" y="12" width="6" height="1" fill="#F49B4E" />
    </svg>
  );
}

export function PixelTerminalIcon({ className = '' }: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="1" y="2" width="14" height="12" fill="#2B2829" />
      <rect x="2" y="3" width="12" height="2" fill="#4B4849" />
      <rect x="3" y="3" width="1" height="1" fill="#E36B39" />
      <rect x="5" y="3" width="1" height="1" fill="#F8BE54" />
      <rect x="2" y="5" width="12" height="8" fill="#1F2427" />
      <rect x="4" y="7" width="1" height="1" fill="#79DFD9" />
      <rect x="5" y="8" width="1" height="1" fill="#79DFD9" />
      <rect x="4" y="9" width="1" height="1" fill="#79DFD9" />
      <rect x="7" y="10" width="4" height="1" fill="#F49B4E" />
    </svg>
  );
}

export function PixelBookIcon({ className = '' }: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="1" y="3" width="14" height="10" fill="#2B2829" />
      <rect x="2" y="4" width="5" height="8" fill="#9FA874" />
      <rect x="9" y="4" width="5" height="8" fill="#E36B39" />
      <rect x="3" y="4" width="4" height="7" fill="#F5EFE4" />
      <rect x="9" y="4" width="4" height="7" fill="#F5EFE4" />
      <rect x="7" y="4" width="2" height="9" fill="#5C5A55" />
      <rect x="4" y="6" width="2" height="1" fill="#B5BD87" />
      <rect x="10" y="6" width="2" height="1" fill="#F49B4E" />
      <rect x="4" y="8" width="2" height="1" fill="#B5BD87" />
      <rect x="10" y="8" width="2" height="1" fill="#F49B4E" />
    </svg>
  );
}

export function PixelTuxIcon({ className = '' }: IconProps) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="1" width="6" height="2" fill="#2A292E" />
      <rect x="3" y="3" width="8" height="9" fill="#2A292E" />
      <rect x="2" y="6" width="1" height="4" fill="#2A292E" />
      <rect x="11" y="6" width="1" height="4" fill="#2A292E" />
      <rect x="5" y="6" width="4" height="6" fill="#FAF9F6" />
      <rect x="4" y="5" width="6" height="1" fill="#CC4E3B" />
      <rect x="3" y="6" width="2" height="2" fill="#CC4E3B" />
      <rect x="5" y="3" width="1" height="1" fill="#FAF9F6" />
      <rect x="8" y="3" width="1" height="1" fill="#FAF9F6" />
      <rect x="6" y="4" width="2" height="1" fill="#EE9535" />
      <rect x="3" y="12" width="3" height="1" fill="#EE9535" />
      <rect x="8" y="12" width="3" height="1" fill="#EE9535" />
    </svg>
  );
}

/** Crisp 4px stepped Mistral sunset bar for modal top edges */
export function PixelHorizonBar() {
  return (
    <div aria-hidden="true" className="w-full h-1.5 flex shrink-0 overflow-hidden">
      <div className="h-full w-1/6 bg-[#9FA874]" />
      <div className="h-full w-1/6 bg-[#B5BD87]" />
      <div className="h-full w-1/6 bg-[#FCE17B]" />
      <div className="h-full w-1/6 bg-[#F8BE54]" />
      <div className="h-full w-1/6 bg-[#F49B4E]" />
      <div className="h-full w-1/6 bg-[#E36B39]" />
    </div>
  );
}

interface FooterPalette {
  bg: string;
  sunTop: string;
  sunMid: string;
  sunCore: string;
  treeDark: string;
  treeMid: string;
  treeLight: string;
  trunk: string;
  wall: string;
  roof: string;
  window: string;
  door: string;
  grassTop: string;
  grassMid: string;
  grassLow: string;
  grassBase: string;
  catOutline: string;
  catFur: string;
  catPatch: string;
  catEar: string;
  tuxBlack: string;
  tuxBelly: string;
  tuxOrange: string;
  tuxScarf: string;
  dust: string;
  sparkle: string;
  flowers: string[];
}

const FOOTER_LIGHT: FooterPalette = {
  bg: '#FAF8F5',
  sunTop: '#F49B4E',
  sunMid: '#F8BE54',
  sunCore: '#FCE17B',
  treeDark: '#5F6B4B',
  treeMid: '#768259',
  treeLight: '#929E6E',
  trunk: '#755B45',
  wall: '#EADCC8',
  roof: '#C86442',
  window: '#F7C95B',
  door: '#6C5947',
  grassTop: '#B5BD87',
  grassMid: '#9FA874',
  grassLow: '#889062',
  grassBase: '#727855',
  catOutline: '#2B2829',
  catFur: '#FFFFFF',
  catPatch: '#4B4849',
  catEar: '#D6A49B',
  tuxBlack: '#2A292E',
  tuxBelly: '#FAF9F6',
  tuxOrange: '#EE9535',
  tuxScarf: '#CC4E3B',
  dust: '#D8CFC2',
  sparkle: '#F49B4E',
  flowers: ['#F5D66B', '#E88B6F', '#9BA8D1', '#FFFFFF'],
};

const FOOTER_DARK: FooterPalette = {
  bg: '#171614',
  sunTop: '#B95328',
  sunMid: '#DA7B38',
  sunCore: '#FCD668',
  treeDark: '#262F1F',
  treeMid: '#36432B',
  treeLight: '#495838',
  trunk: '#3D2E22',
  wall: '#443C33',
  roof: '#8E4431',
  window: '#FCD56C',
  door: '#29221B',
  grassTop: '#606D43',
  grassMid: '#4C5736',
  grassLow: '#3A4329',
  grassBase: '#2A311E',
  catOutline: '#151313',
  catFur: '#EFEBE4',
  catPatch: '#4E4948',
  catEar: '#C98B82',
  tuxBlack: '#1E1D21',
  tuxBelly: '#EAE6DF',
  tuxOrange: '#EA9133',
  tuxScarf: '#C94D3C',
  dust: '#504A41',
  sparkle: '#FCD668',
  flowers: ['#CFAF51', '#BE6E56', '#7682AD', '#B8B3A8'],
};

function drawFooterTux(
  ctx: CanvasRenderingContext2D,
  pal: FooterPalette,
  x: number,
  groundY: number,
  stride: number,
  hopY: number
) {
  const tx = Math.round(x);
  const ty = Math.round(groundY - hopY);

  // Ground shadow
  if (hopY < 10) {
    ctx.fillStyle = pal.grassBase;
    px(ctx, tx - 4, groundY, 8, 1);
  }

  // Trailing fluttering red scarf tails
  const scarfFlutter = Math.sin(stride * 1.4) > 0 ? -1 : 0;
  ctx.fillStyle = pal.tuxScarf;
  px(ctx, tx - 7, ty - 7 + scarfFlutter, 3, 1);
  px(ctx, tx - 8, ty - 6 + scarfFlutter, 2, 1);

  // Frantic little orange feet running right
  const stepA = Math.sin(stride) > 0 ? -1 : 0;
  const stepB = Math.sin(stride) <= 0 ? -1 : 0;
  ctx.fillStyle = pal.tuxOrange;
  px(ctx, tx - 3 + (stepA === -1 ? 1 : 0), ty - 1 + stepA, 3, 1);
  px(ctx, tx + 1 + (stepB === -1 ? 1 : 0), ty - 1 + stepB, 3, 1);

  // Lean slightly forward while fleeing!
  ctx.fillStyle = pal.tuxBlack;
  px(ctx, tx - 4, ty - 9, 8, 8);
  px(ctx, tx - 3, ty - 11, 6, 2);
  px(ctx, tx - 1, ty - 12, 4, 1);

  // White belly
  ctx.fillStyle = pal.tuxBelly;
  px(ctx, tx - 1, ty - 7, 4, 6);
  px(ctx, tx, ty - 8, 3, 1);

  // Scarf wrap
  ctx.fillStyle = pal.tuxScarf;
  px(ctx, tx - 3, ty - 8, 7, 1);

  // Flippers flapping excitedly!
  const flap = Math.sin(stride * 1.6) > 0 ? -2 : 0;
  ctx.fillStyle = pal.tuxBlack;
  px(ctx, tx - 5, ty - 7 + flap, 1, 4);
  px(ctx, tx + 4, ty - 8 + flap, 2, 3);

  // Wide panicked/happy eye & beak pointing right
  ctx.fillStyle = pal.tuxBelly;
  px(ctx, tx + 1, ty - 10, 3, 2);
  ctx.fillStyle = pal.catOutline;
  px(ctx, tx + 2, ty - 10, 1, 1);
  ctx.fillStyle = pal.tuxOrange;
  px(ctx, tx + 3, ty - 9, 3, 1);
}

function drawJumpingCat(
  ctx: CanvasRenderingContext2D,
  pal: FooterPalette,
  x: number,
  groundY: number,
  jumpProgress: number,
  airborneHeight: number,
  tailWave: number
) {
  const cx = Math.round(x);
  const cy = Math.round(groundY - airborneHeight);
  const inAir = airborneHeight > 2;
  const goingUp = jumpProgress < 0.5;

  // Dynamic shadow shrinks subtly at jump apex
  const shadowW = airborneHeight > 6 ? 6 : airborneHeight > 2 ? 8 : 10;
  ctx.fillStyle = pal.grassBase;
  px(ctx, cx - Math.floor(shadowW / 2), groundY, shadowW, 1);

  // Swishing outstretched tail
  const tailLift = inAir ? (goingUp ? 1 : -1) : Math.round(Math.sin(tailWave));
  ctx.fillStyle = pal.catOutline;
  px(ctx, cx - 8, cy - 7 + tailLift, 2, 2);
  px(ctx, cx - 10, cy - 9 + tailLift, 2, 2);
  px(ctx, cx - 9, cy - 11 + tailLift, 2, 2);
  ctx.fillStyle = pal.catPatch;
  px(ctx, cx - 9, cy - 8 + tailLift, 2, 1);
  px(ctx, cx - 10, cy - 10 + tailLift, 1, 2);

  // Legs stretch wide during jump, tuck on landing
  ctx.fillStyle = pal.catOutline;
  if (inAir) {
    // Stretched leaping paws!
    px(ctx, cx - 7, cy - 3 + (goingUp ? 1 : -1), 3, 2);
    px(ctx, cx + 4, cy - 5 + (goingUp ? -1 : 2), 4, 2);
    ctx.fillStyle = pal.catFur;
    px(ctx, cx - 6, cy - 3 + (goingUp ? 1 : -1), 2, 1);
    px(ctx, cx + 5, cy - 4 + (goingUp ? -1 : 2), 2, 1);
  } else {
    px(ctx, cx - 5, cy - 3, 3, 3);
    px(ctx, cx + 2, cy - 3, 3, 3);
    ctx.fillStyle = pal.catFur;
    px(ctx, cx - 4, cy - 3, 1, 2);
    px(ctx, cx + 3, cy - 3, 1, 2);
  }

  // Body (slightly elongated horizontally mid-leap)
  ctx.fillStyle = pal.catOutline;
  px(ctx, cx - 6, cy - 8, 12, 5);
  px(ctx, cx - 5, cy - 9, 10, 1);
  ctx.fillStyle = pal.catFur;
  px(ctx, cx - 5, cy - 7, 10, 4);
  px(ctx, cx - 4, cy - 8, 8, 1);
  ctx.fillStyle = pal.catPatch;
  px(ctx, cx - 5, cy - 8, 4, 3);

  // Cute leaping head facing right
  const hx = cx + 2;
  const hy = cy - 14 + (inAir ? (goingUp ? -1 : 0) : 0);
  ctx.fillStyle = pal.catOutline;
  px(ctx, hx, hy - 2, 3, 3);
  px(ctx, hx + 5, hy - 2, 3, 3);
  ctx.fillStyle = pal.catPatch;
  px(ctx, hx + 1, hy - 1, 1, 2);
  px(ctx, hx + 6, hy - 1, 1, 2);
  ctx.fillStyle = pal.catEar;
  px(ctx, hx + 1, hy, 1, 1);
  px(ctx, hx + 6, hy, 1, 1);

  ctx.fillStyle = pal.catOutline;
  px(ctx, hx - 1, hy + 1, 10, 6);
  px(ctx, hx, hy, 8, 7);
  ctx.fillStyle = pal.catFur;
  px(ctx, hx, hy + 1, 8, 5);
  px(ctx, hx + 1, hy, 6, 6);
  ctx.fillStyle = pal.catPatch;
  px(ctx, hx, hy + 1, 3, 2);
  px(ctx, hx + 6, hy + 1, 2, 2);
  ctx.fillStyle = pal.catOutline;
  px(ctx, hx + 2, hy + 3, 1, 2);
  px(ctx, hx + 6, hy + 3, 1, 2);
  ctx.fillStyle = pal.catEar;
  px(ctx, hx + 4, hy + 5, 1, 1);
}

/** Animated full-width Mistral pixel-mosaic footer strip where the cat continuously jumps and chases Tux */
export function PixelFooterMeadow({ onSecretTrigger }: { onSecretTrigger?: () => void } = {}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boostRef = useRef<{ extraSpeed: number; extraJump: number; sparkle: { x: number; y: number; life: number } | null }>({
    extraSpeed: 0,
    extraJump: 0,
    sparkle: null,
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const GRID_H = 38;
    const GROUND_Y = 30;
    let gridW = 320;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const aspect = Math.max(2.2, rect.width / Math.max(1, rect.height));
      gridW = Math.min(2400, Math.max(180, Math.round(GRID_H * aspect)));
      canvas.width = gridW;
      canvas.height = GRID_H;
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDark = () => document.documentElement.classList.contains('dark');

    let rafId = 0;
    let lastTs = performance.now();
    let elapsed = 0;
    let tuxX = gridW * 0.52;
    let jumpTimer = 0;
    let dustTimer = 0;
    let dust: { x: number; y: number; vx: number; vy: number; life: number }[] = [];

    const render = (time: number, dt: number) => {
      const pal = isDark() ? FOOTER_DARK : FOOTER_LIGHT;
      const boost = boostRef.current;

      boost.extraSpeed = Math.max(0, boost.extraSpeed - dt * 26);
      boost.extraJump = Math.max(0, boost.extraJump - dt * 8);

      const speed = 28 + boost.extraSpeed;
      if (!reducedMotion) {
        tuxX += speed * dt;
        if (tuxX > gridW + 36) {
          tuxX = -20;
        }
        jumpTimer = (jumpTimer + dt * 1.45) % 1;

        dustTimer += dt;
        if (dustTimer > 0.16) {
          dustTimer = 0;
          dust.push({
            x: tuxX - 4,
            y: GROUND_Y - 1,
            vx: -8 - Math.random() * 5,
            vy: -4 - Math.random() * 4,
            life: 0,
          });
        }
        dust = dust
          .map((d) => ({ ...d, x: d.x + d.vx * dt, y: d.y + d.vy * dt, life: d.life + dt }))
          .filter((d) => d.life < 0.45);

        if (boost.sparkle) {
          boost.sparkle.life += dt;
          if (boost.sparkle.life >= 0.7) boost.sparkle = null;
        }
      } else {
        tuxX = gridW * 0.56;
        jumpTimer = 0.4;
      }

      const catX = tuxX - 24;
      // Continuous playful parabolic jump arc for the chasing cat
      const jumpPeak = 11 + boost.extraJump;
      const catAirY = Math.sin(jumpTimer * Math.PI) * jumpPeak;
      const tuxHopY = reducedMotion ? 0 : Math.abs(Math.sin(time * 9)) * 2.2;

      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, gridW, GRID_H);

      // Soft peeking sun arc right side
      const sunX = Math.round(gridW * 0.76);
      ctx.fillStyle = pal.sunTop;
      px(ctx, sunX - 13, GROUND_Y - 4, 26, 4);
      ctx.fillStyle = pal.sunMid;
      px(ctx, sunX - 9, GROUND_Y - 7, 18, 3);
      ctx.fillStyle = pal.sunCore;
      px(ctx, sunX - 5, GROUND_Y - 9, 10, 2);

      // Background pine trees
      const pinePositions = [0.08, 0.12, 0.42, 0.64, 0.91];
      for (const p of pinePositions) {
        const pxTree = Math.round(gridW * p);
        ctx.fillStyle = pal.trunk;
        px(ctx, pxTree, GROUND_Y - 5, 2, 5);
        ctx.fillStyle = pal.treeDark;
        px(ctx, pxTree - 3, GROUND_Y - 7, 8, 3);
        ctx.fillStyle = pal.treeMid;
        px(ctx, pxTree - 2, GROUND_Y - 10, 6, 3);
        ctx.fillStyle = pal.treeLight;
        px(ctx, pxTree - 1, GROUND_Y - 12, 4, 2);
      }

      // Cozy background cottage
      const hx = Math.round(gridW * 0.25);
      ctx.fillStyle = pal.wall;
      px(ctx, hx, GROUND_Y - 8, 12, 8);
      ctx.fillStyle = pal.roof;
      px(ctx, hx - 1, GROUND_Y - 10, 14, 2);
      px(ctx, hx + 1, GROUND_Y - 12, 10, 2);
      px(ctx, hx + 3, GROUND_Y - 14, 6, 2);
      ctx.fillStyle = pal.window;
      px(ctx, hx + 3, GROUND_Y - 6, 2, 2);
      ctx.fillStyle = pal.door;
      px(ctx, hx + 7, GROUND_Y - 5, 2, 5);

      // Wide rolling sage grass ribbon across the very bottom edge
      ctx.fillStyle = pal.grassTop;
      px(ctx, 0, GROUND_Y, gridW, 2);
      ctx.fillStyle = pal.grassMid;
      px(ctx, 0, GROUND_Y + 2, gridW, 2);
      ctx.fillStyle = pal.grassLow;
      px(ctx, 0, GROUND_Y + 4, gridW, 2);
      ctx.fillStyle = pal.grassBase;
      px(ctx, 0, GROUND_Y + 6, gridW, 2);

      // Swaying grass tufts & tiny wildflowers
      for (let x = 6; x < gridW - 6; x += 14) {
        const sway = reducedMotion ? 0 : Math.round(Math.sin(time * 2.2 + x * 0.2) * 0.6);
        ctx.fillStyle = pal.grassTop;
        px(ctx, x + sway, GROUND_Y - 2, 1, 2);
        if (x % 28 === 6) {
          ctx.fillStyle = pal.flowers[(x / 14) % pal.flowers.length];
          px(ctx, x + 5, GROUND_Y - 1, 1, 1);
        }
      }

      // Hidden twinkling cerulean speck (subtle Easter egg trigger)
      const speckX = Math.round(gridW * 0.88);
      const twinkle = reducedMotion ? 0.8 : 0.45 + 0.55 * Math.abs(Math.sin(time * 2.1));
      ctx.globalAlpha = twinkle;
      ctx.fillStyle = twinkle > 0.78 ? '#E8FCFF' : '#8CE6F0';
      px(ctx, speckX, GROUND_Y - 2, 1, 1);
      ctx.globalAlpha = 1;

      // Dust puffs behind Tux & cat landings
      for (const d of dust) {
        ctx.globalAlpha = Math.max(0.15, (1 - d.life / 0.45) * 0.8);
        ctx.fillStyle = pal.dust;
        px(ctx, d.x, d.y, 1, 1);
      }
      ctx.globalAlpha = 1;

      // Tux fleeing cheerfully ahead!
      drawFooterTux(ctx, pal, tuxX, GROUND_Y, reducedMotion ? 0 : time * 12, tuxHopY);

      // Hero cat continuously jumping & chasing right behind Tux!
      drawJumpingCat(ctx, pal, catX, GROUND_Y, jumpTimer, catAirY, time * 5);

      // Sparkle pop when clicked
      if (boost.sparkle) {
        const sp = boost.sparkle;
        const p = sp.life / 0.7;
        ctx.globalAlpha = 1 - p;
        ctx.fillStyle = pal.sparkle;
        px(ctx, sp.x, sp.y - p * 6 - 1, 1, 3);
        px(ctx, sp.x - 1, sp.y - p * 6, 3, 1);
        ctx.globalAlpha = 1;
      }
    };

    const tick = (ts: number) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      elapsed += dt;
      render(elapsed, dt);
      rafId = requestAnimationFrame(tick);
    };

    render(0, 0);
    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    const themeObs = new MutationObserver(() => {
      if (reducedMotion) render(elapsed, 0);
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      themeObs.disconnect();
    };
  }, []);

  const handleBoost = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gx = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const gy = ((e.clientY - rect.top) / rect.height) * canvas.height;
    const speckX = Math.round(canvas.width * 0.88);
    if (onSecretTrigger && Math.abs(gx - speckX) <= 10 && gy <= 28) {
      boostRef.current.sparkle = { x: speckX, y: Math.max(8, gy), life: 0 };
      onSecretTrigger();
      return;
    }
    boostRef.current.extraSpeed = 24;
    boostRef.current.extraJump = 5;
    boostRef.current.sparkle = { x: gx, y: Math.max(8, gy), life: 0 };
  };

  return (
    <div className="w-full overflow-hidden select-none mt-8 opacity-85 hover:opacity-100 transition-opacity duration-200">
      <button
        type="button"
        onClick={handleBoost}
        title="Click to give the chase a little boost"
        aria-label="Animated pixel-mosaic footer strip showing a tiny cat jumping continuously while chasing Tux the penguin across the grass meadow. Click to boost their speed."
        className="block w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-on-surface"
      >
        <div ref={containerRef} className="w-full h-[54px] sm:h-[64px] bg-surface">
          <canvas
            ref={canvasRef}
            className="w-full h-full block [image-rendering:pixelated]"
          />
        </div>
      </button>
    </div>
  );
}
