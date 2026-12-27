import { useEffect, useRef, useState } from 'react';
import { DIALOGUE_TABLE, SPEAKER_LABELS, SpeakerId } from '../data/worldDialogue';
import { playSfx } from '../utils/sfx';

type WeatherMode = 'clear' | 'snow' | 'rain' | 'meteors';
type SkyPhase = 'dawn' | 'day' | 'golden' | 'dusk' | 'night';

const WEATHER_ORDER: WeatherMode[] = ['clear', 'snow', 'rain', 'meteors'];

function getLocalSkyPhase(): SkyPhase {
  const h = new Date().getHours();
  if (h >= 5 && h < 8) return 'dawn';
  if (h >= 8 && h < 16) return 'day';
  if (h >= 16 && h < 19) return 'golden';
  if (h >= 19 && h < 21) return 'dusk';
  return 'night';
}

function drawMoon(ctx: CanvasRenderingContext2D, pal: Palette, cx: number) {
  const mx = cx + 48;
  const my = 18;
  ctx.fillStyle = pal.star;
  px(ctx, mx - 3, my - 4, 6, 8);
  px(ctx, mx - 4, my - 3, 8, 6);
  ctx.fillStyle = pal.bg;
  px(ctx, mx - 1, my - 4, 5, 6);
  px(ctx, mx, my - 3, 5, 4);
}

const GRID_H = 104;

interface Palette {
  bg: string;
  horizon: string;
  sunCore: string;
  sunLow: string;
  sunMid: string;
  sunTop: string;
  cloudMain: string;
  cloudShade: string;
  bird: string;
  star: string;
  hillFar: string;
  hillMid: string;
  treeDark: string;
  treeMid: string;
  treeLight: string;
  trunk: string;
  grassTop: string;
  grassMid: string;
  grassLow: string;
  grassBase: string;
  soil: string;
  houseWallA: string;
  houseWallB: string;
  houseShade: string;
  roofRed: string;
  roofSlate: string;
  roofSage: string;
  windowLit: string;
  windowFrame: string;
  smoke: string;
  barnRed: string;
  barnDark: string;
  barnTrim: string;
  silo: string;
  siloShade: string;
  fence: string;
  cropA: string;
  cropB: string;
  hayLight: string;
  hayDark: string;
  pondDark: string;
  pondLight: string;
  pondRim: string;
  catOutline: string;
  catFur: string;
  catShade: string;
  catPatch: string;
  catEar: string;
  ginger: string;
  gingerDark: string;
  ballOutline: string;
  ballLight: string;
  ballMid: string;
  ballDark: string;
  ballSeam: string;
  robotBody: string;
  robotShade: string;
  robotAccent: string;
  robotVisor: string;
  robotEye: string;
  robotAntenna: string;
  tuxBlack: string;
  tuxBelly: string;
  tuxOrange: string;
  tuxScarf: string;
  sheepWool: string;
  sheepFace: string;
  foxOrange: string;
  foxWhite: string;
  dust: string;
  sparkle: string;
  heart: string;
  flowers: string[];
  butterflies: string[];
}

const LIGHT_PALETTE: Palette = {
  bg: '#FAF8F5',
  horizon: '#EBD19E',
  sunCore: '#FCE27D',
  sunLow: '#F8BE54',
  sunMid: '#F49B4E',
  sunTop: '#EE8849',
  cloudMain: '#FFFDF8',
  cloudShade: '#F1E1CD',
  bird: '#57504A',
  star: '#FAF8F5',
  hillFar: '#DCD8C8',
  hillMid: '#C3C6A7',
  treeDark: '#5F6B4B',
  treeMid: '#768259',
  treeLight: '#929E6E',
  trunk: '#755B45',
  grassTop: '#B5BD87',
  grassMid: '#9FA874',
  grassLow: '#889062',
  grassBase: '#727855',
  soil: '#C8B9A3',
  houseWallA: '#F5EFE4',
  houseWallB: '#EADCC8',
  houseShade: '#C8B8A2',
  roofRed: '#C86442',
  roofSlate: '#626871',
  roofSage: '#6E856B',
  windowLit: '#F7C95B',
  windowFrame: '#6C5947',
  smoke: '#DDD7CC',
  barnRed: '#C1553A',
  barnDark: '#963D28',
  barnTrim: '#F7F2E8',
  silo: '#D7D1C7',
  siloShade: '#B4AEA3',
  fence: '#8C6B4E',
  cropA: '#DFB654',
  cropB: '#C3943A',
  hayLight: '#E8C566',
  hayDark: '#C89B42',
  pondDark: '#6C9BAC',
  pondLight: '#8CB8C7',
  pondRim: '#B9CEB2',
  catOutline: '#2B2829',
  catFur: '#FFFFFF',
  catShade: '#D2CCC6',
  catPatch: '#4B4849',
  catEar: '#D6A49B',
  ginger: '#DF8345',
  gingerDark: '#B5602B',
  ballOutline: '#2B2829',
  ballLight: '#F39453',
  ballMid: '#E36B39',
  ballDark: '#B84225',
  ballSeam: '#8E2D1A',
  robotBody: '#E7E4DC',
  robotShade: '#BCB8AE',
  robotAccent: '#699A9E',
  robotVisor: '#2D3438',
  robotEye: '#79DFD9',
  robotAntenna: '#E5713B',
  tuxBlack: '#2A292E',
  tuxBelly: '#FAF9F6',
  tuxOrange: '#EE9535',
  tuxScarf: '#CC4E3B',
  sheepWool: '#F9F6F0',
  sheepFace: '#4E4944',
  foxOrange: '#DF733B',
  foxWhite: '#FBF7F0',
  dust: '#DCD3C5',
  sparkle: '#F49B4E',
  heart: '#DC5B4B',
  flowers: ['#F5D66B', '#F4F1EA', '#E88B6F', '#9BA8D1'],
  butterflies: ['#F6BA53', '#E88B6F', '#8DB7CE'],
};

const DARK_PALETTE: Palette = {
  bg: '#171614',
  horizon: '#6B4F2E',
  sunCore: '#FCD668',
  sunLow: '#EA9E40',
  sunMid: '#D87735',
  sunTop: '#B95328',
  cloudMain: '#383430',
  cloudShade: '#262320',
  bird: '#C9B99F',
  star: '#F5E4AF',
  hillFar: '#24221D',
  hillMid: '#2D3124',
  treeDark: '#262F1F',
  treeMid: '#36432B',
  treeLight: '#495838',
  trunk: '#3D2E22',
  grassTop: '#606D43',
  grassMid: '#4C5736',
  grassLow: '#3A4329',
  grassBase: '#2A311E',
  soil: '#24201A',
  houseWallA: '#4E473E',
  houseWallB: '#443C33',
  houseShade: '#2E2924',
  roofRed: '#8E4431',
  roofSlate: '#393E47',
  roofSage: '#3F523E',
  windowLit: '#FCD56C',
  windowFrame: '#29221B',
  smoke: '#4B4640',
  barnRed: '#8D3A27',
  barnDark: '#612518',
  barnTrim: '#C9C0B0',
  silo: '#5B564E',
  siloShade: '#3E3A34',
  fence: '#543E2B',
  cropA: '#8D7234',
  cropB: '#6E5524',
  hayLight: '#9C7E39',
  hayDark: '#725A25',
  pondDark: '#2E4C59',
  pondLight: '#467082',
  pondRim: '#3B4834',
  catOutline: '#151313',
  catFur: '#EFEBE4',
  catShade: '#AEA69B',
  catPatch: '#4E4948',
  catEar: '#C98B82',
  ginger: '#C97036',
  gingerDark: '#8F481D',
  ballOutline: '#151313',
  ballLight: '#F39453',
  ballMid: '#DC6332',
  ballDark: '#9D341C',
  ballSeam: '#6D1E10',
  robotBody: '#C4C0B7',
  robotShade: '#8E897F',
  robotAccent: '#588B90',
  robotVisor: '#1E2428',
  robotEye: '#7EF0E9',
  robotAntenna: '#F48A45',
  tuxBlack: '#1E1D21',
  tuxBelly: '#EAE6DF',
  tuxOrange: '#EA9133',
  tuxScarf: '#C94D3C',
  sheepWool: '#DED8CE',
  sheepFace: '#383430',
  foxOrange: '#D16934',
  foxWhite: '#EBE5DC',
  dust: '#504A41',
  sparkle: '#FCD668',
  heart: '#EA6B5C',
  flowers: ['#CFAF51', '#B8B3A8', '#BE6E56', '#7682AD'],
  butterflies: ['#FCD668', '#F6BF67', '#F49B4E'],
};

interface DustPuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface BurstEffect {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  kind: 'sparkle' | 'heart';
}

interface Cloud {
  x: number;
  y: number;
  w: number;
  speed: number;
  variant: number;
}

interface Bird {
  x: number;
  y: number;
  speed: number;
  phase: number;
  boostY: number;
}

interface Firefly {
  baseX: number;
  baseY: number;
  phase: number;
  speed: number;
  colorIdx: number;
}

type CatPhase = 'push' | 'pause_top' | 'roll_down' | 'chase_down' | 'catch_bottom';

function px(ctx: CanvasRenderingContext2D, x: number, y: number, w = 1, h = 1) {
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function fgGroundY(x: number, cx: number): number {
  const dx = x - cx;
  // Gentle rolling foreground hills centered near the hero cat's gentle uphill climb
  const mainClimb = -4.2 * Math.tanh((dx + 4) / 38);
  const softRoll = Math.sin(dx * 0.032) * 2.2 + Math.cos(dx * 0.075) * 0.9;
  return 79 + mainClimb + softRoll;
}

function midHillY(x: number, cx: number): number {
  const dx = x - cx;
  return 65 + Math.sin(dx * 0.025 + 1.1) * 4.5 + Math.cos(dx * 0.055) * 2.2;
}

function farHillY(x: number, cx: number): number {
  const dx = x - cx;
  return 56 + Math.sin(dx * 0.018 + 2.4) * 5 + Math.cos(dx * 0.042 + 0.5) * 2;
}

function drawStars(ctx: CanvasRenderingContext2D, pal: Palette, gridW: number, time: number) {
  ctx.fillStyle = pal.star;
  const count = Math.max(10, Math.floor(gridW / 24));
  for (let i = 0; i < count; i++) {
    const sx = ((i * 53 + 17) % (gridW - 10)) + 5;
    const sy = 4 + ((i * 29 + 7) % 34);
    const twinkle = Math.sin(time * 2.2 + i * 1.7);
    if (twinkle > -0.25) {
      ctx.globalAlpha = twinkle > 0.6 ? 0.95 : 0.45;
      px(ctx, sx, sy, 1, 1);
    }
  }
  ctx.globalAlpha = 1;
}

function drawSunset(ctx: CanvasRenderingContext2D, pal: Palette, cx: number, time: number) {
  const baseY = 51;
  const shimmer = (row: number, amp: number, speed: number) =>
    Math.round(Math.sin(time * speed + row * 0.6) * amp);

  // Soft wide horizon line stretching outward from sun
  ctx.fillStyle = pal.horizon;
  px(ctx, cx - 72, baseY, 144, 1);

  // Outer tangerine dome
  for (let row = 0; row < 27; row++) {
    const y = baseY - 1 - row;
    const norm = row / 27;
    const halfW = Math.round(44 * Math.sqrt(Math.max(0, 1 - norm * norm * 0.95)));
    const shift = row > 3 && row < 22 ? shimmer(row, 1.4, 1.0) : 0;
    ctx.fillStyle = pal.sunTop;
    px(ctx, cx - halfW + shift, y, halfW * 2, 1);
  }

  // Asymmetric Mistral orange ridge layer
  for (let row = 0; row < 18; row++) {
    const y = baseY - 1 - row;
    const norm = row / 18;
    const halfW = Math.round(40 * Math.sqrt(Math.max(0, 1 - norm * norm * 0.92)));
    const sway = Math.round(Math.sin(row * 0.45 + time * 0.85) * 2.5);
    const leftW = Math.max(5, halfW + (row > 5 ? -sway : 2));
    const rightW = Math.max(5, halfW + (row > 7 ? -3 + sway : 2));
    ctx.fillStyle = pal.sunMid;
    px(ctx, cx - leftW, y, leftW + rightW, 1);
  }

  // Stepped golden amber band
  for (let row = 0; row < 13; row++) {
    const y = baseY - 1 - row;
    const halfW = Math.round(35 - row * 2.1 + shimmer(row + 3, 1.6, 1.1));
    if (halfW > 2) {
      ctx.fillStyle = pal.sunLow;
      px(ctx, cx - halfW, y, halfW * 2, 1);
    }
  }

  // Bright yellow inner rising core
  for (let row = 0; row < 8; row++) {
    const y = baseY - 1 - row;
    const halfW = Math.round(17 - row * 1.9);
    if (halfW > 0) {
      ctx.fillStyle = pal.sunCore;
      px(ctx, cx - halfW, y, halfW * 2, 1);
    }
  }
}

function drawCloud(ctx: CanvasRenderingContext2D, pal: Palette, cloud: Cloud) {
  const x = Math.round(cloud.x);
  const y = Math.round(cloud.y);
  const w = cloud.w;

  ctx.fillStyle = pal.cloudShade;
  px(ctx, x, y + 3, w, 2);
  px(ctx, x + 2, y + 5, w - 4, 1);

  ctx.fillStyle = pal.cloudMain;
  px(ctx, x + 1, y + 2, w - 2, 2);
  if (cloud.variant === 0) {
    px(ctx, x + Math.floor(w * 0.2), y, Math.floor(w * 0.35), 2);
    px(ctx, x + Math.floor(w * 0.48), y + 1, Math.floor(w * 0.32), 2);
  } else {
    px(ctx, x + Math.floor(w * 0.3), y, Math.floor(w * 0.42), 2);
    px(ctx, x + Math.floor(w * 0.14), y + 1, Math.floor(w * 0.25), 2);
  }
}

function drawBird(ctx: CanvasRenderingContext2D, pal: Palette, bird: Bird, time: number) {
  const x = Math.round(bird.x);
  const y = Math.round(bird.y + Math.sin(time * 2.5 + bird.phase) * 1.4 - bird.boostY);
  const wingUp = Math.sin(time * 8 + bird.phase * 2) > 0;

  ctx.fillStyle = pal.bird;
  if (wingUp) {
    px(ctx, x - 2, y - 1, 1, 1);
    px(ctx, x - 1, y, 1, 1);
    px(ctx, x, y, 1, 1);
    px(ctx, x + 1, y, 1, 1);
    px(ctx, x + 2, y - 1, 1, 1);
  } else {
    px(ctx, x - 2, y + 1, 1, 1);
    px(ctx, x - 1, y, 2, 1);
    px(ctx, x + 1, y + 1, 1, 1);
  }
}

function drawPineTree(ctx: CanvasRenderingContext2D, pal: Palette, x: number, baseY: number, tall: boolean) {
  const by = Math.round(baseY);
  const h = tall ? 11 : 8;
  ctx.fillStyle = pal.trunk;
  px(ctx, x, by - 2, 2, 3);

  ctx.fillStyle = pal.treeDark;
  px(ctx, x - 2, by - 4, 6, 2);
  px(ctx, x - 1, by - 7, 4, 3);
  if (tall) {
    px(ctx, x - 3, by - 3, 8, 1);
    px(ctx, x - 1, by - 10, 4, 3);
  }
  ctx.fillStyle = pal.treeMid;
  px(ctx, x - 1, by - 4, 3, 2);
  px(ctx, x, by - h + 2, 2, 3);
  ctx.fillStyle = pal.treeLight;
  px(ctx, x, by - h, 2, 2);
}

function drawRoundTree(ctx: CanvasRenderingContext2D, pal: Palette, x: number, baseY: number) {
  const by = Math.round(baseY);
  ctx.fillStyle = pal.trunk;
  px(ctx, x, by - 4, 2, 5);
  ctx.fillStyle = pal.treeDark;
  px(ctx, x - 3, by - 9, 8, 5);
  px(ctx, x - 2, by - 11, 6, 2);
  ctx.fillStyle = pal.treeMid;
  px(ctx, x - 2, by - 10, 5, 4);
  ctx.fillStyle = pal.treeLight;
  px(ctx, x - 1, by - 11, 3, 2);
}

function drawSmoke(ctx: CanvasRenderingContext2D, pal: Palette, x: number, y: number, time: number, seed: number) {
  ctx.fillStyle = pal.smoke;
  for (let i = 0; i < 3; i++) {
    const cycle = ((time * 0.65 + i * 0.33 + seed) % 1);
    const sx = x + cycle * 6 + Math.sin(time * 2 + i + seed) * 1.2;
    const sy = y - cycle * 11;
    ctx.globalAlpha = (1 - cycle) * 0.72;
    px(ctx, sx, sy, cycle > 0.5 ? 2 : 1, 1);
  }
  ctx.globalAlpha = 1;
}

function drawHouse(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  x: number,
  baseY: number,
  w: number,
  h: number,
  roofColor: string,
  wallColor: string,
  time: number,
  seed: number,
  hasChimney = true
) {
  const by = Math.round(baseY);
  const bx = Math.round(x - w / 2);

  // Chimney
  if (hasChimney) {
    ctx.fillStyle = pal.houseShade;
    px(ctx, bx + w - 4, by - h - 5, 2, 5);
    drawSmoke(ctx, pal, bx + w - 3, by - h - 6, time, seed);
  }

  // Walls
  ctx.fillStyle = wallColor;
  px(ctx, bx, by - h, w, h + 1);
  ctx.fillStyle = pal.houseShade;
  px(ctx, bx + w - 2, by - h, 2, h + 1);

  // Pitched pixel roof
  ctx.fillStyle = roofColor;
  const roofH = Math.max(4, Math.floor(w * 0.36));
  for (let r = 0; r < roofH; r++) {
    const overhang = r === 0 ? 1 : 0;
    px(ctx, bx - overhang + r, by - h - 1 - r, Math.max(2, w + overhang * 2 - r * 2), 1);
  }

  // Door
  ctx.fillStyle = pal.windowFrame;
  px(ctx, bx + Math.floor(w / 2) - 1, by - 4, 2, 4);

  // Cozy lit windows
  ctx.fillStyle = pal.windowLit;
  px(ctx, bx + 2, by - h + 2, 2, 2);
  if (w >= 13) {
    px(ctx, bx + w - 5, by - h + 2, 2, 2);
  }
}

function getBarnShorePose(
  farmX: number,
  cx: number,
  time: number,
  reducedMotion: boolean
): { x: number; y: number; walking: boolean; facing: 1 | -1; visible: boolean } {
  const hiddenX = farmX - 3;
  const peekX = farmX - 16.5;

  if (reducedMotion) {
    return {
      x: farmX - 13,
      y: Math.round(midHillY(farmX - 13, cx)) + 1,
      walking: false,
      facing: -1,
      visible: true,
    };
  }

  const cycle = time % 15;
  let x = hiddenX;
  let walking = false;
  let facing: 1 | -1 = -1;

  if (cycle >= 4.5 && cycle < 7.0) {
    const u = (cycle - 4.5) / 2.5;
    const ease = u * u * (3 - 2 * u);
    x = hiddenX + (peekX - hiddenX) * ease;
    walking = true;
    facing = -1;
  } else if (cycle >= 7.0 && cycle < 10.5) {
    x = peekX;
    walking = false;
    facing = -1;
  } else if (cycle >= 10.5 && cycle < 13.0) {
    const u = (cycle - 10.5) / 2.5;
    const ease = u * u * (3 - 2 * u);
    x = peekX + (hiddenX - peekX) * ease;
    walking = true;
    facing = 1;
  }

  return {
    x,
    y: Math.round(midHillY(x, cx)) + 1,
    walking,
    facing,
    visible: x < farmX - 9.5,
  };
}

function drawHiddenBarnShorekeeper(
  ctx: CanvasRenderingContext2D,
  pose: { x: number; y: number; walking: boolean; facing: 1 | -1 },
  time: number
) {
  const sx = Math.round(pose.x);
  const sy = Math.round(pose.y);
  const step = pose.walking ? (Math.sin(time * 9) > 0 ? 1 : -1) : 0;
  const sway = Math.sin(time * 2.4) > 0.3 ? 1 : 0;

  ctx.save();
  ctx.translate(sx, sy);
  ctx.scale(pose.facing, 1);

  // Tiny shadow
  ctx.fillStyle = '#3C543A';
  px(ctx, -2, 0, 4, 1);

  // Walking boots
  ctx.fillStyle = '#2D3A58';
  px(ctx, -1 + (step > 0 ? 1 : 0), -1, 1, 1);
  px(ctx, 1 + (step < 0 ? -1 : 0), -1, 1, 1);

  // Veiled cloak / dress with glowing cyan hem
  ctx.fillStyle = '#6FE3EE';
  px(ctx, -2, -2, 4, 1);
  ctx.fillStyle = '#2D3A58';
  px(ctx, -2, -4, 4, 2);
  ctx.fillStyle = '#FAF9F6';
  px(ctx, -2, -6, 4, 2);
  px(ctx, -1, -5, 2, 2);
  ctx.fillStyle = '#6FE3EE';
  px(ctx, 0, -5, 1, 1);

  // Soft cream face + violet eye hint
  ctx.fillStyle = '#FFF3EA';
  px(ctx, -1, -8, 3, 2);
  ctx.fillStyle = '#A259E6';
  px(ctx, 1, -7, 1, 1);

  // Pale cerulean hair & warm hat crown
  ctx.fillStyle = '#7AC3D4';
  px(ctx, -2, -8, 1, 4);
  px(ctx, -2 + sway, -5, 1, 2);
  ctx.fillStyle = '#9FDCE6';
  px(ctx, -2, -9, 3, 1);
  ctx.fillStyle = '#F5E5B8';
  px(ctx, -2, -10, 4, 1);
  ctx.fillStyle = '#C47CF2';
  px(ctx, -1, -10, 1, 1);

  ctx.restore();

  // Tiny glowing cyan butterfly fluttering beside her
  const bx = sx + pose.facing * 5 + Math.round(Math.sin(time * 3.1));
  const by = sy - 9 + Math.round(Math.cos(time * 4.2));
  ctx.globalAlpha = 0.7 + 0.3 * Math.sin(time * 5);
  ctx.fillStyle = '#6FE3EE';
  px(ctx, bx, by, 1, 1);
  ctx.fillStyle = '#E8FCFF';
  px(ctx, bx + 1, by - (Math.sin(time * 10) > 0 ? 1 : 0), 1, 1);
  ctx.globalAlpha = 1;
}

function drawFarm(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  farmX: number,
  cx: number,
  time: number,
  reducedMotion = false
) {
  const by = Math.round(midHillY(farmX, cx)) + 1;

  // Hidden Shorekeeper figure behind the red barn (occluded as she emerges and steps back behind it)
  const shorePose = getBarnShorePose(farmX, cx, time, reducedMotion);
  drawHiddenBarnShorekeeper(ctx, shorePose, time);

  // Silo behind right side of barn
  ctx.fillStyle = pal.silo;
  px(ctx, farmX + 12, by - 16, 6, 17);
  ctx.fillStyle = pal.siloShade;
  px(ctx, farmX + 16, by - 16, 2, 17);
  // Silo dome
  ctx.fillStyle = pal.silo;
  px(ctx, farmX + 13, by - 18, 4, 2);

  // Classic Red Barn
  const bx = farmX - 10;
  ctx.fillStyle = pal.barnRed;
  px(ctx, bx, by - 12, 22, 13);
  ctx.fillStyle = pal.barnDark;
  px(ctx, bx + 19, by - 12, 3, 13);

  // Gambrel roof
  ctx.fillStyle = pal.barnDark;
  px(ctx, bx - 1, by - 13, 24, 2);
  px(ctx, bx + 1, by - 15, 20, 2);
  px(ctx, bx + 4, by - 17, 14, 2);
  px(ctx, bx + 7, by - 18, 8, 1);

  // White X barn doors & hayloft
  ctx.fillStyle = pal.barnTrim;
  px(ctx, bx + 6, by - 7, 9, 7);
  ctx.fillStyle = pal.barnDark;
  px(ctx, bx + 7, by - 6, 7, 6);
  ctx.fillStyle = pal.barnTrim;
  px(ctx, bx + 10, by - 6, 1, 6);
  // Diagonal cross-braces
  px(ctx, bx + 7, by - 5, 1, 1);
  px(ctx, bx + 8, by - 4, 1, 1);
  px(ctx, bx + 9, by - 3, 1, 1);
  px(ctx, bx + 12, by - 3, 1, 1);
  px(ctx, bx + 13, by - 4, 1, 1);
  px(ctx, bx + 14, by - 5, 1, 1);

  // Glowing hayloft window
  ctx.fillStyle = pal.windowLit;
  px(ctx, bx + 9, by - 11, 3, 2);

  // Wooden Windmill to the left of the barn
  const wx = farmX - 24;
  const wy = Math.round(midHillY(wx, cx)) + 1;
  ctx.fillStyle = pal.fence;
  px(ctx, wx - 2, wy - 5, 5, 6);
  px(ctx, wx - 1, wy - 14, 3, 9);
  px(ctx, wx, wy - 17, 1, 3);

  // Rotating 4-blade pixel windmill sails
  const hubX = wx;
  const hubY = wy - 16;
  const rot = time * 1.4;
  for (let i = 0; i < 4; i++) {
    const a = rot + (i * Math.PI) / 2;
    for (let len = 1; len <= 7; len++) {
      const sx = hubX + Math.cos(a) * len;
      const sy = hubY + Math.sin(a) * len;
      ctx.fillStyle = len > 2 ? pal.barnTrim : pal.fence;
      px(ctx, sx, sy, 1, 1);
      if (len >= 3 && len <= 6) {
        const pxOff = -Math.sin(a) * 1.2;
        const pyOff = Math.cos(a) * 1.2;
        ctx.fillStyle = pal.houseWallB;
        px(ctx, sx + pxOff, sy + pyOff, 1, 1);
      }
    }
  }
  ctx.fillStyle = pal.barnRed;
  px(ctx, hubX, hubY, 1, 1);

  // Crop rows beside the farm on the gentle slope
  for (let row = 0; row < 4; row++) {
    const cxRow = farmX + 20 + row * 4;
    const cyRow = Math.round(midHillY(cxRow, cx)) + 2;
    const sway = Math.round(Math.sin(time * 2 + row * 0.7) * 0.55);
    ctx.fillStyle = pal.cropB;
    px(ctx, cxRow, cyRow + 1, 3, 4);
    ctx.fillStyle = pal.cropA;
    px(ctx, cxRow + sway, cyRow - 1, 2, 2);
  }

  // Split-rail wooden fence spanning the farm pasture
  const fenceStart = farmX - 34;
  const fenceEnd = farmX + 38;
  ctx.fillStyle = pal.fence;
  for (let x = fenceStart; x <= fenceEnd; x += 6) {
    const fy = Math.round(fgGroundY(x, cx)) - 4;
    px(ctx, x, fy, 1, 4);
    if (x < fenceEnd) {
      const nextFy = Math.round(fgGroundY(x + 3, cx)) - 3;
      px(ctx, x + 1, fy + 1, 5, 1);
      px(ctx, x + 1, nextFy + 1, 5, 1);
    }
  }

  // Golden hay bales in front of the fence
  const hbx = farmX - 18;
  const hby = Math.round(fgGroundY(hbx, cx)) - 1;
  ctx.fillStyle = pal.hayDark;
  px(ctx, hbx, hby - 3, 8, 4);
  ctx.fillStyle = pal.hayLight;
  px(ctx, hbx + 1, hby - 3, 6, 3);
  ctx.fillStyle = pal.hayDark;
  px(ctx, hbx + 2, hby - 3, 1, 4);
  px(ctx, hbx + 5, hby - 3, 1, 4);

  // Tiny sleeping ginger cat curled peacefully atop the hay bale!
  const scx = hbx + 4;
  const scy = hby - 4;
  const breathe = Math.sin(time * 1.8) > 0.35 ? 1 : 0;
  ctx.fillStyle = pal.catOutline;
  px(ctx, scx - 3, scy - 2, 7, 3);
  ctx.fillStyle = pal.ginger;
  px(ctx, scx - 2, scy - 1 - breathe, 5, 2 + breathe);
  ctx.fillStyle = pal.gingerDark;
  px(ctx, scx - 2, scy - 1, 2, 1);
  // Ears
  px(ctx, scx + 2, scy - 2, 1, 1);
  px(ctx, scx + 4, scy - 2, 1, 1);
}

function drawPond(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  pondX: number,
  cx: number,
  time: number
) {
  const py = Math.round(fgGroundY(pondX, cx)) + 4;
  ctx.fillStyle = pal.pondRim;
  px(ctx, pondX - 16, py - 1, 32, 6);
  ctx.fillStyle = pal.pondDark;
  px(ctx, pondX - 14, py, 28, 5);
  px(ctx, pondX - 10, py + 5, 20, 1);

  ctx.fillStyle = pal.pondLight;
  const r1 = Math.round(Math.sin(time * 1.8) * 1.5);
  const r2 = Math.round(Math.cos(time * 1.5) * 1.5);
  px(ctx, pondX - 9 + r1, py + 1, 7, 1);
  px(ctx, pondX + 1 + r2, py + 3, 6, 1);
  px(ctx, pondX - 4 - r1, py + 4, 4, 1);

  // Cute tiny yellow duckling bobbing on the pond
  const dx = pondX + 4 + Math.sin(time * 0.7) * 5;
  const dy = py + 1 + (Math.sin(time * 3.1) > 0.4 ? -1 : 0);
  ctx.fillStyle = '#F6D35A';
  px(ctx, dx - 2, dy - 1, 4, 2);
  px(ctx, dx + 1, dy - 3, 2, 2);
  ctx.fillStyle = pal.tuxOrange;
  px(ctx, dx + 3, dy - 2, 1, 1);
  ctx.fillStyle = pal.catOutline;
  px(ctx, dx + 2, dy - 3, 1, 1);
}

function drawSheep(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  x: number,
  groundY: number,
  facing: 1 | -1,
  grazing: boolean,
  time: number,
  seed: number
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(groundY));
  ctx.scale(facing, 1);

  // Shadow
  ctx.fillStyle = pal.grassBase;
  px(ctx, -4, 0, 8, 1);

  // Legs
  ctx.fillStyle = pal.sheepFace;
  const step = Math.round(Math.sin(time * 3 + seed) * 0.5);
  px(ctx, -3 + step, -2, 1, 2);
  px(ctx, 2 - step, -2, 1, 2);

  // Fluffy wool body
  ctx.fillStyle = pal.sheepWool;
  px(ctx, -4, -6, 8, 4);
  px(ctx, -3, -7, 6, 1);

  // Little charcoal face (dips down to nibble grass!)
  const headDrop = grazing && Math.sin(time * 2.2 + seed) > -0.1 ? 2 : 0;
  ctx.fillStyle = pal.sheepFace;
  px(ctx, 3, -5 + headDrop, 2, 3);
  ctx.fillStyle = pal.sheepWool;
  px(ctx, 3, -6 + headDrop, 2, 1);

  ctx.restore();
}

function drawFox(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  x: number,
  groundY: number,
  time: number,
  hopY: number
) {
  const bx = Math.round(x);
  const by = Math.round(groundY - hopY);

  ctx.fillStyle = pal.grassBase;
  px(ctx, bx - 4, Math.round(groundY), 9, 1);

  // Fluffy wagging tail
  const wag = Math.sin(time * 4.5) > 0 ? -1 : 0;
  ctx.fillStyle = pal.foxOrange;
  px(ctx, bx - 6, by - 4 + wag, 3, 2);
  ctx.fillStyle = pal.foxWhite;
  px(ctx, bx - 7, by - 4 + wag, 1, 2);

  // Body
  ctx.fillStyle = pal.foxOrange;
  px(ctx, bx - 3, by - 5, 6, 4);
  ctx.fillStyle = pal.foxWhite;
  px(ctx, bx, by - 3, 3, 2);

  // Legs
  ctx.fillStyle = pal.catOutline;
  px(ctx, bx - 2, by - 1, 1, 1);
  px(ctx, bx + 2, by - 1, 1, 1);

  // Head & pointed ears
  ctx.fillStyle = pal.foxOrange;
  px(ctx, bx + 1, by - 9, 5, 4);
  px(ctx, bx + 1, by - 11, 2, 2);
  px(ctx, bx + 4, by - 11, 2, 2);
  ctx.fillStyle = pal.foxWhite;
  px(ctx, bx + 4, by - 6, 2, 1);
  ctx.fillStyle = pal.catOutline;
  px(ctx, bx + 4, by - 8, 1, 1);
  px(ctx, bx + 6, by - 7, 1, 1);
}

function drawBunny(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  x: number,
  groundY: number,
  hopY: number,
  facing: 1 | -1
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(groundY - hopY));
  ctx.scale(facing, 1);

  ctx.fillStyle = pal.grassBase;
  px(ctx, -3, Math.round(hopY), 6, 1);

  // Tail puff
  ctx.fillStyle = pal.catFur;
  px(ctx, -3, -3, 2, 2);
  // Body
  px(ctx, -2, -4, 5, 4);
  // Head
  px(ctx, 1, -6, 3, 3);
  // Tall ears
  px(ctx, 1, -9, 1, 3);
  px(ctx, 3, -9, 1, 3);
  ctx.fillStyle = pal.catEar;
  px(ctx, 1, -8, 1, 1);
  // Eye
  ctx.fillStyle = pal.catOutline;
  px(ctx, 3, -5, 1, 1);

  ctx.restore();
}

function drawTux(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  x: number,
  groundY: number,
  facing: 1 | -1,
  waddle: number,
  happyWave: boolean,
  hopY: number,
  blinking: boolean
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(groundY - hopY));
  ctx.scale(facing, 1);

  // Ground shadow
  ctx.fillStyle = pal.grassBase;
  px(ctx, -5, Math.round(hopY), 10, 1);

  const tilt = Math.round(Math.sin(waddle) * 0.7);
  const footA = Math.sin(waddle) > 0 ? 1 : 0;
  const footB = Math.sin(waddle) <= 0 ? 1 : 0;

  // Webbed orange feet
  ctx.fillStyle = pal.tuxOrange;
  px(ctx, -3, -1 - footA, 3, 1);
  px(ctx, 1, -1 - footB, 3, 1);

  // Plump penguin body (black back)
  ctx.fillStyle = pal.tuxBlack;
  px(ctx, -4 + tilt, -9, 8, 8);
  px(ctx, -3 + tilt, -11, 6, 2);
  px(ctx, -2 + tilt, -12, 4, 1);

  // White belly
  ctx.fillStyle = pal.tuxBelly;
  px(ctx, -2 + tilt, -7, 5, 6);
  px(ctx, -1 + tilt, -8, 4, 1);

  // Cozy red scarf!
  ctx.fillStyle = pal.tuxScarf;
  px(ctx, -3 + tilt, -8, 7, 1);
  px(ctx, -4 + tilt, -7, 2, 2);

  // Flippers (wave up when happy!)
  ctx.fillStyle = pal.tuxBlack;
  if (happyWave) {
    px(ctx, -6 + tilt, -10, 2, 4);
    px(ctx, 4 + tilt, -10, 2, 4);
  } else {
    const flap = Math.sin(waddle * 1.3) > 0.4 ? -1 : 0;
    px(ctx, -5 + tilt, -7 + flap, 1, 4);
    px(ctx, 4 + tilt, -7 - flap, 1, 4);
  }

  // Face eyes & beak
  ctx.fillStyle = pal.tuxBelly;
  px(ctx, 0 + tilt, -10, 3, 2);
  ctx.fillStyle = pal.catOutline;
  if (blinking) {
    px(ctx, 1 + tilt, -9, 2, 1);
  } else {
    px(ctx, 1 + tilt, -10, 1, 1);
    px(ctx, 3 + tilt, -10, 1, 1);
  }
  ctx.fillStyle = pal.tuxOrange;
  px(ctx, 2 + tilt, -9, 3, 1);

  ctx.restore();
}

function drawRobot(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  x: number,
  groundY: number,
  facing: 1 | -1,
  time: number,
  happy: boolean,
  hopY: number
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(groundY - hopY));
  ctx.scale(facing, 1);

  const bob = Math.sin(time * 5.2) > 0.5 ? -1 : 0;

  // Shadow
  ctx.fillStyle = pal.grassBase;
  px(ctx, -5, Math.round(hopY), 10, 1);

  // Little wheels / treads
  ctx.fillStyle = pal.robotVisor;
  px(ctx, -4, -2, 3, 2);
  px(ctx, 1, -2, 3, 2);
  ctx.fillStyle = pal.robotShade;
  const wheelDot = Math.floor(time * 6) % 2;
  px(ctx, -3 + wheelDot, -2, 1, 1);
  px(ctx, 2 - wheelDot, -2, 1, 1);

  // Boxy friendly torso
  ctx.fillStyle = pal.catOutline;
  px(ctx, -5, -8 + bob, 10, 6);
  ctx.fillStyle = pal.robotBody;
  px(ctx, -4, -7 + bob, 8, 4);
  ctx.fillStyle = pal.robotAccent;
  px(ctx, -2, -6 + bob, 4, 2);
  // Tiny status light on chest
  ctx.fillStyle = Math.sin(time * 4) > 0 ? pal.robotEye : pal.robotAntenna;
  px(ctx, 0, -6 + bob, 1, 1);

  // Little arms (waving!)
  ctx.fillStyle = pal.robotShade;
  const waveY = happy ? -10 : Math.sin(time * 3.5) > 0.3 ? -8 : -6;
  px(ctx, -6, -6 + bob, 1, 3);
  px(ctx, 5, waveY + bob, 2, 2);

  // Cute big rounded head
  ctx.fillStyle = pal.catOutline;
  px(ctx, -5, -14 + bob, 10, 6);
  px(ctx, -4, -15 + bob, 8, 1);
  ctx.fillStyle = pal.robotBody;
  px(ctx, -4, -14 + bob, 8, 5);
  ctx.fillStyle = pal.robotShade;
  px(ctx, -4, -10 + bob, 8, 1);

  // Visor screen
  ctx.fillStyle = pal.robotVisor;
  px(ctx, -3, -13 + bob, 7, 3);

  // Glowing cyan pixel eyes (^ ^ when happy/booped!)
  ctx.fillStyle = pal.robotEye;
  const blinking = time % 4.1 > 3.92;
  if (happy) {
    px(ctx, -2, -12 + bob, 1, 1);
    px(ctx, -1, -13 + bob, 1, 1);
    px(ctx, 0, -12 + bob, 1, 1);
    px(ctx, 1, -12 + bob, 1, 1);
    px(ctx, 2, -13 + bob, 1, 1);
    px(ctx, 3, -12 + bob, 1, 1);
  } else if (blinking) {
    px(ctx, -2, -12 + bob, 2, 1);
    px(ctx, 2, -12 + bob, 2, 1);
  } else {
    px(ctx, -2, -13 + bob, 1, 2);
    px(ctx, 2, -13 + bob, 1, 2);
  }

  // Antenna with pulsing tip
  ctx.fillStyle = pal.catOutline;
  px(ctx, 0, -18 + bob, 1, 3);
  ctx.fillStyle = Math.sin(time * 5) > 0 || happy ? pal.robotAntenna : pal.sunLow;
  px(ctx, 0, -19 + bob, 1, 1);

  ctx.restore();
}

function drawBall(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  cx: number,
  cy: number,
  angle: number,
  groundY: number
) {
  const bx = Math.round(cx);
  const by = Math.round(cy);

  if (groundY - by < 16) {
    ctx.fillStyle = pal.grassBase;
    px(ctx, bx - 2, Math.round(groundY), 5, 1);
  }

  const mask = [
    '  #####  ',
    ' #LLLLL# ',
    '#LLMMMDD#',
    '#LMMMMDD#',
    '#MMMMDDD#',
    '#MMMDDDD#',
    '#MMDDDDD#',
    ' #DDDDD# ',
    '  #####  ',
  ];

  for (let r = 0; r < mask.length; r++) {
    for (let c = 0; c < mask[r].length; c++) {
      const ch = mask[r][c];
      if (ch === ' ') continue;
      if (ch === '#') ctx.fillStyle = pal.ballOutline;
      else if (ch === 'L') ctx.fillStyle = pal.ballLight;
      else if (ch === 'M') ctx.fillStyle = pal.ballMid;
      else ctx.fillStyle = pal.ballDark;
      px(ctx, bx - 4 + c, by - 4 + r, 1, 1);
    }
  }

  // Rotating seam dots for real no-slip rolling
  ctx.fillStyle = pal.ballSeam;
  px(ctx, bx + Math.round(Math.cos(angle) * 2.1), by + Math.round(Math.sin(angle) * 2.1), 1, 1);
  px(
    ctx,
    bx + Math.round(Math.cos(angle + Math.PI) * 1.8),
    by + Math.round(Math.sin(angle + Math.PI) * 1.8),
    1,
    1
  );

  ctx.fillStyle = '#FCD9B6';
  px(ctx, bx - 2, by - 2, 1, 1);
}

function drawCat(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  cx: number,
  groundY: number,
  facing: 1 | -1,
  stride: number,
  tailWave: number,
  blinking: boolean,
  pushing: boolean,
  hopY: number
) {
  ctx.save();
  ctx.translate(Math.round(cx), Math.round(groundY - hopY));
  ctx.scale(facing, 1);

  if (hopY < 10) {
    ctx.fillStyle = pal.grassBase;
    px(ctx, -6, Math.round(hopY), 11, 1);
  }

  const bob = Math.abs(Math.sin(stride)) > 0.65 ? -1 : 0;
  const frontReach = pushing ? 1 : 0;
  const legStepA = Math.round(Math.sin(stride) * 1.4);
  const legStepB = Math.round(Math.sin(stride + Math.PI) * 1.4);

  // Curled swishing tail
  const tailSway = Math.round(Math.sin(tailWave) * 1.3);
  const tailPixels: [number, number][] = [
    [-7, -7 + bob],
    [-8, -8 + bob],
    [-9, -9 + bob],
    [-10, -11 + bob + (tailSway > 0 ? -1 : 0)],
    [-10, -12 + bob + tailSway],
    [-9, -13 + bob + tailSway],
  ];
  ctx.fillStyle = pal.catOutline;
  for (const [tx, ty] of tailPixels) {
    px(ctx, tx, ty, 2, 2);
  }
  ctx.fillStyle = pal.catPatch;
  for (const [tx, ty] of tailPixels.slice(0, 5)) {
    px(ctx, tx, ty, 1, 1);
  }

  // Back leg
  ctx.fillStyle = pal.catOutline;
  px(ctx, -6 + legStepB, -3, 3, 3);
  ctx.fillStyle = pal.catShade;
  px(ctx, -5 + legStepB, -3, 1, 2);

  // Far front leg
  ctx.fillStyle = pal.catOutline;
  px(ctx, 2 + frontReach + Math.max(0, legStepA), -6 + bob, 4, 2);
  ctx.fillStyle = pal.catFur;
  px(ctx, 2 + frontReach + Math.max(0, legStepA), -5 + bob, 3, 1);

  // Body
  ctx.fillStyle = pal.catOutline;
  px(ctx, -7, -9 + bob, 11, 6);
  px(ctx, -6, -10 + bob, 9, 1);
  px(ctx, -6, -3 + bob, 9, 1);
  ctx.fillStyle = pal.catFur;
  px(ctx, -6, -8 + bob, 9, 5);
  px(ctx, -5, -9 + bob, 7, 1);
  ctx.fillStyle = pal.catPatch;
  px(ctx, -6, -9 + bob, 4, 3);
  px(ctx, -5, -6 + bob, 2, 1);

  // Near legs
  ctx.fillStyle = pal.catOutline;
  px(ctx, -5 + legStepA, -3, 3, 3);
  ctx.fillStyle = pal.catFur;
  px(ctx, -4 + legStepA, -3, 1, 2);
  ctx.fillStyle = pal.catOutline;
  px(
    ctx,
    2 + frontReach + Math.min(1, legStepB),
    pushing ? -5 + bob : -3,
    pushing ? 5 : 3,
    pushing ? 2 : 3
  );
  ctx.fillStyle = pal.catFur;
  px(
    ctx,
    2 + frontReach + Math.min(1, legStepB),
    pushing ? -4 + bob : -3,
    pushing ? 4 : 1,
    pushing ? 1 : 2
  );

  // Head
  const hx = pushing ? 0 : -1;
  const hy = -15 + bob;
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
  px(ctx, hx, hy, 8, 8);
  ctx.fillStyle = pal.catFur;
  px(ctx, hx, hy + 1, 8, 6);
  px(ctx, hx + 1, hy, 6, 7);
  ctx.fillStyle = pal.catPatch;
  px(ctx, hx, hy + 1, 3, 2);
  px(ctx, hx + 6, hy + 1, 2, 2);
  px(ctx, hx + 1, hy, 2, 1);

  ctx.fillStyle = pal.catOutline;
  if (blinking) {
    px(ctx, hx + 2, hy + 4, 2, 1);
    px(ctx, hx + 6, hy + 4, 1, 1);
  } else {
    px(ctx, hx + 2, hy + 3, 1, 2);
    px(ctx, hx + 6, hy + 3, 1, 2);
  }

  ctx.fillStyle = pal.catEar;
  px(ctx, hx + 4, hy + 5, 1, 1);

  ctx.restore();
}

function drawBurst(ctx: CanvasRenderingContext2D, pal: Palette, burst: BurstEffect) {
  const progress = burst.life / burst.maxLife;
  const by = burst.y - progress * 8;
  ctx.globalAlpha = Math.max(0, 1 - progress);
  if (burst.kind === 'heart') {
    ctx.fillStyle = pal.heart;
    px(ctx, burst.x - 2, by - 1, 2, 2);
    px(ctx, burst.x + 1, by - 1, 2, 2);
    px(ctx, burst.x - 1, by, 3, 2);
    px(ctx, burst.x, by + 2, 1, 1);
  } else {
    ctx.fillStyle = pal.sparkle;
    px(ctx, burst.x, by - 2, 1, 5);
    px(ctx, burst.x - 2, by, 5, 1);
  }
  ctx.globalAlpha = 1;
}

interface SpeakerAnchor {
  x: number;
  y: number;
}

interface ActiveBubble {
  id: number;
  speaker: SpeakerId;
  text: string;
}

interface HeroArtworkProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSecretSkyTrigger?: () => void;
}

export function HeroArtwork({ soundEnabled, onToggleSound, onSecretSkyTrigger }: HeroArtworkProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);
  const activeSpeakerRef = useRef<SpeakerId | null>(null);
  const lineIndexRef = useRef<Partial<Record<SpeakerId, number>>>({});
  const bubbleTimerRef = useRef<number | null>(null);
  const lastInteractionRef = useRef<number>(0);
  const skyClicksRef = useRef<{ count: number; lastAt: number }>({ count: 0, lastAt: 0 });

  const [reducedMotion, setReducedMotion] = useState(false);
  const [bubble, setBubble] = useState<ActiveBubble | null>(null);
  const [skyPhase] = useState<SkyPhase>(() => getLocalSkyPhase());
  const [weather, setWeather] = useState<WeatherMode>(() => {
    if (typeof window === 'undefined') return 'clear';
    const saved = localStorage.getItem('tufa-weather') as WeatherMode | null;
    return saved && WEATHER_ORDER.includes(saved) ? saved : 'clear';
  });
  const weatherRef = useRef<WeatherMode>(weather);
  const skyPhaseRef = useRef<SkyPhase>(skyPhase);
  const soundRef = useRef<boolean>(soundEnabled);

  useEffect(() => {
    weatherRef.current = weather;
    localStorage.setItem('tufa-weather', weather);
  }, [weather]);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  const interactRef = useRef<{
    ballVy: number;
    ballOffset: number;
    catHop: number;
    robotHop: number;
    robotHappyTimer: number;
    tuxHop: number;
    tuxWaveTimer: number;
    foxHop: number;
    bunnyHop: number;
    birdScare: number;
    bursts: BurstEffect[];
    catPos: number;
    robotPos: number;
    tuxPos: number;
    foxPos: number;
    bunnyPos: number;
    shoreX: number;
    shoreY: number;
    shoreVisible: boolean;
    gridW: number;
    speakers: Record<SpeakerId, SpeakerAnchor>;
  }>({
    ballVy: 0,
    ballOffset: 0,
    catHop: 0,
    robotHop: 0,
    robotHappyTimer: 0,
    tuxHop: 0,
    tuxWaveTimer: 0,
    foxHop: 0,
    bunnyHop: 0,
    birdScare: 0,
    bursts: [],
    catPos: 150,
    robotPos: 200,
    tuxPos: 240,
    foxPos: 70,
    bunnyPos: 270,
    shoreX: 100,
    shoreY: 50,
    shoreVisible: false,
    gridW: 320,
    speakers: {
      cat: { x: 150, y: 58 },
      robot: { x: 200, y: 56 },
      tux: { x: 240, y: 62 },
      napcat: { x: 100, y: 72 },
      sheep: { x: 112, y: 70 },
      fox: { x: 70, y: 66 },
      bunny: { x: 270, y: 64 },
      duck: { x: 230, y: 74 },
      farm: { x: 116, y: 48 },
      bird: { x: 180, y: 20 },
    },
  });

  const say = (speaker: SpeakerId, anchorOverride?: SpeakerAnchor) => {
    const lines = DIALOGUE_TABLE[speaker];
    if (!lines || lines.length === 0) return;
    const prevIdx = lineIndexRef.current[speaker] ?? -1;
    const nextIdx = (prevIdx + 1) % lines.length;
    lineIndexRef.current[speaker] = nextIdx;

    if (anchorOverride) {
      interactRef.current.speakers[speaker] = anchorOverride;
    }

    activeSpeakerRef.current = speaker;
    lastInteractionRef.current = performance.now();
    setBubble({
      id: Date.now() + nextIdx,
      speaker,
      text: lines[nextIdx],
    });

    if (bubbleTimerRef.current !== null) {
      window.clearTimeout(bubbleTimerRef.current);
    }
    bubbleTimerRef.current = window.setTimeout(() => {
      activeSpeakerRef.current = null;
      setBubble(null);
    }, 3800);
  };

  useEffect(() => {
    return () => {
      if (bubbleTimerRef.current !== null) {
        window.clearTimeout(bubbleTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let gridW = 320;
    const resize = () => {
      const rect = container.getBoundingClientRect();
      const aspect = Math.max(1.4, rect.width / Math.max(1, rect.height));
      // Square pixels at every width: the bitmap must track the CSS box's aspect
      // ratio, otherwise wide desktops stretch the mosaic horizontally.
      gridW = Math.min(1600, Math.max(160, Math.round(GRID_H * aspect)));
      canvas.width = gridW;
      canvas.height = GRID_H;
      interactRef.current.gridW = gridW;
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;
    let lastTs = performance.now();
    let elapsed = 0;

    // Scene actor state (offsets relative to center `cx`)
    let catPhase: CatPhase = 'push';
    let phaseTime = 0;
    let ballOff = -10;
    let catOff = -21;
    let ballAngle = 0;
    let stride = 0;
    let tailWave = 0;
    let dustTimer = 0;
    let dust: DustPuff[] = [];

    let robotOff = 36;
    let robotDir: 1 | -1 = 1;

    let tuxOff = 60;
    let tuxDir: 1 | -1 = -1;
    let tuxWaddle = 0;

    let bunnyOff = 98;
    let bunnyDir: 1 | -1 = -1;
    let bunnyCycle = 0;

    const clouds: Cloud[] = [
      { x: 18, y: 12, w: 22, speed: 2.8, variant: 0 },
      { x: 78, y: 20, w: 18, speed: 2.1, variant: 1 },
      { x: 145, y: 9, w: 28, speed: 3.3, variant: 0 },
      { x: 220, y: 22, w: 16, speed: 1.9, variant: 1 },
      { x: 285, y: 13, w: 24, speed: 2.6, variant: 0 },
      { x: 350, y: 24, w: 20, speed: 2.2, variant: 1 },
      { x: 405, y: 10, w: 22, speed: 3.0, variant: 0 },
    ];

    const birds: Bird[] = [
      { x: 40, y: 26, speed: 11, phase: 0.2, boostY: 0 },
      { x: 48, y: 23, speed: 11.4, phase: 1.5, boostY: 0 },
      { x: 195, y: 19, speed: 9.2, phase: 2.8, boostY: 0 },
      { x: 285, y: 29, speed: 12.6, phase: 0.9, boostY: 0 },
      { x: 360, y: 17, speed: 10.1, phase: 2.1, boostY: 0 },
    ];

    const fireflies: Firefly[] = [
      { baseX: -95, baseY: 66, phase: 0.1, speed: 1.2, colorIdx: 0 },
      { baseX: -48, baseY: 68, phase: 1.7, speed: 1.5, colorIdx: 1 },
      { baseX: -6, baseY: 62, phase: 2.9, speed: 1.1, colorIdx: 2 },
      { baseX: 44, baseY: 67, phase: 0.8, speed: 1.4, colorIdx: 0 },
      { baseX: 88, baseY: 69, phase: 2.2, speed: 1.3, colorIdx: 1 },
      { baseX: 128, baseY: 64, phase: 3.6, speed: 1.0, colorIdx: 2 },
    ];

    const isDark = () => document.documentElement.classList.contains('dark');

    const renderFrame = (time: number, dt: number) => {
      const dark = isDark();
      const pal = dark ? DARK_PALETTE : LIGHT_PALETTE;
      const cx = gridW / 2;
      const state = interactRef.current;

      // Update interactive bounce & happy timers
      if (state.ballOffset > 0 || state.ballVy !== 0) {
        state.ballOffset += state.ballVy * dt;
        state.ballVy -= 145 * dt;
        if (state.ballOffset <= 0) {
          state.ballOffset = 0;
          state.ballVy = 0;
        }
      }
      state.catHop = Math.max(0, state.catHop - dt * 20);
      state.robotHop = Math.max(0, state.robotHop - dt * 20);
      state.robotHappyTimer = Math.max(0, state.robotHappyTimer - dt);
      state.tuxHop = Math.max(0, state.tuxHop - dt * 20);
      state.tuxWaveTimer = Math.max(0, state.tuxWaveTimer - dt);
      state.foxHop = Math.max(0, state.foxHop - dt * 20);
      state.bunnyHop = Math.max(0, state.bunnyHop - dt * 20);
      state.birdScare = Math.max(0, state.birdScare - dt * 10);

      if (!reducedMotion) {
        phaseTime += dt;
        tailWave += dt * 4.5;

        // Move clouds & birds seamlessly across the full wide sky
        for (const c of clouds) {
          c.x += c.speed * dt;
          if (c.x > gridW + 20) {
            c.x = -c.w - 14;
          }
        }
        for (const b of birds) {
          b.x += b.speed * dt;
          b.boostY += (state.birdScare - b.boostY) * Math.min(1, dt * 6);
          if (b.x > gridW + 16) {
            b.x = -16;
          }
        }

        // Hero Cat + Orange Ball rolling story
        const prevBallOff = ballOff;
        if (catPhase === 'push') {
          ballOff += 11.5 * dt;
          catOff = ballOff - 11;
          stride += dt * 10.5;
          dustTimer += dt;
          if (dustTimer > 0.28) {
            dustTimer = 0;
            const dx = cx + catOff - 7;
            dust.push({
              x: dx,
              y: fgGroundY(dx, cx) - 1,
              vx: -6 - Math.random() * 4,
              vy: -5 - Math.random() * 3,
              life: 0,
              maxLife: 0.45,
            });
          }
          if (ballOff >= 19) {
            catPhase = 'pause_top';
            phaseTime = 0;
          }
        } else if (catPhase === 'pause_top') {
          if (phaseTime < 0.45) {
            ballOff += (5.5 * (1 - phaseTime / 0.45)) * dt;
          }
          tailWave += dt * 3.5;
          if (phaseTime > 0.9) {
            catPhase = 'roll_down';
            phaseTime = 0;
          }
        } else if (catPhase === 'roll_down') {
          ballOff -= Math.min(38, 22 + phaseTime * 22) * dt;
          if (phaseTime > 0.24) {
            catPhase = 'chase_down';
            phaseTime = 0;
          }
        } else if (catPhase === 'chase_down') {
          ballOff -= Math.min(36, 18 + phaseTime * 14) * dt;
          const targetCat = Math.max(-22, ballOff + 12);
          catOff += (targetCat - catOff) * Math.min(1, dt * 8);
          stride += dt * 15;
          if (ballOff <= -14) {
            ballOff = -14;
            catPhase = 'catch_bottom';
            phaseTime = 0;
          }
        } else if (catPhase === 'catch_bottom') {
          catOff += (-25 - catOff) * Math.min(1, dt * 9);
          tailWave += dt * 4.5;
          if (phaseTime > 0.45) {
            catPhase = 'push';
            phaseTime = 0;
          }
        }

        ballAngle += (ballOff - prevBallOff) / 3.8 + (state.ballOffset > 0 ? dt * 9 : 0);

        // Friendly Robot strolling near the center-right meadow
        robotOff += robotDir * 4.2 * dt;
        if (robotOff > 47) robotDir = -1;
        if (robotOff < 29) robotDir = 1;

        // Tux waddling calmly beside the shimmering pond
        tuxOff += tuxDir * 3.4 * dt;
        tuxWaddle += dt * 6;
        if (tuxOff > 74) tuxDir = -1;
        if (tuxOff < 54) tuxDir = 1;

        // Cute bunny periodic meadow hops
        bunnyCycle = (bunnyCycle + dt * 1.1) % 3.4;
        if (bunnyCycle < 0.7) {
          bunnyOff += bunnyDir * 9 * dt;
          if (bunnyOff > 122) bunnyDir = -1;
          if (bunnyOff < 92) bunnyDir = 1;
        }

        // Dust & bursts
        dust = dust
          .map((d) => ({ ...d, x: d.x + d.vx * dt, y: d.y + d.vy * dt, life: d.life + dt }))
          .filter((d) => d.life < d.maxLife);

        state.bursts = state.bursts
          .map((b) => ({ ...b, life: b.life + dt }))
          .filter((b) => b.life < b.maxLife);
      } else {
        ballOff = 4;
        catOff = -7;
        ballAngle = 0.6;
      }

      // Store screen positions for click hit-testing & speech bubble tracking
      state.catPos = cx + catOff;
      state.robotPos = cx + robotOff;
      state.tuxPos = cx + tuxOff;
      state.foxPos = cx - 94;
      state.bunnyPos = cx + bunnyOff;

      const farmAnchorX = cx - 44;
      const shorePose = getBarnShorePose(farmAnchorX, cx, reducedMotion ? 0 : time, reducedMotion);
      state.shoreX = shorePose.x;
      state.shoreY = shorePose.y;
      state.shoreVisible = shorePose.visible;
      const pondAnchorX = cx + 68;
      state.speakers.cat = { x: state.catPos, y: fgGroundY(state.catPos, cx) - 18 };
      state.speakers.robot = { x: state.robotPos, y: fgGroundY(state.robotPos, cx) - 21 };
      state.speakers.tux = { x: state.tuxPos, y: fgGroundY(state.tuxPos, cx) - 14 };
      state.speakers.napcat = { x: farmAnchorX - 14, y: fgGroundY(farmAnchorX - 18, cx) - 9 };
      state.speakers.sheep = { x: farmAnchorX + 2, y: fgGroundY(farmAnchorX + 2, cx) - 9 };
      state.speakers.fox = { x: state.foxPos, y: fgGroundY(state.foxPos, cx) - 13 };
      state.speakers.bunny = { x: state.bunnyPos, y: fgGroundY(state.bunnyPos, cx) - 12 };
      state.speakers.duck = { x: pondAnchorX + 4, y: fgGroundY(pondAnchorX, cx) };
      state.speakers.farm = { x: farmAnchorX, y: midHillY(farmAnchorX, cx) - 19 };
      if (activeSpeakerRef.current !== 'bird') {
        const leadBird = birds.find((b) => b.x > 16 && b.x < gridW - 16) ?? birds[0];
        state.speakers.bird = { x: Math.max(20, Math.min(gridW - 20, leadBird.x)), y: leadBird.y - 4 };
      }

      // Smoothly reposition active speech bubble directly via DOM ref (zero per-frame React re-renders)
      if (bubbleRef.current && activeSpeakerRef.current) {
        const anchor = state.speakers[activeSpeakerRef.current];
        const xPct = Math.max(0, Math.min(100, (anchor.x / gridW) * 100));
        const yPct = Math.max(12, Math.min(84, (anchor.y / GRID_H) * 100));
        bubbleRef.current.style.left = `clamp(96px, ${xPct.toFixed(2)}%, calc(100% - 96px))`;
        bubbleRef.current.style.top = `${yPct.toFixed(2)}%`;
      }

      // Start drawing frame
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, gridW, GRID_H);

      const currentSky = skyPhaseRef.current;
      const showStars = dark || currentSky === 'night' || currentSky === 'dusk';

      if (showStars) {
        drawStars(ctx, pal, gridW, reducedMotion ? 0 : time);
      }

      if (currentSky === 'night') {
        drawMoon(ctx, pal, cx);
      } else {
        // Subtle sunset/sun dome centered behind the hills (higher in midday, lower at dusk/dawn)
        const domeOffset = currentSky === 'day' ? -3 : currentSky === 'dusk' ? 4 : 0;
        ctx.save();
        ctx.translate(0, domeOffset);
        drawSunset(ctx, pal, cx, reducedMotion ? 0 : time);
        ctx.restore();
      }

      // Optional weather: occasional shooting meteors across upper sky
      if (!reducedMotion && weatherRef.current === 'meteors') {
        const meteorCycle = time % 5.5;
        if (meteorCycle < 0.85) {
          const t = meteorCycle / 0.85;
          const mx = cx - 90 + t * 210;
          const my = 6 + t * 28;
          ctx.fillStyle = pal.sunCore;
          px(ctx, mx, my, 2, 1);
          ctx.globalAlpha = 0.7;
          px(ctx, mx - 3, my - 1, 3, 1);
          ctx.globalAlpha = 0.35;
          px(ctx, mx - 6, my - 2, 3, 1);
          ctx.globalAlpha = 1;
        }
      }

      // Moving clouds across the whole sky
      for (const c of clouds) {
        if (c.x + c.w >= 0 && c.x <= gridW) {
          drawCloud(ctx, pal, c);
        }
      }

      // Flying pixel birds
      for (const b of birds) {
        if (b.x >= -6 && b.x <= gridW + 6) {
          drawBird(ctx, pal, b, reducedMotion ? 0 : time);
        }
      }

      // Far rolling hill ridge
      ctx.fillStyle = pal.hillFar;
      for (let x = 0; x < gridW; x++) {
        const y = Math.round(farHillY(x, cx));
        px(ctx, x, y, 1, GRID_H - y);
      }

      // Background village cottages along the distant hills
      const cottages: { off: number; w: number; h: number; roof: string; wall: string; seed: number }[] = [
        { off: -158, w: 12, h: 8, roof: pal.roofSage, wall: pal.houseWallA, seed: 0.4 },
        { off: -116, w: 15, h: 9, roof: pal.roofRed, wall: pal.houseWallA, seed: 1.1 },
        { off: -76, w: 12, h: 7, roof: pal.roofSlate, wall: pal.houseWallB, seed: 2.3 },
        { off: 38, w: 13, h: 8, roof: pal.roofSlate, wall: pal.houseWallA, seed: 0.8 },
        { off: 78, w: 16, h: 10, roof: pal.roofSage, wall: pal.houseWallB, seed: 1.9 },
        { off: 124, w: 14, h: 8, roof: pal.roofRed, wall: pal.houseWallA, seed: 3.1 },
        { off: 164, w: 12, h: 7, roof: pal.roofSlate, wall: pal.houseWallB, seed: 2.7 },
      ];
      for (const h of cottages) {
        const hx = cx + h.off;
        if (hx > -20 && hx < gridW + 20) {
          drawHouse(ctx, pal, hx, farHillY(hx, cx) + 2, h.w, h.h, h.roof, h.wall, reducedMotion ? 0 : time, h.seed);
        }
      }

      // Distant trees framing the village
      const farTrees = [-142, -132, -96, -24, -14, 24, 58, 98, 108, 146, 178];
      for (let i = 0; i < farTrees.length; i++) {
        const tx = cx + farTrees[i];
        if (tx > -10 && tx < gridW + 10) {
          const ty = farHillY(tx, cx) + 2;
          if (i % 2 === 0) drawPineTree(ctx, pal, tx, ty, i % 3 === 0);
          else drawRoundTree(ctx, pal, tx, ty);
        }
      }

      // Mid rolling hill layer
      ctx.fillStyle = pal.hillMid;
      for (let x = 0; x < gridW; x++) {
        const y = Math.round(midHillY(x, cx));
        px(ctx, x, y, 1, GRID_H - y);
      }

      // Prominent Cozy Farm (barn + silo + windmill + crops + fence + hay bale cat + hidden barn cameo)
      const farmX = cx - 44;
      drawFarm(ctx, pal, farmX, cx, reducedMotion ? 0 : time, reducedMotion);

      // Foreground lush wide grass meadow stretching edge to edge
      for (let x = 0; x < gridW; x++) {
        const gy = Math.round(fgGroundY(x, cx));
        ctx.fillStyle = pal.grassTop;
        px(ctx, x, gy, 1, 2);
        ctx.fillStyle = pal.grassMid;
        px(ctx, x, gy + 2, 1, 4);
        ctx.fillStyle = pal.grassLow;
        px(ctx, x, gy + 6, 1, 6);
        ctx.fillStyle = pal.grassBase;
        px(ctx, x, gy + 12, 1, 6);
        ctx.fillStyle = pal.soil;
        px(ctx, x, gy + 18, 1, GRID_H - (gy + 18));
      }

      // Soft Mistral-style stepped pixel fade into page background along bottom edge
      ctx.fillStyle = pal.bg;
      for (let x = 0; x < gridW; x++) {
        if ((x * 3) % 5 === 0) px(ctx, x, GRID_H - 4, 1, 1);
        if (x % 2 === 0 || (x * 7) % 3 === 0) px(ctx, x, GRID_H - 3, 1, 1);
        if (x % 3 !== 0) px(ctx, x, GRID_H - 2, 1, 1);
        px(ctx, x, GRID_H - 1, 1, 1);
      }

      // Swaying grass tufts & tiny wildflowers across the whole foreground
      for (let x = 4; x < gridW - 4; x += 6) {
        const gy = Math.round(fgGroundY(x, cx));
        const sway = reducedMotion ? 0 : Math.round(Math.sin(time * 2.0 + x * 0.25) * 0.6);
        ctx.fillStyle = pal.grassTop;
        const h = (x * 7) % 3 === 0 ? 3 : 2;
        px(ctx, x, gy - 1, 1, 1);
        px(ctx, x + sway, gy - h, 1, h);

        if ((x * 13) % 19 === 0) {
          ctx.fillStyle = pal.flowers[(x * 5) % pal.flowers.length];
          px(ctx, x + 2, gy + 2 + (x % 4), 1, 1);
        }
      }

      // Shimmering pond + duckling near Tux
      drawPond(ctx, pal, cx + 68, cx, reducedMotion ? 0 : time);

      // Farm sheep grazing inside paddock
      drawSheep(ctx, pal, farmX - 6, fgGroundY(farmX - 6, cx) + 1, 1, true, reducedMotion ? 0 : time, 0.4);
      drawSheep(ctx, pal, farmX + 10, fgGroundY(farmX + 10, cx) + 2, -1, false, reducedMotion ? 0 : time, 2.2);

      // Cute fox on the left meadow
      if (state.foxPos > -12 && state.foxPos < gridW + 12) {
        drawFox(ctx, pal, state.foxPos, fgGroundY(state.foxPos, cx) + 1, reducedMotion ? 0 : time, state.foxHop);
      }

      // Dust puffs behind hero cat paws
      for (const d of dust) {
        const alpha = 1 - d.life / d.maxLife;
        ctx.globalAlpha = Math.max(0.15, alpha * 0.85);
        ctx.fillStyle = pal.dust;
        px(ctx, d.x, d.y, alpha > 0.5 ? 2 : 1, 1);
      }
      ctx.globalAlpha = 1;

      // Hero Cat & Orange Terracotta Ball
      const ballX = cx + ballOff;
      const catX = cx + catOff;
      const facing: 1 | -1 = catPhase === 'chase_down' ? -1 : 1;
      const pushing = catPhase === 'push' || reducedMotion;
      const blinkCycle = time % 3.6;
      const catBlinking = !reducedMotion && blinkCycle > 3.44;
      const surprisedHop = catPhase === 'roll_down' ? Math.sin((phaseTime / 0.24) * Math.PI) * 3 : 0;

      drawCat(
        ctx,
        pal,
        catX,
        fgGroundY(catX, cx) + 1,
        facing,
        stride,
        tailWave,
        catBlinking,
        pushing,
        Math.max(surprisedHop, state.catHop)
      );

      const ballGroundY = fgGroundY(ballX, cx) + 1;
      drawBall(ctx, pal, ballX, ballGroundY - 4 - state.ballOffset, ballAngle, ballGroundY);

      // Cute friendly Helper Robot
      drawRobot(
        ctx,
        pal,
        state.robotPos,
        fgGroundY(state.robotPos, cx) + 1,
        robotDir,
        reducedMotion ? 0 : time,
        state.robotHappyTimer > 0,
        state.robotHop
      );

      // Tux the Penguin waddling beside the pond
      const tuxBlinking = !reducedMotion && time % 4.3 > 4.14;
      drawTux(
        ctx,
        pal,
        state.tuxPos,
        fgGroundY(state.tuxPos, cx) + 1,
        tuxDir,
        tuxWaddle,
        state.tuxWaveTimer > 0,
        state.tuxHop,
        tuxBlinking
      );

      // Cute hopping bunny on the right meadow
      const naturalBunnyHop =
        !reducedMotion && bunnyCycle < 0.7 ? Math.sin((bunnyCycle / 0.7) * Math.PI) * 3.5 : 0;
      if (state.bunnyPos > -10 && state.bunnyPos < gridW + 10) {
        drawBunny(
          ctx,
          pal,
          state.bunnyPos,
          fgGroundY(state.bunnyPos, cx) + 1,
          Math.max(naturalBunnyHop, state.bunnyHop),
          bunnyDir
        );
      }

      // Butterflies (light mode) / warm glowing fireflies (dark mode)
      for (const f of fireflies) {
        const fx = cx + f.baseX + Math.sin(time * f.speed + f.phase) * 9;
        const fy = f.baseY + Math.cos(time * f.speed * 1.4 + f.phase) * 3.5;
        if (fx > 2 && fx < gridW - 2) {
          ctx.fillStyle = pal.butterflies[f.colorIdx];
          if (dark) {
            ctx.globalAlpha = 0.45 + 0.55 * Math.abs(Math.sin(time * 2.8 + f.phase));
            px(ctx, fx, fy, 1, 1);
            ctx.globalAlpha = 1;
          } else {
            const wing = Math.sin(time * 9 + f.phase) > 0 ? 1 : 0;
            px(ctx, fx - 1, fy - wing, 1, 1);
            px(ctx, fx + 1, fy - wing, 1, 1);
            ctx.fillStyle = pal.catOutline;
            px(ctx, fx, fy, 1, 1);
          }
        }
      }

      // Gentle weather overlay (snowflakes or pixel drizzle rain)
      if (!reducedMotion && weatherRef.current === 'snow') {
        ctx.fillStyle = dark ? '#EAE6DF' : '#CFCAC0';
        const flakes = Math.max(22, Math.floor(gridW / 10));
        for (let i = 0; i < flakes; i++) {
          const sx = ((i * 37 + Math.sin(time * 0.9 + i) * 6 + time * 4) % gridW + gridW) % gridW;
          const sy = ((i * 23 + time * (9 + (i % 5))) % (GRID_H - 6));
          ctx.globalAlpha = i % 3 === 0 ? 0.9 : 0.6;
          px(ctx, sx, sy, 1, 1);
        }
        ctx.globalAlpha = 1;
      } else if (!reducedMotion && weatherRef.current === 'rain') {
        ctx.fillStyle = dark ? '#7FA2B3' : '#7C98A6';
        const drops = Math.max(26, Math.floor(gridW / 9));
        for (let i = 0; i < drops; i++) {
          const rx = ((i * 41 - time * 18) % gridW + gridW) % gridW;
          const ry = ((i * 19 + time * (52 + (i % 12))) % (GRID_H - 8));
          ctx.globalAlpha = 0.55;
          px(ctx, rx, ry, 1, 2);
        }
        ctx.globalAlpha = 1;
      }

      // Interactive pixel sparkles & hearts
      for (const b of state.bursts) {
        drawBurst(ctx, pal, b);
      }
    };

    const tick = (ts: number) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      elapsed += dt;
      renderFrame(elapsed, dt);
      rafId = requestAnimationFrame(tick);
    };

    renderFrame(0, 0);
    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    const themeObserver = new MutationObserver(() => {
      if (reducedMotion) renderFrame(elapsed, 0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      themeObserver.disconnect();
    };
  }, [reducedMotion]);

  // Subtle ambient chatter when idle so characters occasionally say a line on their own
  useEffect(() => {
    if (reducedMotion) return;
    const ambientPool: SpeakerId[] = ['cat', 'robot', 'tux', 'napcat', 'sheep', 'fox', 'bunny', 'duck'];
    const interval = window.setInterval(() => {
      const idleMs = performance.now() - lastInteractionRef.current;
      if (activeSpeakerRef.current || idleMs < 6500) return;
      const state = interactRef.current;
      const visible = ambientPool.filter((id) => {
        const anchor = state.speakers[id];
        return anchor && anchor.x > 18 && anchor.x < state.gridW - 18;
      });
      if (visible.length === 0) return;
      const pick = visible[Math.floor(Math.random() * visible.length)];
      say(pick);
    }, 8500);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const state = interactRef.current;
    const gx = ((e.clientX - rect.left) / rect.width) * state.gridW;
    const gy = ((e.clientY - rect.top) / rect.height) * GRID_H;

    const sp = state.speakers;
    const hit = (s: SpeakerId, rx: number, ry: number) =>
      Math.abs(gx - sp[s].x) <= rx && Math.abs(gy - (sp[s].y + 8)) <= ry;

    if (hit('robot', 14, 14)) {
      state.robotHop = 5;
      state.robotHappyTimer = 1.6;
      state.bursts.push({ x: state.robotPos, y: sp.robot.y + 2, life: 0, maxLife: 0.9, kind: 'heart' });
      playSfx('boop', soundRef.current);
      say('robot');
    } else if (hit('tux', 13, 14)) {
      state.tuxHop = 5;
      state.tuxWaveTimer = 1.5;
      state.bursts.push({ x: state.tuxPos, y: sp.tux.y + 2, life: 0, maxLife: 0.9, kind: 'heart' });
      playSfx('hop', soundRef.current);
      say('tux');
    } else if (hit('napcat', 12, 10)) {
      state.bursts.push({ x: sp.napcat.x, y: sp.napcat.y, life: 0, maxLife: 0.85, kind: 'sparkle' });
      playSfx('blip', soundRef.current);
      say('napcat');
    } else if (hit('sheep', 16, 12)) {
      state.bursts.push({ x: sp.sheep.x, y: sp.sheep.y, life: 0, maxLife: 0.8, kind: 'sparkle' });
      playSfx('blip', soundRef.current);
      say('sheep');
    } else if (hit('fox', 14, 13)) {
      state.foxHop = 5;
      state.bursts.push({ x: state.foxPos, y: sp.fox.y + 2, life: 0, maxLife: 0.85, kind: 'heart' });
      playSfx('hop', soundRef.current);
      say('fox');
    } else if (hit('bunny', 13, 13)) {
      state.bunnyHop = 6;
      state.bursts.push({ x: state.bunnyPos, y: sp.bunny.y + 2, life: 0, maxLife: 0.85, kind: 'sparkle' });
      playSfx('hop', soundRef.current);
      say('bunny');
    } else if (hit('duck', 14, 10)) {
      state.bursts.push({ x: sp.duck.x, y: sp.duck.y - 2, life: 0, maxLife: 0.8, kind: 'sparkle' });
      playSfx('chirp', soundRef.current);
      say('duck');
    } else if (
      state.shoreVisible &&
      Math.abs(gx - state.shoreX) <= 7 &&
      Math.abs(gy - (state.shoreY - 5)) <= 10
    ) {
      state.bursts.push({ x: state.shoreX, y: state.shoreY - 6, life: 0, maxLife: 0.9, kind: 'sparkle' });
      playSfx('chirp', soundRef.current);
      onSecretSkyTrigger?.();
    } else if (hit('farm', 22, 16)) {
      state.bursts.push({ x: sp.farm.x, y: sp.farm.y, life: 0, maxLife: 0.8, kind: 'sparkle' });
      playSfx('blip', soundRef.current);
      say('farm');
    } else if (gy < 42) {
      const now = performance.now();
      const sky = skyClicksRef.current;
      sky.count = now - sky.lastAt < 2800 ? sky.count + 1 : 1;
      sky.lastAt = now;
      if (sky.count >= 3) {
        sky.count = 0;
        onSecretSkyTrigger?.();
      }
      state.birdScare = 7;
      state.bursts.push({ x: gx, y: gy, life: 0, maxLife: 0.75, kind: 'sparkle' });
      playSfx('chirp', soundRef.current);
      say('bird', { x: gx, y: Math.max(12, gy) });
    } else {
      state.ballVy = 48;
      state.catHop = 4.5;
      state.bursts.push({ x: state.catPos + 8, y: sp.cat.y + 4, life: 0, maxLife: 0.75, kind: 'sparkle' });
      playSfx('boop', soundRef.current);
      say('cat');
    }
  };

  const cycleWeather = () => {
    const idx = WEATHER_ORDER.indexOf(weather);
    const next = WEATHER_ORDER[(idx + 1) % WEATHER_ORDER.length];
    setWeather(next);
    playSfx('blip', soundEnabled);
  };

  const initialAnchor = bubble ? interactRef.current.speakers[bubble.speaker] : null;
  const initialXPct =
    initialAnchor && interactRef.current.gridW
      ? Math.max(0, Math.min(100, (initialAnchor.x / interactRef.current.gridW) * 100))
      : 50;
  const initialYPct = initialAnchor
    ? Math.max(12, Math.min(84, (initialAnchor.y / GRID_H) * 100))
    : 50;

  return (
    <figure className="w-full relative">
      <button
        type="button"
        onClick={handleClick}
        aria-label="Wide animated pixel-mosaic landscape with moving clouds, birds, background houses, a cozy farm with windmill, a cat rolling an orange ball, a friendly robot, Tux the penguin, sheep, a fox, and a bunny. Click any character to make them talk."
        className="block w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-on-surface"
      >
        <div
          ref={containerRef}
          className="w-full h-[210px] sm:h-[260px] md:h-[300px] lg:h-[340px] bg-surface relative"
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full block [image-rendering:pixelated]"
          />
        </div>
      </button>

      {bubble && (
        <div
          ref={bubbleRef}
          key={bubble.id}
          role="status"
          aria-live="polite"
          style={{
            left: `clamp(96px, ${initialXPct.toFixed(2)}%, calc(100% - 96px))`,
            top: `${initialYPct.toFixed(2)}%`,
            transform: 'translate(-50%, -100%)',
          }}
          className="pointer-events-none absolute z-10 max-w-[230px] px-2.5 py-1.5 rounded-sm border border-on-surface bg-surface text-on-surface font-label text-[11px] leading-[15px] shadow-sm text-center"
        >
          <span className="text-on-surface-variant font-medium mr-1">
            {SPEAKER_LABELS[bubble.speaker]}:
          </span>
          <span>{bubble.text}</span>
          <span
            aria-hidden="true"
            className="block w-2 h-2 bg-surface border-r border-b border-on-surface rotate-45 absolute left-1/2 -translate-x-1/2 -bottom-[5px]"
          />
        </div>
      )}
      <figcaption className="max-w-5xl xl:max-w-6xl mx-auto px-4 sm:px-8 pt-2 flex flex-wrap items-center justify-end gap-x-3 gap-y-1 font-label text-[11px] text-on-surface-variant opacity-70 hover:opacity-100 transition-opacity duration-150 tabular-nums">
        <span>sky: {skyPhase}</span>
        <span aria-hidden="true">·</span>
        <button
          type="button"
          onClick={cycleWeather}
          className="hover:text-on-surface underline underline-offset-4 decoration-outline-variant hover:decoration-on-surface cursor-pointer transition-colors duration-100"
        >
          weather: {weather}
        </button>
        <span aria-hidden="true">·</span>
        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          className="hover:text-on-surface underline underline-offset-4 decoration-outline-variant hover:decoration-on-surface cursor-pointer transition-colors duration-100"
        >
          sound: {soundEnabled ? 'on' : 'off'}
        </button>
      </figcaption>
    </figure>
  );
}
