import { vantaAudio } from './vanta-audio-engine';

export type StepId = 'power' | 'aero' | 'colours' | 'wheels' | 'interior' | 'finish';

export interface PowerModeSpec {
  num: string;
  name: string;
  sub: string;
  hp: number;
  torque: number;
  zeroToHundred: number;
  topSpeed: number;
  weightDelta: number;
  priceDelta: number;
  rpmFactor: number;
}

export interface AeroPackageSpec {
  num: string;
  name: string;
  sub: string;
  downforce: number;
  dragCd: string;
  balance: string;
  weightDelta: number;
  priceDelta: number;
}

export interface PaintSpec {
  id: string;
  num: string;
  name: string;
  dot: string;
  stage: string;
  leak2: string;
  leak3: string;
  priceDelta: number;
  sideUrl: string;
  topUrl: string;
}

export interface WheelSpec {
  num: string;
  name: string;
  sub: string;
  hub: [number, number];
  weightDelta: number;
  priceDelta: number;
}

export interface MaterialSpec {
  num: string;
  line1: string;
  line2: string;
  full: string;
  weightDelta: number;
  priceDelta: number;
  url: string;
}

export const BASE_PRICE = 189000;

export const POWER_MODES: PowerModeSpec[] = [
  {
    num: '01',
    name: 'Street',
    sub: '5.2L Naturally Aspirated V10',
    hp: 620,
    torque: 580,
    zeroToHundred: 3.1,
    topSpeed: 318,
    weightDelta: 0,
    priceDelta: 0,
    rpmFactor: 1.0,
  },
  {
    num: '02',
    name: 'Track',
    sub: 'Titanium Exhaust & ECU Remap',
    hp: 675,
    torque: 625,
    zeroToHundred: 2.8,
    topSpeed: 330,
    weightDelta: -12,
    priceDelta: 6500,
    rpmFactor: 1.15,
  },
  {
    num: '03',
    name: 'Race',
    sub: 'Carbon Plenum & Dry-Sump Spec',
    hp: 720,
    torque: 660,
    zeroToHundred: 2.5,
    topSpeed: 345,
    weightDelta: -24,
    priceDelta: 14000,
    rpmFactor: 1.3,
  },
];

export const AERO_PACKAGES: AeroPackageSpec[] = [
  {
    num: '01',
    name: 'Active Flow',
    sub: 'Underbody Venturi & Rear Diffuser',
    downforce: 280,
    dragCd: '0.31 Cd',
    balance: '46 / 54%',
    weightDelta: 0,
    priceDelta: 0,
  },
  {
    num: '02',
    name: 'Carbon Splitter',
    sub: 'Forged Carbon Lip & Louvers',
    downforce: 380,
    dragCd: '0.33 Cd',
    balance: '48 / 52%',
    weightDelta: -6,
    priceDelta: 5200,
  },
  {
    num: '03',
    name: 'GT Track Wing',
    sub: 'Swan-Neck Wing & Dive Canards',
    downforce: 510,
    dragCd: '0.36 Cd',
    balance: '49 / 51%',
    weightDelta: -9,
    priceDelta: 11800,
  },
];

export const PAINTS: PaintSpec[] = [
  {
    id: 'crimson',
    num: '01',
    name: 'Crimson',
    dot: '#b3171d',
    stage: '#1a0809',
    leak2: '#c42a2a',
    leak3: '#e8686c',
    priceDelta: 0,
    sideUrl:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062437_2a8444f8-f6f6-4207-8a98-89a8abfe8f20.png',
    topUrl:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062439_5628c6a1-be6d-4042-9ca3-4f1740da7b18.png',
  },
  {
    id: 'ember',
    num: '02',
    name: 'Ember',
    dot: '#5a2a1e',
    stage: '#1c0e08',
    leak2: '#c42a2a',
    leak3: '#d8764c',
    priceDelta: 2400,
    sideUrl:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062536_f2ef62ae-678c-4bbe-8709-72a2b92d65c3.png',
    topUrl:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062540_a7c18593-44fc-4826-bdd9-86bdebb7ad04.png',
  },
  {
    id: 'carbon',
    num: '03',
    name: 'Carbon',
    dot: '#3a3838',
    stage: '#111214',
    leak2: '#c42a2a',
    leak3: '#a89c9c',
    priceDelta: 3200,
    sideUrl:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062537_5960ed82-0103-42e9-b21f-70447b19c036.png',
    topUrl:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062541_875bfe39-024f-403d-82c6-c86fe4100f11.png',
  },
  {
    id: 'bone',
    num: '04',
    name: 'Bone',
    dot: '#b2aba3',
    stage: '#27231f',
    leak2: '#c42a2a',
    leak3: '#e5ddd5',
    priceDelta: 1800,
    sideUrl:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062538_dc38f3f7-adb0-4614-844f-1db89777eb04.png',
    topUrl:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062543_baee512f-6629-4405-a392-60c2748f8b08.png',
  },
];

export const WHEELS: WheelSpec[] = [
  { num: '01', name: 'Aero Spoke', sub: 'Forged Aluminium', hub: [477, 545], weightDelta: 0, priceDelta: 0 },
  { num: '02', name: 'Track Mesh', sub: 'Forged Aluminium', hub: [1343, 535], weightDelta: -8, priceDelta: 4800 },
  { num: '03', name: 'Turbine', sub: 'Forged Aluminium', hub: [2200, 525], weightDelta: -5, priceDelta: 6200 },
];

export const MATERIALS: MaterialSpec[] = [
  {
    num: '01',
    line1: 'Carbon Fibre',
    line2: 'Racing Buckets',
    full: 'Carbon Fibre Racing Buckets',
    weightDelta: -10,
    priceDelta: 0,
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062440_a0501d36-5f4e-4989-a442-0e135e3a190c.png',
  },
  {
    num: '02',
    line1: 'Leather',
    line2: 'Sport Seats',
    full: 'Leather Sport Seats',
    weightDelta: 0,
    priceDelta: 2200,
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062544_3b1ec3d5-5f77-4a44-b066-60c164b2b966.png',
  },
  {
    num: '03',
    line1: 'Alcantara',
    line2: 'Track Package',
    full: 'Alcantara Track Package',
    weightDelta: -4,
    priceDelta: 3800,
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062546_1bcd073a-21dc-4136-8987-3b376b5aa645.png',
  },
  {
    num: '04',
    line1: 'Nappa Leather',
    line2: 'Luxury Seats',
    full: 'Nappa Leather Luxury Seats',
    weightDelta: 4,
    priceDelta: 4500,
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062625_5d775aee-fd95-44ed-9bb3-0bcf480e6b33.png',
  },
  {
    num: '05',
    line1: 'Leather + Alcantara',
    line2: 'Performance Trim',
    full: 'Leather + Alcantara Performance Trim',
    weightDelta: -2,
    priceDelta: 5900,
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062627_143b26f2-346a-4e17-8b67-9cfb8f01bcd0.png',
  },
];

const WHEEL_SHEET_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261205_062442_a369c22f-07bd-424c-9224-afc99d191f94.png';

export function optimizedImageUrl(raw: string, width: number): string {
  return `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(raw)}&w=${width}&q=85`;
}

export function formatMoney(n: number): string {
  return `$ ${Math.round(n).toLocaleString('en-US')}`;
}

export function formatDelta(n: number): string {
  return n === 0 ? 'Included' : `+ $${n.toLocaleString('en-US')}`;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
}

function canvasToBlobUrl(
  canvas: HTMLCanvasElement,
  type: string,
  quality: number
): Promise<string> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Canvas toBlob failed'));
          return;
        }
        resolve(URL.createObjectURL(blob));
      },
      type,
      quality
    );
  });
}

type EaseFn = (t: number) => number;
const linear: EaseFn = (t) => t;
const outCubic: EaseFn = (t) => 1 - Math.pow(1 - t, 3);
const inOutCubic: EaseFn = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const inOutQuart: EaseFn = (t) =>
  t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

function makeCubicBezier(x1: number, y1: number, x2: number, y2: number): EaseFn {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sampleX = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sampleDX = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  const sampleY = (t: number) => ((ay * t + by) * t + cy) * t;

  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const err = sampleX(t) - x;
      if (Math.abs(err) < 1e-6) break;
      const d = sampleDX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    return sampleY(clamp(t, 0, 1));
  };
}

const tickerEase = makeCubicBezier(0.6, 0, 0.2, 1);

const WIPE_TABLE: [number, number][] = [
  [0, 0],
  [0.03, 0.03],
  [0.086, 0.26],
  [0.157, 0.53],
  [0.229, 0.68],
  [0.3, 0.77],
  [0.371, 0.85],
  [0.443, 0.895],
  [0.57, 0.945],
  [0.72, 0.975],
  [1, 1],
];

const wipeEase: EaseFn = (t) => {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  for (let i = 0; i < WIPE_TABLE.length - 1; i++) {
    const [t0, y0] = WIPE_TABLE[i];
    const [t1, y1] = WIPE_TABLE[i + 1];
    if (t <= t1) {
      const u = (t - t0) / (t1 - t0);
      return y0 + (y1 - y0) * u;
    }
  }
  return 1;
};

function interpLogTable(table: [number, number][], x: number): number {
  if (x <= table[0][0]) return table[0][1];
  const last = table[table.length - 1];
  if (x >= last[0]) return last[1];
  for (let i = 0; i < table.length - 1; i++) {
    const [x0, r0] = table[i];
    const [x1, r1] = table[i + 1];
    if (x <= x1) {
      const u = (x - x0) / (x1 - x0);
      return Math.exp(Math.log(r0) * (1 - u) + Math.log(r1) * u);
    }
  }
  return last[1];
}

const COLOUR_RADII: [number, number][] = [
  [0, 15],
  [0.25, 64],
  [0.53, 316],
];

const INTERIOR_DISC_RADII: [number, number][] = [
  [0, 9],
  [0.07, 14],
  [0.15, 19],
  [0.22, 25],
  [0.28, 29],
  [0.37, 38],
  [0.43, 62],
  [0.52, 110],
  [0.58, 200],
  [0.65, 330],
];

const MAT_RADII: [number, number][] = [
  [0, 2.6],
  [0.15, 5],
  [0.22, 9],
  [0.3, 14],
  [0.39, 21],
  [0.45, 28],
  [0.54, 40],
  [0.62, 57],
  [0.69, 80],
  [0.77, 130],
  [0.84, 190],
  [0.92, 260],
  [0.99, 350],
];

const STEP_TO_TAB: Record<StepId, number> = {
  colours: 0,
  aero: 1,
  power: 2,
  wheels: 3,
  interior: 4,
  finish: 5,
};

const STEP_ORDER: StepId[] = ['colours', 'aero', 'power', 'wheels', 'interior', 'finish'];

interface ActiveTween {
  id: number;
  tag?: string;
  startTime: number;
  dur: number;
  ease: EaseFn;
  onUpdate: (eased: number, raw: number) => void;
  onDone?: () => void;
  resolve: () => void;
}

type ActionRequest =
  | { type: 'step'; step: StepId }
  | { type: 'power'; index: number }
  | { type: 'aero'; index: number }
  | { type: 'colour'; index: number }
  | { type: 'wheel'; index: number }
  | { type: 'mat'; index: number }
  | { type: 'scroll'; dir: 1 | -1 };

export interface ProcessedAssets {
  sideBlobs: string[];
  wheelRims: string[];
  wheelCals: string[];
  wheelThumbs: string[];
  matSwatches: string[];
}

export function initVantaConfigurator(): () => void {
  let destroyed = false;

  const app = document.getElementById('app')!;
  const dark = document.getElementById('dark')!;
  const world = document.getElementById('world')!;
  const layersEl = document.getElementById('layers')!;
  const layerEls = Array.from(layersEl.querySelectorAll<HTMLElement>('.layer'));
  const sideImgEls = Array.from(layersEl.querySelectorAll<HTMLImageElement>('.layer img'));
  const rimbox = document.getElementById('rimbox')!;
  const slotEls = Array.from(rimbox.querySelectorAll<HTMLElement>('.slot'));
  const aeroFlowEl = document.getElementById('aeroFlow')!;
  const aeroWingBadge = document.getElementById('aeroWingBadge')!;

  const tickerEl = document.getElementById('ticker')!;
  const trackEl = document.getElementById('track')!;
  const tkEls = Array.from(trackEl.querySelectorAll<HTMLElement>('.tk'));
  const arrowEl = document.getElementById('arrow')!;
  const wheelCardsEl = document.getElementById('wheelCards')!;
  const wcEls = Array.from(wheelCardsEl.querySelectorAll<HTMLButtonElement>('.wc'));
  const interiorEl = document.getElementById('interior')!;
  const frameEl = document.getElementById('frame')!;
  const shotEls = Array.from(frameEl.querySelectorAll<HTMLElement>('.shot'));
  const matCardsEl = document.getElementById('matCards')!;
  const mcEls = Array.from(matCardsEl.querySelectorAll<HTMLButtonElement>('.mc'));

  // Power & Aero panels
  const powerPanelEl = document.getElementById('powerPanel')!;
  const powerCardsCol = document.getElementById('powerCardsCol')!;
  const pcEls = Array.from(powerCardsCol.querySelectorAll<HTMLButtonElement>('.cfg-card'));
  const gaugeRpmEl = document.getElementById('gaugeRpm')!;
  const gaugeArcFill = document.getElementById('gaugeArcFill')!;
  const gaugeHpEl = document.getElementById('gaugeHp')!;
  const gaugeZeroEl = document.getElementById('gaugeZero')!;
  const gaugeTopEl = document.getElementById('gaugeTop')!;

  const aeroPanelEl = document.getElementById('aeroPanel')!;
  const aeroCardsCol = document.getElementById('aeroCardsCol')!;
  const acEls = Array.from(aeroCardsCol.querySelectorAll<HTMLButtonElement>('.cfg-card'));
  const aeroDownEl = document.getElementById('aeroDown')!;
  const aeroCdEl = document.getElementById('aeroCd')!;
  const aeroBalEl = document.getElementById('aeroBal')!;

  // Stage Dock (Power section only)
  const stageDockEl = document.getElementById('stageDock')!;
  const btnEngine = document.getElementById('btnEngine')!;
  const btnRev = document.getElementById('btnRev')!;
  const btnSound = document.getElementById('btnSound')!;

  // Light summary panel
  const lightEl = document.getElementById('light')!;
  const topboxEl = document.getElementById('topbox')!;
  const topImgEls = Array.from(topboxEl.querySelectorAll<HTMLImageElement>('img'));
  const specsEl = document.getElementById('specs')!;

  const darkHdr = dark.querySelector<HTMLElement>('header.hdr.dark')!;
  const darkPill = darkHdr.querySelector<HTMLElement>('.pill')!;
  const darkTabs = Array.from(darkHdr.querySelectorAll<HTMLButtonElement>('.tab'));
  const darkPriceEl = darkHdr.querySelector<HTMLElement>('.price')!;
  const darkNextBtn = darkHdr.querySelector<HTMLButtonElement>('.next-btn')!;

  const lightHdr = lightEl.querySelector<HTMLElement>('header.hdr.light')!;
  const lightPill = lightHdr.querySelector<HTMLElement>('.pill')!;
  const lightTabs = Array.from(lightHdr.querySelectorAll<HTMLButtonElement>('.tab'));
  const lightPriceEl = lightHdr.querySelector<HTMLElement>('.price')!;
  const lightCheckoutBtn = lightHdr.querySelector<HTMLButtonElement>('.next-btn')!;

  // Signatures
  const sigPower = dark.querySelector<HTMLElement>('.sig-power')!;
  const sigAero = dark.querySelector<HTMLElement>('.sig-aero')!;
  const sigColours = dark.querySelector<HTMLElement>('.sig-colours')!;
  const sigWheels = dark.querySelector<HTMLElement>('.sig-wheels')!;
  const sigInterior = dark.querySelector<HTMLElement>('.sig-interior')!;
  const sigFinish = lightEl.querySelector<HTMLElement>('.sig-finish')!;

  // Summary elements
  const specPowerVal = document.getElementById('specPowerVal')!;
  const specAeroVal = document.getElementById('specAeroVal')!;
  const specColourVal = document.getElementById('specColourVal')!;
  const specColourDot = document.getElementById('specColourDot')!;
  const specWheelVal = document.getElementById('specWheelVal')!;
  const specWheelThumb = document.getElementById('specWheelThumb') as HTMLImageElement;
  const specMatVal = document.getElementById('specMatVal')!;
  const specMatL = document.getElementById('specMatL')!;
  const specMatR = document.getElementById('specMatR')!;
  const telHpEl = document.getElementById('telHp')!;
  const telZeroEl = document.getElementById('telZero')!;
  const telDownEl = document.getElementById('telDown')!;
  const telWeightEl = document.getElementById('telWeight')!;

  // Checkout Modal elements
  const checkoutModal = document.getElementById('checkoutModal')!;
  const coCloseBtn = document.getElementById('coCloseBtn')!;
  const coVinEl = document.getElementById('coVin')!;
  const coSummaryLine = document.getElementById('coSummaryLine')!;
  const coPayCash = document.getElementById('coPayCash')!;
  const coPayFin = document.getElementById('coPayFin')!;
  const coTermsRow = document.getElementById('coTermsRow')!;
  const coTermBtns = Array.from(coTermsRow.querySelectorAll<HTMLButtonElement>('.co-term-btn'));
  const coPriceLabel = document.getElementById('coPriceLabel')!;
  const coPriceAmount = document.getElementById('coPriceAmount')!;
  const coPriceSub = document.getElementById('coPriceSub')!;
  const coFormEl = document.getElementById('coForm') as HTMLFormElement;
  const coNameInput = document.getElementById('coName') as HTMLInputElement;
  const coEmailInput = document.getElementById('coEmail') as HTMLInputElement;
  const coHubInput = document.getElementById('coHub') as HTMLSelectElement;
  const coConfirmedBox = document.getElementById('coConfirmedBox')!;
  const coConfText = document.getElementById('coConfText')!;

  // State
  let currentStep: StepId = 'colours';
  let activePower = 0;
  let activeAero = 0;
  let activePaint = 0;
  let activeWheel = 0;
  let activeMat = 0;
  let matFraming = 0;
  let noseOnLeft = true;

  let pillPos = 0;
  let tickerPos = 0;
  let camZoom = 0;
  let camPush = 0;
  const rimAngles = [0, 0, 0];
  let displayedPrice = BASE_PRICE;

  // Checkout state
  let payMode: 'cash' | 'finance' = 'cash';
  let financeMonths = 48;

  // Viewport geometry
  let vw = window.innerWidth;
  let vh = window.innerHeight;
  let mob = vw <= 600;
  let tab = vw <= 1100;
  let hdrBottom = 100;
  let carCenterY = 0;
  let wheelBottomY = 0;
  let frontHubX = 0;
  let frontHubY = 0;
  let rimScreenR1x = 0;

  // Arrow cursor state
  let pointerX = vw * 0.65;
  let pointerY = vh * 0.45;
  let hasPointer = false;
  let arrowX = pointerX;
  let arrowY = pointerY;
  let arrowAngle = 0;
  let arrowVis = 0;
  let arrowGhost = 1;

  // Assets
  const assets: ProcessedAssets = {
    sideBlobs: [],
    wheelRims: [],
    wheelCals: [],
    wheelThumbs: [],
    matSwatches: [],
  };
  const createdBlobs: string[] = [];

  // Tween manager
  let nextTweenId = 1;
  const tweens: ActiveTween[] = [];

  function addTween(
    dur: number,
    ease: EaseFn,
    onUpdate: (eased: number, raw: number) => void,
    delay = 0,
    tag?: string,
    onDone?: () => void
  ): Promise<void> {
    return new Promise((resolve) => {
      const startTime = performance.now() + delay;
      tweens.push({
        id: nextTweenId++,
        tag,
        startTime,
        dur,
        ease,
        onUpdate,
        onDone,
        resolve,
      });
    });
  }

  function cancelTweensByTag(tag: string): void {
    for (let i = tweens.length - 1; i >= 0; i--) {
      if (tweens[i].tag === tag) {
        const tw = tweens[i];
        tweens.splice(i, 1);
        tw.resolve();
      }
    }
  }

  function computeTotalPrice(): number {
    return (
      BASE_PRICE +
      POWER_MODES[activePower].priceDelta +
      AERO_PACKAGES[activeAero].priceDelta +
      PAINTS[activePaint].priceDelta +
      WHEELS[activeWheel].priceDelta +
      MATERIALS[activeMat].priceDelta
    );
  }

  function updateTotalPrice(animate = true): void {
    const target = computeTotalPrice();
    if (!animate || displayedPrice === target) {
      displayedPrice = target;
      const text = formatMoney(target);
      darkPriceEl.textContent = text;
      lightPriceEl.textContent = text;
      return;
    }
    cancelTweensByTag('price-roll');
    const start = displayedPrice;
    addTween(
      480,
      outCubic,
      (e) => {
        displayedPrice = start + (target - start) * e;
        const text = formatMoney(displayedPrice);
        darkPriceEl.textContent = text;
        lightPriceEl.textContent = text;
      },
      0,
      'price-roll'
    );
  }

  function syncSignatureColors(paintIdx: number): void {
    const p = PAINTS[paintIdx];
    dark.style.setProperty('--ink-2', p.leak2);
    dark.style.setProperty('--ink-3', p.leak3);
    sigFinish.style.setProperty('--ink-2', p.leak2);
  }

  function updatePowerGauge(rpmTarget = 1100): void {
    const pm = POWER_MODES[activePower];
    gaugeHpEl.textContent = `${pm.hp} hp`;
    gaugeZeroEl.textContent = `${pm.zeroToHundred.toFixed(1)} s`;
    gaugeTopEl.textContent = `${pm.topSpeed} km/h`;
    const norm = clamp(rpmTarget / 9000, 0.08, 1);
    const totalLen = 220;
    gaugeArcFill.setAttribute('stroke-dasharray', `${norm * totalLen} ${totalLen}`);
    gaugeRpmEl.textContent = `${Math.round(rpmTarget).toLocaleString()} RPM`;
  }

  function pulseRpmBurst(): void {
    cancelTweensByTag('rpm-burst');
    const peak = 8200 + activePower * 300;
    addTween(
      1150,
      linear,
      (_e, raw) => {
        const rpm =
          raw < 0.28
            ? 1100 + (peak - 1100) * outCubic(raw / 0.28)
            : peak - (peak - 1100) * outCubic((raw - 0.28) / 0.72);
        updatePowerGauge(rpm);
      },
      0,
      'rpm-burst'
    );
  }

  function updateAeroTelemetry(): void {
    const ap = AERO_PACKAGES[activeAero];
    aeroDownEl.textContent = `${ap.downforce} kg`;
    aeroCdEl.textContent = ap.dragCd;
    aeroBalEl.textContent = ap.balance;
    aeroWingBadge.textContent = ap.name;
    aeroWingBadge.classList.toggle('show', activeAero > 0);
    const streams = aeroFlowEl.querySelectorAll<SVGPathElement>('.aero-stream');
    streams.forEach((s) => s.classList.toggle('fast', activeAero === 2));
  }

  function positionAeroFlow(): void {
    aeroFlowEl.style.transform = noseOnLeft ? '' : 'scaleX(-1)';
  }

  function applyWorldTransform(): void {
    const s = 1 + 1.23 * camZoom + camPush;
    const oy = wheelBottomY;
    const target = (tab ? 0.5 : 0.36) * vw;
    const ox = (2.23 * frontHubX - target) / 1.23;
    world.style.transform = `translate(${ox}px, ${oy}px) scale(${s}) translate(${-ox}px, ${-oy}px)`;
  }

  function getLiveHub(): { x: number; y: number; r: number; scale: number } {
    const s = 1 + 1.23 * camZoom + camPush;
    const oy = wheelBottomY;
    const target = (tab ? 0.5 : 0.36) * vw;
    const ox = (2.23 * frontHubX - target) / 1.23;
    return {
      x: ox + (frontHubX - ox) * s,
      y: oy + (frontHubY - oy) * s,
      r: rimScreenR1x * s,
      scale: s,
    };
  }

  function applyTickerTransform(): void {
    const rawTop = mob
      ? wheelBottomY + 60
      : tab
      ? wheelBottomY + 70
      : vh * 0.57 + Math.max(0, wheelBottomY - 0.57 * vh) + 40;
    const tickerTop = Math.min(rawTop, mob ? vh - 110 : vh - 130);
    tickerEl.style.top = `${tickerTop}px`;

    const spacing = mob ? 130 : 242;
    trackEl.style.transform = `translateX(${vw / 2 - tickerPos * spacing}px)`;

    tkEls.forEach((tk, i) => {
      tk.style.left = `${i * spacing}px`;
      const d = Math.min(1, Math.abs(i - tickerPos));
      tk.style.opacity = String(1 - 0.62 * d);
      tk.style.transform = `scale(${1 - 0.14 * d})`;
      tk.classList.toggle('centered', Math.abs(i - tickerPos) < 0.5);
    });
  }

  function applyPillTransform(): void {
    darkPill.style.transform = `translateX(${pillPos * 100}%)`;
    lightPill.style.transform = `translateX(${5 * 100}%)`;
  }

  function applyRimAngle(wheelIdx: number): void {
    const deg = rimAngles[wheelIdx];
    slotEls.forEach((slot) => {
      const rim = slot.querySelector<HTMLImageElement>(`.rs[data-w="${wheelIdx}"] .rim`);
      if (rim) rim.style.transform = deg === 0 ? '' : `rotate(${deg}deg)`;
    });
  }

  function layout(): void {
    vw = window.innerWidth;
    vh = window.innerHeight;
    mob = vw <= 600;
    tab = vw <= 1100;

    hdrBottom = darkHdr.getBoundingClientRect().bottom || 100;
    document.documentElement.style.setProperty('--hdr', `${hdrBottom}px`);

    const avail = (mob ? 0.36 : tab ? 0.34 : 0.42) * vh;
    const carW = Math.min((mob ? 0.94 : tab ? 0.8 : 0.55) * vw, (avail * 3296) / 961);
    const k = carW / 3296;
    const boxW = 3840 * k;
    const boxH = 2160 * k;
    carCenterY = mob
      ? hdrBottom + 0.38 * (vh - hdrBottom)
      : tab
      ? hdrBottom + 0.43 * (vh - hdrBottom)
      : 0.46 * vh;
    const boxLeft = vw / 2 - 1878 * k;
    const boxTop = carCenterY - 1104 * k;

    wheelBottomY = boxTop + 1601 * k;
    frontHubX = boxLeft + 2920 * k;
    frontHubY = boxTop + 1333 * k;
    rimScreenR1x = 220 * k;

    const boxes = world.querySelectorAll<HTMLElement>('.carbox');
    boxes.forEach((box) => {
      box.style.left = `${boxLeft}px`;
      box.style.top = `${boxTop}px`;
      box.style.width = `${boxW}px`;
      box.style.height = `${boxH}px`;
    });

    const discR = (220 * 340) / 322;
    const hubs: [number, number][] = [
      [903, 1333],
      [2920, 1333],
    ];
    slotEls.forEach((slot, idx) => {
      const [hx, hy] = hubs[idx];
      slot.style.left = `${((hx - discR) / 3840) * 100}%`;
      slot.style.top = `${((hy - discR) / 2160) * 100}%`;
      slot.style.width = `${((2 * discR) / 3840) * 100}%`;
      slot.style.height = `${((2 * discR) / 2160) * 100}%`;
    });

    applyWorldTransform();
    applyTickerTransform();

    if (!tab) {
      const colTop = `${Math.max(hdrBottom + 54, 0.5 * vh - 176)}px`;
      wheelCardsEl.style.top = colTop;
      powerCardsCol.style.top = colTop;
      aeroCardsCol.style.top = colTop;
    } else {
      wheelCardsEl.style.top = '';
      powerCardsCol.style.top = '';
      aeroCardsCol.style.top = '';
    }

    if (!tab) {
      const sCarW = 0.41 * vw;
      const topBoxW = sCarW / ((2476 - 208) / 2688);
      const topBoxH = (topBoxW * 1131) / 2000;
      const scx = 0.305 * vw;
      const scy = 0.56 * vh;
      topboxEl.style.width = `${topBoxW}px`;
      topboxEl.style.height = `${topBoxH}px`;
      topboxEl.style.left = `${scx - topBoxW / 2}px`;
      topboxEl.style.top = `${scy - topBoxH / 2}px`;

      specsEl.style.width = `${0.39 * vw}px`;
      specsEl.style.right = `${0.038 * vw}px`;
      specsEl.style.top = `${scy}px`;
      specsEl.style.transform = 'translateY(-50%)';
    } else {
      const sCarW = mob ? 0.86 * vw : Math.min(0.7 * vw, vh - hdrBottom);
      const topBoxW = sCarW / ((2476 - 208) / 2688);
      const topBoxH = (topBoxW * 1131) / 2000;
      topboxEl.style.width = `${topBoxW}px`;
      topboxEl.style.height = `${topBoxH}px`;
      topboxEl.style.left = '';
      topboxEl.style.top = '';

      specsEl.style.width = '';
      specsEl.style.right = '';
      specsEl.style.top = '';
      specsEl.style.transform = '';
    }
  }

  function updateDarkTabsUI(step: StepId): void {
    const activeTabIdx = STEP_TO_TAB[step];
    darkTabs.forEach((btn, idx) => btn.classList.toggle('active', idx === activeTabIdx));
    dark.classList.toggle('colours-step', step === 'colours');
  }

  function updatePowerCardsHighlight(): void {
    pcEls.forEach((el, i) => el.classList.toggle('active', i === activePower));
  }

  function updateAeroCardsHighlight(): void {
    acEls.forEach((el, i) => el.classList.toggle('active', i === activeAero));
  }

  function updateWheelCardsHighlight(): void {
    wcEls.forEach((wc, i) => wc.classList.toggle('active', i === activeWheel));
  }

  function updateMatCardsHighlight(): void {
    mcEls.forEach((mc, i) => mc.classList.toggle('active', i === activeMat));
  }

  function setShotFraming(framingIdx: number): void {
    matFraming = framingIdx;
    let origin = '50% 50%';
    let scale = 1;
    if (framingIdx > 0) {
      if (framingIdx % 2 === 1) {
        origin = '28% 38%';
        scale = 1.55;
      } else {
        origin = '72% 62%';
        scale = 1.45;
      }
    }
    shotEls.forEach((shot) => {
      const img = shot.querySelector<HTMLImageElement>('img');
      if (img) {
        img.style.transformOrigin = origin;
        img.style.transform = scale === 1 ? '' : `scale(${scale})`;
      }
    });
  }

  function computeSpecsStats() {
    const pm = POWER_MODES[activePower];
    const ap = AERO_PACKAGES[activeAero];
    const wh = WHEELS[activeWheel];
    const mt = MATERIALS[activeMat];
    const dryWeight = 1380 + pm.weightDelta + ap.weightDelta + wh.weightDelta + mt.weightDelta;
    return {
      hp: pm.hp,
      zero: pm.zeroToHundred,
      downforce: ap.downforce,
      weight: dryWeight,
    };
  }

  function renderSummary(animateStats = false): void {
    const paint = PAINTS[activePaint];
    const wheel = WHEELS[activeWheel];
    const mat = MATERIALS[activeMat];
    const power = POWER_MODES[activePower];
    const aero = AERO_PACKAGES[activeAero];
    const stats = computeSpecsStats();

    topImgEls.forEach((img, i) => img.classList.toggle('visible', i === activePaint));

    specPowerVal.textContent = `${power.name} (${power.hp} hp)`;
    specAeroVal.textContent = `${aero.name} (${aero.downforce} kg)`;
    specColourVal.textContent = paint.name;
    specColourDot.style.background = paint.dot;
    specWheelVal.textContent = wheel.name;
    if (assets.wheelThumbs[activeWheel]) {
      specWheelThumb.src = assets.wheelThumbs[activeWheel];
    }
    specMatVal.textContent = mat.full;
    if (assets.matSwatches[activeMat]) {
      const bg = `url(${assets.matSwatches[activeMat]})`;
      specMatL.style.backgroundImage = bg;
      specMatR.style.backgroundImage = bg;
    }
    syncSignatureColors(activePaint);

    if (!animateStats) {
      telHpEl.textContent = String(stats.hp);
      telZeroEl.textContent = stats.zero.toFixed(1);
      telDownEl.textContent = String(stats.downforce);
      telWeightEl.textContent = String(stats.weight);
    } else {
      cancelTweensByTag('finish-stats');
      addTween(
        1100,
        outCubic,
        (e) => {
          telHpEl.textContent = String(Math.round(stats.hp * e));
          telZeroEl.textContent = (5.0 - (5.0 - stats.zero) * e).toFixed(1);
          telDownEl.textContent = String(Math.round(stats.downforce * e));
          telWeightEl.textContent = String(Math.round(1500 - (1500 - stats.weight) * e));
        },
        320,
        'finish-stats'
      );
    }
  }

  function stopPowerAudioUI(): void {
    if (vantaAudio.isEngineRunning()) {
      vantaAudio.stopEngine();
    }
    btnEngine.classList.remove('accent-on');
    btnEngine.querySelector('span')!.textContent = 'Start';
  }

  function syncPowerAudioVisibility(step: StepId): void {
    const isPower = step === 'power';
    stageDockEl.classList.toggle('visible', isPower);
    if (!isPower) {
      stopPowerAudioUI();
    }
  }

  function setSectionInteractive(step: StepId): void {
    pcEls.forEach((el) => el.classList.toggle('interactive', step === 'power'));
    acEls.forEach((el) => el.classList.toggle('interactive', step === 'aero'));
    wcEls.forEach((el) => el.classList.toggle('interactive', step === 'wheels'));
    mcEls.forEach((el) => el.classList.toggle('interactive', step === 'interior'));
    tickerEl.style.pointerEvents = step === 'colours' ? 'auto' : 'none';
    matCardsEl.classList.toggle('open', step === 'interior');
    syncPowerAudioVisibility(step);
  }

  function setDarkStepImmediate(step: StepId): void {
    currentStep = step;
    updateDarkTabsUI(step);
    pillPos = STEP_TO_TAB[step];
    applyPillTransform();

    layerEls.forEach((el, i) => {
      el.style.clipPath = '';
      el.style.zIndex = i === activePaint ? '2' : '1';
      el.style.opacity = i === activePaint ? '1' : '0';
    });

    tickerPos = activePaint;
    applyTickerTransform();

    tickerEl.style.opacity = step === 'colours' ? '1' : '0';
    powerPanelEl.style.opacity = step === 'power' ? '1' : '0';
    aeroPanelEl.style.opacity = step === 'aero' ? '1' : '0';
    aeroFlowEl.style.opacity = step === 'aero' ? '1' : '0';

    sigPower.style.opacity = step === 'power' ? '1' : '0';
    sigAero.style.opacity = step === 'aero' ? '1' : '0';
    sigColours.style.opacity = step === 'colours' ? '1' : '0';
    sigWheels.style.opacity = step === 'wheels' ? '1' : '0';
    sigInterior.style.opacity = step === 'interior' ? '1' : '0';

    camZoom = step === 'wheels' || step === 'interior' ? 1 : 0;
    camPush = step === 'interior' ? 0.22 : 0;
    applyWorldTransform();

    slotEls.forEach((slot) => {
      const dip = slot.querySelector<HTMLElement>('.dip');
      if (dip) dip.style.opacity = '0';
      slot.querySelectorAll<HTMLElement>('.rs').forEach((rs, wi) => {
        rs.style.opacity = wi === activeWheel ? '1' : '0';
        const rim = rs.querySelector<HTMLImageElement>('.rim');
        const cal = rs.querySelector<HTMLImageElement>('.cal');
        if (rim) rim.style.filter = '';
        if (cal) cal.style.filter = '';
      });
    });
    rimAngles[activeWheel] = 0;
    applyRimAngle(activeWheel);

    wcEls.forEach((wc) => {
      wc.style.opacity = step === 'wheels' ? '1' : '0';
    });

    if (step === 'interior') {
      interiorEl.style.clipPath = 'none';
      frameEl.style.transformOrigin = '50% 50%';
      frameEl.style.transform = '';
      setShotFraming(0);
      shotEls.forEach((shot, i) => {
        shot.style.clipPath = '';
        shot.style.zIndex = i === activeMat ? '2' : '1';
        shot.style.opacity = i === activeMat ? '1' : '0';
      });
      mcEls.forEach((mc) => {
        mc.style.opacity = '1';
      });
    } else {
      interiorEl.style.clipPath = 'circle(0px at 50% 50%)';
      frameEl.style.transform = '';
      setShotFraming(0);
      mcEls.forEach((mc) => {
        mc.style.opacity = '0';
      });
    }

    setSectionInteractive(step);
  }

  // Option actions
  async function runPowerChange(newIdx: number): Promise<void> {
    if (newIdx === activePower || newIdx < 0 || newIdx >= POWER_MODES.length) return;
    activePower = newIdx;
    updatePowerCardsHighlight();
    updateTotalPrice(true);
    pulseRpmBurst();
    if (currentStep === 'power') {
      vantaAudio.revEngine(POWER_MODES[newIdx].rpmFactor);
      btnEngine.classList.add('accent-on');
      btnEngine.querySelector('span')!.textContent = 'Engine On';
    }
  }

  async function runAeroChange(newIdx: number): Promise<void> {
    if (newIdx === activeAero || newIdx < 0 || newIdx >= AERO_PACKAGES.length) return;
    activeAero = newIdx;
    updateAeroCardsHighlight();
    updateAeroTelemetry();
    updateTotalPrice(true);
  }

  async function runColourChange(newIdx: number): Promise<void> {
    if (newIdx === activePaint || newIdx < 0 || newIdx >= PAINTS.length) return;
    const oldIdx = activePaint;
    const oldTicker = tickerPos;
    activePaint = newIdx;
    syncSignatureColors(newIdx);
    updateTotalPrice(true);

    addTween(
      550,
      linear,
      (_e, raw) => {
        arrowGhost = 1 - 0.75 * Math.sin(Math.PI * raw);
      },
      50,
      'arrow-ghost'
    ).then(() => {
      arrowGhost = 1;
    });

    const tickerPromise = addTween(620, tickerEase, (e) => {
      tickerPos = oldTicker + (newIdx - oldTicker) * e;
      applyTickerTransform();
    });

    const newLayer = layerEls[newIdx];
    const oldLayer = layerEls[oldIdx];
    newLayer.style.zIndex = '3';
    oldLayer.style.zIndex = '2';
    newLayer.style.opacity = '1';

    const cx = vw / 2;
    const cy = carCenterY;
    const maxR = Math.max(
      Math.hypot(cx, cy),
      Math.hypot(vw - cx, cy),
      Math.hypot(cx, vh - cy),
      Math.hypot(vw - cx, vh - cy)
    );
    newLayer.style.clipPath = `circle(0px at ${cx}px ${cy}px)`;

    const circlePromise = addTween(
      530,
      linear,
      (_e, raw) => {
        const val = interpLogTable(COLOUR_RADII, raw * 0.53);
        const r = (val / 316) * maxR;
        newLayer.style.clipPath = `circle(${r}px at ${cx}px ${cy}px)`;
      },
      100
    ).then(() => {
      newLayer.style.clipPath = '';
      newLayer.style.zIndex = '2';
      oldLayer.style.opacity = '0';
      oldLayer.style.zIndex = '1';
      oldLayer.style.clipPath = '';
    });

    await Promise.all([tickerPromise, circlePromise]);
  }

  let landingSpinTimer: number | null = null;

  function startLandingSpin(): void {
    cancelTweensByTag('landing-spin');
    if (landingSpinTimer) {
      window.clearTimeout(landingSpinTimer);
      landingSpinTimer = null;
    }
    const wheelIdx = activeWheel;
    const baseAngle = rimAngles[wheelIdx];
    addTween(
      3200,
      linear,
      (_e, raw) => {
        const t = raw * 3.2;
        const delta =
          t < 0.3
            ? (95 * t * t) / 0.6
            : 14.25 + 95 * (t - 0.3) - (95 * (t - 0.3) * (t - 0.3)) / 5.8;
        rimAngles[wheelIdx] = baseAngle - delta;
        applyRimAngle(wheelIdx);
      },
      0,
      'landing-spin'
    );
  }

  function clearLandingSpin(): void {
    if (landingSpinTimer) {
      window.clearTimeout(landingSpinTimer);
      landingSpinTimer = null;
    }
    cancelTweensByTag('landing-spin');
  }

  // Transition between 1x side views: colours <-> aero <-> power
  async function runFlatStepTransition(from: StepId, to: StepId): Promise<void> {
    currentStep = to;
    updateDarkTabsUI(to);
    setSectionInteractive(to);
    const startPill = pillPos;
    const targetPill = STEP_TO_TAB[to];

    const fadeOutEl =
      from === 'power' ? powerPanelEl : from === 'aero' ? aeroPanelEl : tickerEl;
    const fadeOutSig =
      from === 'power' ? sigPower : from === 'aero' ? sigAero : sigColours;

    const fadeInEl =
      to === 'power' ? powerPanelEl : to === 'aero' ? aeroPanelEl : tickerEl;
    const fadeInSig =
      to === 'power' ? sigPower : to === 'aero' ? sigAero : sigColours;

    const pillP = addTween(550, outCubic, (e) => {
      pillPos = startPill + (targetPill - startPill) * e;
      applyPillTransform();
    });

    const outP = addTween(380, outCubic, (e) => {
      fadeOutEl.style.opacity = String(1 - e);
      fadeOutSig.style.opacity = String(1 - e);
      if (from === 'aero') aeroFlowEl.style.opacity = String(1 - e);
    });

    const inP = addTween(
      450,
      outCubic,
      (e) => {
        fadeInEl.style.opacity = String(e);
        fadeInSig.style.opacity = String(e);
        if (to === 'aero') aeroFlowEl.style.opacity = String(e);
      },
      180
    );

    if (to === 'power') updatePowerGauge(1100);
    await Promise.all([pillP, outP, inP]);
  }

  async function runColoursToWheels(): Promise<void> {
    const fromStep = currentStep;
    currentStep = 'wheels';
    updateDarkTabsUI('wheels');
    setSectionInteractive('wheels');
    const startPill = pillPos;

    const pillP = addTween(600, outCubic, (e) => {
      pillPos = startPill + (3 - startPill) * e;
      applyPillTransform();
    });

    const fadeOutEl =
      fromStep === 'power' ? powerPanelEl : fromStep === 'aero' ? aeroPanelEl : tickerEl;
    const fadeOutSig =
      fromStep === 'power' ? sigPower : fromStep === 'aero' ? sigAero : sigColours;

    const tickerP = addTween(600, outCubic, (e) => {
      fadeOutEl.style.opacity = String(1 - e);
      fadeOutSig.style.opacity = String(1 - e);
      if (fromStep === 'aero') aeroFlowEl.style.opacity = String(1 - e);
    });

    const zoomP = addTween(
      1250,
      inOutQuart,
      (e) => {
        camZoom = e;
        applyWorldTransform();
      },
      600
    );

    const cardStaggers = [0, 100, 170];
    const cardsP = Promise.all(
      wcEls.map((wc, i) =>
        addTween(
          500,
          outCubic,
          (e) => {
            wc.style.opacity = String(e);
          },
          710 + cardStaggers[i]
        )
      )
    );

    const sigP = addTween(
      500,
      outCubic,
      (e) => {
        sigWheels.style.opacity = String(e);
      },
      710
    );

    if (landingSpinTimer) window.clearTimeout(landingSpinTimer);
    landingSpinTimer = window.setTimeout(() => {
      landingSpinTimer = null;
      if (!destroyed && currentStep === 'wheels') {
        startLandingSpin();
      }
    }, 1580);

    await Promise.all([pillP, tickerP, zoomP, cardsP, sigP]);
  }

  async function runWheelsToFlat(toStep: 'power' | 'aero' | 'colours'): Promise<void> {
    clearLandingSpin();
    currentStep = toStep;
    updateDarkTabsUI(toStep);
    setSectionInteractive(toStep);
    const startPill = pillPos;
    const targetPill = STEP_TO_TAB[toStep];

    const outStaggers = [200, 130, 0];
    const cardsP = Promise.all(
      wcEls.map((wc, i) =>
        addTween(
          400,
          outCubic,
          (e) => {
            wc.style.opacity = String(1 - e);
          },
          outStaggers[i]
        )
      )
    );

    const sigOutP = addTween(400, outCubic, (e) => {
      sigWheels.style.opacity = String(1 - e);
    });

    const pillP = addTween(600, outCubic, (e) => {
      pillPos = startPill + (targetPill - startPill) * e;
      applyPillTransform();
    });

    const zoomP = addTween(
      1250,
      inOutQuart,
      (e) => {
        camZoom = 1 - e;
        applyWorldTransform();
      },
      250
    );

    const inEl = toStep === 'power' ? powerPanelEl : toStep === 'aero' ? aeroPanelEl : tickerEl;
    const inSig = toStep === 'power' ? sigPower : toStep === 'aero' ? sigAero : sigColours;

    const inP = addTween(
      600,
      outCubic,
      (e) => {
        inEl.style.opacity = String(e);
        inSig.style.opacity = String(e);
        if (toStep === 'aero') aeroFlowEl.style.opacity = String(e);
      },
      1500
    );

    await Promise.all([cardsP, sigOutP, pillP, zoomP, inP]);
  }

  async function runWheelChange(newIdx: number): Promise<void> {
    if (newIdx === activeWheel || newIdx < 0 || newIdx >= WHEELS.length) return;
    clearLandingSpin();
    const oldIdx = activeWheel;
    activeWheel = newIdx;
    updateWheelCardsHighlight();
    updateTotalPrice(true);

    const hub = getLiveHub();
    const b = Math.max(0.45, (2 * hub.r) / 240);
    const oldStartAngle = rimAngles[oldIdx];

    const oldP = addTween(
      220,
      linear,
      (_e, raw) => {
        const t = raw * 0.22;
        const spinAngle = oldStartAngle - 0.5 * (1400 / 0.3) * t * t;
        const blurPx = 3.2 * b * raw;
        const bright = 1 - 0.7 * raw;
        const stackOp = raw < 0.6 ? 1 : Math.max(0, 1 - (raw - 0.6) / 0.4);
        slotEls.forEach((slot) => {
          const rs = slot.querySelector<HTMLElement>(`.rs[data-w="${oldIdx}"]`);
          const rim = rs?.querySelector<HTMLImageElement>('.rim');
          if (rs && rim) {
            rs.style.opacity = String(stackOp);
            rim.style.transform = `rotate(${spinAngle}deg)`;
            rim.style.filter = `blur(${blurPx}px) brightness(${bright})`;
          }
        });
      },
      120
    ).then(() => {
      slotEls.forEach((slot) => {
        const rs = slot.querySelector<HTMLElement>(`.rs[data-w="${oldIdx}"]`);
        const rim = rs?.querySelector<HTMLImageElement>('.rim');
        if (rs && rim) {
          rs.style.opacity = '0';
          rim.style.filter = '';
          rim.style.transform = '';
        }
      });
      rimAngles[oldIdx] = 0;
    });

    const dipP = addTween(
      360,
      linear,
      (_e, raw) => {
        const op = 0.85 * Math.sin(Math.PI * raw);
        slotEls.forEach((slot) => {
          const dip = slot.querySelector<HTMLElement>('.dip');
          if (dip) dip.style.opacity = String(op);
        });
      },
      50
    ).then(() => {
      slotEls.forEach((slot) => {
        const dip = slot.querySelector<HTMLElement>('.dip');
        if (dip) dip.style.opacity = '0';
      });
    });

    const newP = addTween(
      300,
      linear,
      (_e, raw) => {
        const angle = 210 * (1 - raw) * (1 - raw);
        const blurPx = 3.2 * b * (1 - raw);
        const bright = 0.3 + 0.7 * raw;
        const stackOp = Math.min(1, raw / 0.25);
        rimAngles[newIdx] = angle;
        slotEls.forEach((slot) => {
          const rs = slot.querySelector<HTMLElement>(`.rs[data-w="${newIdx}"]`);
          const rim = rs?.querySelector<HTMLImageElement>('.rim');
          const cal = rs?.querySelector<HTMLImageElement>('.cal');
          if (rs && rim && cal) {
            rs.style.opacity = String(stackOp);
            rim.style.transform = `rotate(${angle}deg)`;
            rim.style.filter = `blur(${blurPx}px) brightness(${bright})`;
            cal.style.filter = `brightness(${bright})`;
          }
        });
      },
      170
    ).then(() => {
      rimAngles[newIdx] = 0;
      slotEls.forEach((slot) => {
        const rs = slot.querySelector<HTMLElement>(`.rs[data-w="${newIdx}"]`);
        const rim = rs?.querySelector<HTMLImageElement>('.rim');
        const cal = rs?.querySelector<HTMLImageElement>('.cal');
        if (rs && rim && cal) {
          rs.style.opacity = '1';
          rim.style.transform = '';
          rim.style.filter = '';
          cal.style.filter = '';
        }
      });
    });

    await Promise.all([oldP, dipP, newP]);
  }

  async function runWheelsToInterior(): Promise<void> {
    clearLandingSpin();
    currentStep = 'interior';
    updateDarkTabsUI('interior');
    setSectionInteractive('interior');
    const startPill = pillPos;

    const outStaggers = [0, 130, 200];
    const cardsOutP = Promise.all(
      wcEls.map((wc, i) =>
        addTween(
          500,
          outCubic,
          (e) => {
            wc.style.opacity = String(1 - e);
          },
          outStaggers[i]
        )
      )
    );

    const sigOutP = addTween(450, outCubic, (e) => {
      sigWheels.style.opacity = String(1 - e);
    });

    const pillP = addTween(
      600,
      outCubic,
      (e) => {
        pillPos = startPill + (4 - startPill) * e;
        applyPillTransform();
      },
      100
    );

    const pushP = addTween(1300, outCubic, (e) => {
      camPush = 0.22 * e;
      applyWorldTransform();
    });

    setShotFraming(0);
    shotEls.forEach((shot, i) => {
      shot.style.clipPath = '';
      shot.style.zIndex = i === activeMat ? '2' : '1';
      shot.style.opacity = i === activeMat ? '1' : '0';
    });

    const diag = Math.hypot(vw, vh);
    const discP = addTween(
      650,
      linear,
      (_e, raw) => {
        const val = interpLogTable(INTERIOR_DISC_RADII, raw * 0.65);
        const hub = getLiveHub();
        const r = Math.min(1.2 * diag, (val / 25) * hub.r);
        interiorEl.style.clipPath = `circle(${r}px at ${hub.x}px ${hub.y}px)`;
        const frameScale = Math.pow(Math.max(1, 330 / val), 0.45);
        frameEl.style.transformOrigin = `${hub.x}px ${hub.y}px`;
        frameEl.style.transform = `scale(${frameScale})`;
      },
      420
    ).then(async () => {
      interiorEl.style.clipPath = 'none';
      frameEl.style.transformOrigin = '50% 50%';
      await addTween(200, outCubic, (e) => {
        const s = 1.02 - 0.02 * e;
        frameEl.style.transform = s === 1 ? '' : `scale(${s})`;
      });
      frameEl.style.transform = '';
    });

    const matCardsP = Promise.all(
      mcEls.map((mc, i) =>
        addTween(
          200,
          outCubic,
          (e) => {
            mc.style.opacity = String(e);
          },
          500 + i * 75
        )
      )
    );

    const sigInP = addTween(
      400,
      outCubic,
      (e) => {
        sigInterior.style.opacity = String(e);
      },
      500
    );

    await Promise.all([cardsOutP, sigOutP, pillP, pushP, discP, matCardsP, sigInP]);
  }

  async function runInteriorToWheels(showWheelCards = true): Promise<void> {
    currentStep = 'wheels';
    updateDarkTabsUI('wheels');
    setSectionInteractive(showWheelCards ? 'wheels' : 'colours');
    const startPill = pillPos;

    const matOutP = Promise.all(
      mcEls.map((mc, i) =>
        addTween(
          200,
          outCubic,
          (e) => {
            mc.style.opacity = String(1 - e);
          },
          (mcEls.length - 1 - i) * 75
        )
      )
    );

    const sigOutP = addTween(300, outCubic, (e) => {
      sigInterior.style.opacity = String(1 - e);
    });

    const pillP = addTween(600, outCubic, (e) => {
      pillPos = startPill + (3 - startPill) * e;
      applyPillTransform();
    });

    const pushP = addTween(
      1100,
      inOutCubic,
      (e) => {
        camPush = 0.22 * (1 - e);
        applyWorldTransform();
      },
      300
    );

    const diag = Math.hypot(vw, vh);
    const discP = addTween(650, linear, (_e, raw) => {
      const rev = 1 - raw;
      const val = interpLogTable(INTERIOR_DISC_RADII, rev * 0.65);
      const hub = getLiveHub();
      let r = Math.min(1.2 * diag, (val / 25) * hub.r);
      if (raw > 0.85) {
        r *= (1 - raw) / 0.15;
      }
      interiorEl.style.clipPath = `circle(${Math.max(0, r)}px at ${hub.x}px ${hub.y}px)`;
      const frameScale = Math.pow(Math.max(1, 330 / val), 0.45);
      frameEl.style.transformOrigin = `${hub.x}px ${hub.y}px`;
      frameEl.style.transform = `scale(${frameScale})`;
    }).then(() => {
      interiorEl.style.clipPath = 'circle(0px at 50% 50%)';
      frameEl.style.transform = '';
      setShotFraming(0);
    });

    const jobs: Promise<void>[] = [matOutP.then(() => {}), sigOutP, pillP, pushP, discP];

    if (showWheelCards) {
      const cardStaggers = [0, 100, 170];
      jobs.push(
        Promise.all(
          wcEls.map((wc, i) =>
            addTween(
              500,
              outCubic,
              (e) => {
                wc.style.opacity = String(e);
              },
              650 + cardStaggers[i]
            )
          )
        ).then(() => {})
      );
      jobs.push(
        addTween(
          500,
          outCubic,
          (e) => {
            sigWheels.style.opacity = String(e);
          },
          650
        )
      );
    }

    await Promise.all(jobs);
  }

  async function runMaterialChange(newIdx: number): Promise<void> {
    if (newIdx === activeMat || newIdx < 0 || newIdx >= MATERIALS.length) return;
    const oldIdx = activeMat;
    activeMat = newIdx;
    updateMatCardsHighlight();
    updateTotalPrice(true);

    const nextFraming = matFraming === 0 ? 1 : matFraming + 1;
    const cutTimer = window.setTimeout(() => {
      if (!destroyed) setShotFraming(nextFraming);
    }, 130);

    const newShot = shotEls[newIdx];
    const oldShot = shotEls[oldIdx];
    newShot.style.zIndex = '3';
    oldShot.style.zIndex = '2';
    newShot.style.opacity = '1';
    newShot.style.clipPath = 'circle(0px at 50% 50%)';

    const halfDiag = 0.5 * Math.hypot(vw, vh);
    await addTween(
      990,
      linear,
      (_e, raw) => {
        const val = interpLogTable(MAT_RADII, raw * 0.99);
        const r = (val / 316) * halfDiag;
        newShot.style.clipPath = `circle(${r}px at 50% 50%)`;
      },
      360
    );

    window.clearTimeout(cutTimer);
    newShot.style.clipPath = '';
    newShot.style.zIndex = '2';
    shotEls.forEach((shot, i) => {
      if (i !== newIdx) {
        shot.style.opacity = '0';
        shot.style.zIndex = '1';
        shot.style.clipPath = '';
      }
    });
  }

  async function runToFinish(): Promise<void> {
    if (currentStep === 'finish') return;
    syncPowerAudioVisibility('finish');
    clearLandingSpin();
    renderSummary(true);
    const startPill = pillPos;
    const slide = tab ? 0.16 * vw : 0.3125 * vw;

    lightEl.classList.add('active-panel');
    lightEl.style.clipPath = 'inset(0 0 0 100%)';

    const pillP = addTween(
      600,
      outCubic,
      (e) => {
        pillPos = startPill + (5 - startPill) * e;
        applyPillTransform();
      },
      50
    );

    const wipeP = addTween(1400, wipeEase, (e) => {
      const leftPct = (1 - e) * 100;
      lightEl.style.clipPath = `inset(0 0 0 ${leftPct}%)`;
    });

    topboxEl.style.transform = `translateX(${-slide}px)`;
    const carSlideP = addTween(1800, outCubic, (e) => {
      const x = -slide * (1 - e);
      topboxEl.style.transform = x === 0 ? '' : `translateX(${x}px)`;
    });

    const specMedia = [specColourDot, specWheelThumb, document.getElementById('specMatSwatch')!];
    specMedia.forEach((el) => {
      el.style.opacity = '0';
    });
    const mediaFadeP = addTween(
      300,
      outCubic,
      (e) => {
        specMedia.forEach((el) => {
          el.style.opacity = String(e);
        });
      },
      450
    );

    await Promise.all([pillP, wipeP, carSlideP, mediaFadeP]);
    currentStep = 'finish';
    updateDarkTabsUI('finish');
  }

  async function runBackFromFinish(targetStep: Exclude<StepId, 'finish'>): Promise<void> {
    setDarkStepImmediate(targetStep);
    const slide = tab ? 0.16 * vw : 0.3125 * vw;

    const slideTargets = [
      world,
      powerPanelEl,
      aeroPanelEl,
      tickerEl,
      wheelCardsEl,
      interiorEl,
      matCardsEl,
      sigPower,
      sigAero,
      sigColours,
      sigWheels,
      sigInterior,
    ];

    const wipeP = addTween(1400, wipeEase, (e) => {
      const rightPct = e * 100;
      lightEl.style.clipPath = `inset(0 ${rightPct}% 0 0)`;
    });

    const slideP = addTween(1800, outCubic, (e) => {
      const x = slide * (1 - e);
      const val = x === 0 ? '' : `${x}px 0`;
      slideTargets.forEach((el) => {
        el.style.translate = val;
      });
    });

    await Promise.all([wipeP, slideP]);
    lightEl.classList.remove('active-panel');
    lightEl.style.clipPath = 'inset(0 0 0 100%)';
    slideTargets.forEach((el) => {
      el.style.translate = '';
    });
  }

  async function navigateToStep(target: StepId): Promise<void> {
    if (target === currentStep) return;
    if (currentStep === 'finish' && target !== 'finish') {
      await runBackFromFinish(target);
      return;
    }
    if (target === 'finish') {
      await runToFinish();
      return;
    }

    const isFlat = (s: StepId): s is 'power' | 'aero' | 'colours' =>
      s === 'power' || s === 'aero' || s === 'colours';

    if (isFlat(currentStep) && isFlat(target)) {
      await runFlatStepTransition(currentStep, target);
      return;
    }

    if (isFlat(currentStep) && target === 'wheels') {
      await runColoursToWheels();
      return;
    }

    if (currentStep === 'wheels' && isFlat(target)) {
      await runWheelsToFlat(target);
      return;
    }

    if (currentStep === 'wheels' && target === 'interior') {
      await runWheelsToInterior();
      return;
    }

    if (currentStep === 'interior' && target === 'wheels') {
      await runInteriorToWheels(true);
      return;
    }

    if (isFlat(currentStep) && target === 'interior') {
      await runColoursToWheels();
      await runWheelsToInterior();
      return;
    }

    if (currentStep === 'interior' && isFlat(target)) {
      await runInteriorToWheels(false);
      await runWheelsToFlat(target);
    }
  }

  // Checkout Modal logic
  function updateCheckoutUI(): void {
    const total = computeTotalPrice();
    const paint = PAINTS[activePaint];
    const wheel = WHEELS[activeWheel];
    const power = POWER_MODES[activePower];
    const aero = AERO_PACKAGES[activeAero];
    const mat = MATERIALS[activeMat];

    coVinEl.textContent = `BUILD CODE // VNTR-2026-${paint.id.slice(0, 3).toUpperCase()}-W0${activeWheel + 1}-M0${activeMat + 1}`;
    coSummaryLine.textContent = `${power.name} (${power.hp} hp) · ${aero.name} · ${paint.name} · ${wheel.name} · ${mat.line1}`;

    coPayCash.classList.toggle('active', payMode === 'cash');
    coPayFin.classList.toggle('active', payMode === 'finance');
    coTermsRow.style.display = payMode === 'finance' ? 'flex' : 'none';
    coTermBtns.forEach((b) =>
      b.classList.toggle('active', Number(b.dataset.months) === financeMonths)
    );

    if (payMode === 'cash') {
      coPriceLabel.textContent = 'Total Build Price';
      coPriceAmount.textContent = formatMoney(total);
      coPriceSub.textContent = 'Includes $ 2,500 refundable build allocation deposit due today';
    } else {
      const deposit = Math.round(total * 0.15);
      const financed = total - deposit;
      const apr = 0.059 / 12;
      const monthly = Math.round(
        (financed * apr * Math.pow(1 + apr, financeMonths)) /
          (Math.pow(1 + apr, financeMonths) - 1)
      );
      coPriceLabel.textContent = `Estimated ${financeMonths}-Month Lease / Finance`;
      coPriceAmount.textContent = `${formatMoney(monthly)} / mo`;
      coPriceSub.textContent = `15% deposit (${formatMoney(deposit)}) · 5.9% APR · Total ${formatMoney(total)}`;
    }
  }

  function openCheckout(): void {
    coConfirmedBox.style.display = 'none';
    coFormEl.style.display = 'grid';
    updateCheckoutUI();
    checkoutModal.classList.add('open');
  }

  function closeCheckout(): void {
    checkoutModal.classList.remove('open');
  }

  coCloseBtn.addEventListener('click', closeCheckout);
  checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) closeCheckout();
  });

  coPayCash.addEventListener('click', () => {
    payMode = 'cash';
    updateCheckoutUI();
  });
  coPayFin.addEventListener('click', () => {
    payMode = 'finance';
    updateCheckoutUI();
  });
  coTermBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      financeMonths = Number(btn.dataset.months) || 48;
      updateCheckoutUI();
    });
  });

  coFormEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const buyer = coNameInput.value.trim().replace(/\s+/g, ' ');
    const email = coEmailInput.value.trim();
    const hub = coHubInput.value;
    coNameInput.setCustomValidity('');
    coEmailInput.setCustomValidity('');
    coHubInput.setCustomValidity('');

    if (!buyer) {
      coNameInput.setCustomValidity('Enter your name.');
      coNameInput.reportValidity();
      return;
    }

    coNameInput.value = buyer;
    coEmailInput.value = email;
    if (!coEmailInput.validity.valid || email.length > 254) {
      coEmailInput.setCustomValidity('Enter a valid email address.');
      coEmailInput.reportValidity();
      return;
    }

    if (!Array.from(coHubInput.options).some((option) => option.value === hub)) {
      coHubInput.setCustomValidity('Choose a listed delivery atelier.');
      coHubInput.reportValidity();
      return;
    }

    const total = formatMoney(computeTotalPrice());
    coConfText.textContent = `Allocated for ${buyer} (${email}) — Delivery via ${hub} Atelier. Final build total ${total}.`;
    coFormEl.style.display = 'none';
    coConfirmedBox.style.display = 'block';
  });
  coNameInput.addEventListener('input', () => coNameInput.setCustomValidity(''));
  coEmailInput.addEventListener('input', () => coEmailInput.setCustomValidity(''));
  coHubInput.addEventListener('change', () => coHubInput.setCustomValidity(''));

  // Request queue (1 running + 1 waiting)
  let running = false;
  let pendingReq: ActionRequest | null = null;
  let lastScrollStepAt = 0;
  let delayedScrollTimer: number | null = null;

  function enqueue(req: ActionRequest): void {
    if (running) {
      pendingReq = req;
      return;
    }
    void processRequest(req);
  }

  async function processRequest(req: ActionRequest): Promise<void> {
    running = true;
    try {
      if (req.type === 'step') {
        await navigateToStep(req.step);
      } else if (req.type === 'power') {
        if (currentStep === 'power') await runPowerChange(req.index);
      } else if (req.type === 'aero') {
        if (currentStep === 'aero') await runAeroChange(req.index);
      } else if (req.type === 'colour') {
        if (currentStep === 'colours') await runColourChange(req.index);
      } else if (req.type === 'wheel') {
        if (currentStep === 'wheels') await runWheelChange(req.index);
      } else if (req.type === 'mat') {
        if (currentStep === 'interior') await runMaterialChange(req.index);
      } else if (req.type === 'scroll') {
        const now = performance.now();
        const wait = 1100 - (now - lastScrollStepAt);
        if (wait > 0) {
          running = false;
          if (delayedScrollTimer) window.clearTimeout(delayedScrollTimer);
          delayedScrollTimer = window.setTimeout(() => {
            delayedScrollTimer = null;
            enqueue(req);
          }, wait);
          return;
        }
        lastScrollStepAt = now;
        if (currentStep === 'power') {
          await runPowerChange(clamp(activePower + req.dir, 0, POWER_MODES.length - 1));
        } else if (currentStep === 'aero') {
          await runAeroChange(clamp(activeAero + req.dir, 0, AERO_PACKAGES.length - 1));
        } else if (currentStep === 'colours') {
          await runColourChange(clamp(activePaint + req.dir, 0, PAINTS.length - 1));
        } else if (currentStep === 'wheels') {
          await runWheelChange(clamp(activeWheel + req.dir, 0, WHEELS.length - 1));
        } else if (currentStep === 'interior') {
          await runMaterialChange(clamp(activeMat + req.dir, 0, MATERIALS.length - 1));
        }
      }
    } finally {
      running = false;
      if (pendingReq && !destroyed) {
        const next = pendingReq;
        pendingReq = null;
        void processRequest(next);
      }
    }
  }

  // Stage Dock listeners (Power section engine/speed sound only)
  btnEngine.addEventListener('click', () => {
    if (currentStep !== 'power') return;
    const runningNow = vantaAudio.toggleEngine();
    btnEngine.classList.toggle('accent-on', runningNow);
    btnEngine.querySelector('span')!.textContent = runningNow ? 'Engine On' : 'Start';
    if (runningNow) {
      pulseRpmBurst();
    } else {
      updatePowerGauge(0);
    }
  });

  let revFlashTimer: number | null = null;
  btnRev.addEventListener('click', () => {
    if (currentStep !== 'power') return;
    const runningBefore = vantaAudio.isEngineRunning();
    vantaAudio.revEngine(POWER_MODES[activePower].rpmFactor);
    if (!runningBefore) {
      btnEngine.classList.add('accent-on');
      btnEngine.querySelector('span')!.textContent = 'Engine On';
    }
    btnRev.classList.add('rev-pulse');
    pulseRpmBurst();
    if (revFlashTimer) window.clearTimeout(revFlashTimer);
    revFlashTimer = window.setTimeout(() => {
      btnRev.classList.remove('rev-pulse');
    }, 380);
  });

  btnSound.addEventListener('click', () => {
    const nextMuted = !vantaAudio.isMuted();
    vantaAudio.setMuted(nextMuted);
    btnSound.classList.toggle('on', !nextMuted);
    btnSound.querySelector('span')!.textContent = nextMuted ? 'Muted' : 'Sound';
  });

  // Event listeners
  const onResize = () => layout();
  window.addEventListener('resize', onResize);

  const onPointerMove = (e: PointerEvent) => {
    hasPointer = true;
    pointerX = e.clientX;
    pointerY = e.clientY;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const onDarkClick = (e: MouseEvent) => {
    if (currentStep !== 'colours') return;
    const target = e.target as HTMLElement | null;
    if (!target) return;
    if (
      target.closest('header.hdr') ||
      target.closest('#ticker') ||
      target.closest('#stageDock') ||
      target.closest('button')
    ) {
      return;
    }
    const dir = e.clientX < vw / 2 ? -1 : 1;
    const next = clamp(activePaint + dir, 0, PAINTS.length - 1);
    if (next !== activePaint) enqueue({ type: 'colour', index: next });
  };
  dark.addEventListener('click', onDarkClick);

  const TAB_STEPS: StepId[] = ['colours', 'aero', 'power', 'wheels', 'interior', 'finish'];
  darkTabs.forEach((btn, idx) => {
    btn.addEventListener('click', () => enqueue({ type: 'step', step: TAB_STEPS[idx] }));
  });
  lightTabs.forEach((btn, idx) => {
    btn.addEventListener('click', () => enqueue({ type: 'step', step: TAB_STEPS[idx] }));
  });

  darkNextBtn.addEventListener('click', () => {
    const idx = STEP_ORDER.indexOf(currentStep);
    if (idx >= 0 && idx < STEP_ORDER.length - 1) {
      enqueue({ type: 'step', step: STEP_ORDER[idx + 1] });
    }
  });

  lightCheckoutBtn.addEventListener('click', openCheckout);

  pcEls.forEach((pc, i) => pc.addEventListener('click', () => enqueue({ type: 'power', index: i })));
  acEls.forEach((ac, i) => ac.addEventListener('click', () => enqueue({ type: 'aero', index: i })));
  tkEls.forEach((tk, i) => tk.addEventListener('click', () => enqueue({ type: 'colour', index: i })));
  wcEls.forEach((wc, i) => wc.addEventListener('click', () => enqueue({ type: 'wheel', index: i })));
  mcEls.forEach((mc, i) => mc.addEventListener('click', () => enqueue({ type: 'mat', index: i })));

  // Wheel gesture detection
  let lastWheelTime = 0;
  let gestureStartTime = 0;
  let lastWheelDir = 0;
  let lastWheelMag = 0;

  const onWheel = (e: WheelEvent) => {
    if (checkoutModal.classList.contains('open')) return;
    if (currentStep === 'finish') {
      if (tab) return;
      e.preventDefault();
      return;
    }
    e.preventDefault();

    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(delta) < 2) return;

    const now = performance.now();
    const dir: 1 | -1 = delta > 0 ? 1 : -1;
    const mag = Math.abs(delta);

    const isNewGesture =
      now - lastWheelTime > 180 ||
      dir !== lastWheelDir ||
      (mag >= 12 && mag >= 1.6 * lastWheelMag && now - gestureStartTime >= 250);

    lastWheelTime = now;
    lastWheelDir = dir;
    lastWheelMag = mag;

    if (isNewGesture) {
      gestureStartTime = now;
      enqueue({ type: 'scroll', dir });
    }
  };
  window.addEventListener('wheel', onWheel, { passive: false });

  // Touch swipe
  let touchStartX = 0;
  let touchStartY = 0;
  const onTouchStart = (e: TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (checkoutModal.classList.contains('open')) return;
    if (currentStep === 'finish' && tab) return;
    if (e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dy) >= 50 && Math.abs(dy) > 1.2 * Math.abs(dx)) {
      enqueue({ type: 'scroll', dir: dy < 0 ? 1 : -1 });
    }
  };
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchend', onTouchEnd, { passive: true });

  // Keyboard navigation
  const onKeyDown = (e: KeyboardEvent) => {
    if (checkoutModal.classList.contains('open')) {
      if (e.key === 'Escape') closeCheckout();
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      if (currentStep !== 'finish') {
        e.preventDefault();
        enqueue({ type: 'scroll', dir: 1 });
      }
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      if (currentStep !== 'finish') {
        e.preventDefault();
        enqueue({ type: 'scroll', dir: -1 });
      }
    } else if (e.key === 'ArrowRight') {
      if (currentStep === 'colours') {
        e.preventDefault();
        enqueue({ type: 'scroll', dir: 1 });
      }
    } else if (e.key === 'ArrowLeft') {
      if (currentStep === 'colours') {
        e.preventDefault();
        enqueue({ type: 'scroll', dir: -1 });
      }
    }
  };
  window.addEventListener('keydown', onKeyDown);

  // Main rAF loop
  let rafId = 0;
  function tick(now: number): void {
    if (destroyed) return;
    for (let i = tweens.length - 1; i >= 0; i--) {
      const tw = tweens[i];
      if (now < tw.startTime) continue;
      const raw = clamp((now - tw.startTime) / tw.dur, 0, 1);
      const eased = tw.ease(raw);
      tw.onUpdate(eased, raw);
      if (raw >= 1) {
        tweens.splice(i, 1);
        tw.onDone?.();
        tw.resolve();
      }
    }

    if (!mob) {
      const targetVis = currentStep === 'colours' && hasPointer ? 1 : 0;
      const targetAngle = pointerX < vw / 2 ? 180 : 0;
      arrowX += (pointerX + 16 - arrowX) * 0.22;
      arrowY += (pointerY + 14 - arrowY) * 0.22;
      arrowAngle += (targetAngle - arrowAngle) * 0.18;
      arrowVis += (targetVis - arrowVis) * 0.12;
      arrowEl.style.transform = `translate3d(${arrowX}px, ${arrowY}px, 0) rotate(${arrowAngle}deg)`;
      arrowEl.style.opacity = String(arrowVis * arrowGhost);
    }

    rafId = requestAnimationFrame(tick);
  }
  rafId = requestAnimationFrame(tick);

  // Asset build pipeline
  async function buildAssets(): Promise<void> {
    try {
      const lut = new Uint8ClampedArray(256);
      for (let v = 0; v < 256; v++) {
        lut[v] = clamp(Math.round(((v - 10) * 255) / 245), 0, 255);
      }

      const sideImgsPromise = Promise.all(PAINTS.map((p) => loadImage(optimizedImageUrl(p.sideUrl, 3840))));
      const wheelSheetPromise = loadImage(optimizedImageUrl(WHEEL_SHEET_URL, 2688));
      const matImgsPromise = Promise.all(MATERIALS.map((m) => loadImage(optimizedImageUrl(m.url, 2688))));
      const topImgsPromise = Promise.all(
        PAINTS.map((p, i) => {
          topImgEls[i].src = optimizedImageUrl(p.topUrl, 2000);
          return topImgEls[i].decode().catch(() => {});
        })
      );

      const [sideImgs, wheelSheet, matImgs] = await Promise.all([
        sideImgsPromise,
        wheelSheetPromise,
        matImgsPromise,
        topImgsPromise,
      ]);

      if (destroyed) return;

      assets.sideBlobs = await Promise.all(
        sideImgs.map(async (img, idx) => {
          const c = document.createElement('canvas');
          c.width = img.naturalWidth;
          c.height = img.naturalHeight;
          const ctx = c.getContext('2d')!;
          ctx.drawImage(img, 0, 0);
          const id = ctx.getImageData(0, 0, c.width, c.height);
          const d = id.data;

          // Detect nose vs tail from first side car image
          if (idx === 0) {
            let leftWhite = 0;
            let rightWhite = 0;
            const yStart = Math.round(c.height * 0.44);
            const yEnd = Math.round(c.height * 0.6);
            for (let y = yStart; y < yEnd; y += 6) {
              for (let x = Math.round(c.width * 0.06); x < Math.round(c.width * 0.18); x += 6) {
                const p = (y * c.width + x) * 4;
                leftWhite += Math.min(d[p], d[p + 1], d[p + 2]);
              }
              for (let x = Math.round(c.width * 0.82); x < Math.round(c.width * 0.94); x += 6) {
                const p = (y * c.width + x) * 4;
                rightWhite += Math.min(d[p], d[p + 1], d[p + 2]);
              }
            }
            noseOnLeft = leftWhite >= rightWhite;
            positionAeroFlow();
          }

          for (let i = 0; i < d.length; i += 4) {
            d[i] = lut[d[i]];
            d[i + 1] = lut[d[i + 1]];
            d[i + 2] = lut[d[i + 2]];
          }
          ctx.putImageData(id, 0, 0);
          const url = await canvasToBlobUrl(c, 'image/jpeg', 0.92);
          createdBlobs.push(url);
          return url;
        })
      );

      const sheetScale = wheelSheet.naturalWidth / 2688;
      const sheetCanvas = document.createElement('canvas');
      sheetCanvas.width = wheelSheet.naturalWidth;
      sheetCanvas.height = wheelSheet.naturalHeight;
      const sheetCtx = sheetCanvas.getContext('2d')!;
      sheetCtx.drawImage(wheelSheet, 0, 0);

      for (let wi = 0; wi < WHEELS.length; wi++) {
        const [rawHx, rawHy] = WHEELS[wi].hub;
        const hx = Math.round(rawHx * sheetScale);
        const hy = Math.round(rawHy * sheetScale);

        const size = 680;
        const half = 340;
        const srcCanvas = document.createElement('canvas');
        srcCanvas.width = size;
        srcCanvas.height = size;
        const srcCtx = srcCanvas.getContext('2d')!;
        srcCtx.drawImage(
          sheetCanvas,
          Math.round(hx - half * sheetScale),
          Math.round(hy - half * sheetScale),
          Math.round(size * sheetScale),
          Math.round(size * sheetScale),
          0,
          0,
          size,
          size
        );
        const srcData = srcCtx.getImageData(0, 0, size, size);
        const sd = srcData.data;

        const redness = new Float32Array(size * size);
        for (let i = 0, p = 0; i < redness.length; i++, p += 4) {
          const r = sd[p];
          const g = sd[p + 1];
          const b = sd[p + 2];
          redness[i] = clamp((r - 1.5 * Math.max(g, b) - 25) / 40, 0, 1);
        }

        const grown = new Float32Array(size * size);
        for (let y = 0; y < size; y++) {
          for (let x = 0; x < size; x++) {
            let m = 0;
            const yMin = Math.max(0, y - 3);
            const yMax = Math.min(size - 1, y + 3);
            const xMin = Math.max(0, x - 3);
            const xMax = Math.min(size - 1, x + 3);
            for (let ny = yMin; ny <= yMax; ny++) {
              const dy = Math.abs(ny - y);
              const row = ny * size;
              for (let nx = xMin; nx <= xMax; nx++) {
                const dx = Math.abs(nx - x);
                const w = 1 - 0.12 * (dx > dy ? dx : dy);
                const val = redness[row + nx] * w;
                if (val > m) m = val;
              }
            }
            grown[y * size + x] = m;
          }
        }

        const rimImgData = srcCtx.createImageData(size, size);
        const calImgData = srcCtx.createImageData(size, size);
        const rd = rimImgData.data;
        const cd = calImgData.data;

        for (let y = 0; y < size; y++) {
          const dy = y - half;
          for (let x = 0; x < size; x++) {
            const dx = x - half;
            const idx = y * size + x;
            const p = idx * 4;
            const dist = Math.hypot(dx, dy);
            const roundA = clamp((330 - dist) / 6, 0, 1);
            const g = grown[idx];
            const r = sd[p];
            const gr = sd[p + 1];
            const b = sd[p + 2];

            rd[p] = Math.round(r * (1 - g) + 34 * g);
            rd[p + 1] = Math.round(gr * (1 - g) + 33 * g);
            rd[p + 2] = Math.round(b * (1 - g) + 34 * g);
            rd[p + 3] = Math.round(255 * roundA);

            cd[p] = r;
            cd[p + 1] = gr;
            cd[p + 2] = b;
            cd[p + 3] = Math.round(255 * roundA * g);
          }
        }

        const rimCanvas = document.createElement('canvas');
        rimCanvas.width = size;
        rimCanvas.height = size;
        rimCanvas.getContext('2d')!.putImageData(rimImgData, 0, 0);

        const calCanvas = document.createElement('canvas');
        calCanvas.width = size;
        calCanvas.height = size;
        calCanvas.getContext('2d')!.putImageData(calImgData, 0, 0);

        const tSize = 780;
        const tHalf = 390;
        const tSrc = document.createElement('canvas');
        tSrc.width = tSize;
        tSrc.height = tSize;
        const tSrcCtx = tSrc.getContext('2d')!;
        tSrcCtx.drawImage(
          sheetCanvas,
          Math.round(hx - tHalf * sheetScale),
          Math.round(hy - tHalf * sheetScale),
          Math.round(tSize * sheetScale),
          Math.round(tSize * sheetScale),
          0,
          0,
          tSize,
          tSize
        );
        const tData = tSrcCtx.getImageData(0, 0, tSize, tSize);
        const td = tData.data;
        for (let y = 0; y < tSize; y++) {
          const dy = y - tHalf;
          for (let x = 0; x < tSize; x++) {
            const dx = x - tHalf;
            const p = (y * tSize + x) * 4;
            const a = clamp((382 - Math.hypot(dx, dy)) / 4, 0, 1);
            td[p + 3] = Math.round(255 * a);
          }
        }
        tSrcCtx.putImageData(tData, 0, 0);

        const tOut = document.createElement('canvas');
        tOut.width = 300;
        tOut.height = 300;
        const tOutCtx = tOut.getContext('2d')!;
        tOutCtx.imageSmoothingEnabled = true;
        tOutCtx.imageSmoothingQuality = 'high';
        tOutCtx.drawImage(tSrc, 0, 0, 300, 300);

        const [rimUrl, calUrl, thumbUrl] = await Promise.all([
          canvasToBlobUrl(rimCanvas, 'image/webp', 0.9),
          canvasToBlobUrl(calCanvas, 'image/webp', 0.9),
          canvasToBlobUrl(tOut, 'image/webp', 0.9),
        ]);
        createdBlobs.push(rimUrl, calUrl, thumbUrl);
        assets.wheelRims.push(rimUrl);
        assets.wheelCals.push(calUrl);
        assets.wheelThumbs.push(thumbUrl);
      }

      assets.matSwatches = await Promise.all(
        matImgs.map(async (img) => {
          const sc = img.naturalWidth / 2688;
          const c = document.createElement('canvas');
          c.width = 240;
          c.height = 240;
          const ctx = c.getContext('2d')!;
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 380 * sc, 560 * sc, 700 * sc, 700 * sc, 0, 0, 240, 240);
          const url = await canvasToBlobUrl(c, 'image/webp', 0.9);
          createdBlobs.push(url);
          return url;
        })
      );

      if (destroyed) return;

      const decodeJobs: Promise<void>[] = [];

      sideImgEls.forEach((img, i) => {
        img.src = assets.sideBlobs[i];
        decodeJobs.push(img.decode().catch(() => {}));
      });

      slotEls.forEach((slot) => {
        for (let wi = 0; wi < WHEELS.length; wi++) {
          const rim = slot.querySelector<HTMLImageElement>(`.rs[data-w="${wi}"] .rim`);
          const cal = slot.querySelector<HTMLImageElement>(`.rs[data-w="${wi}"] .cal`);
          if (rim) {
            rim.src = assets.wheelRims[wi];
            decodeJobs.push(rim.decode().catch(() => {}));
          }
          if (cal) {
            cal.src = assets.wheelCals[wi];
            decodeJobs.push(cal.decode().catch(() => {}));
          }
        }
      });

      wcEls.forEach((wc, i) => {
        const thumb = wc.querySelector<HTMLImageElement>('.wc-thumb');
        if (thumb) {
          thumb.src = assets.wheelThumbs[i];
          decodeJobs.push(thumb.decode().catch(() => {}));
        }
      });

      shotEls.forEach((shot, i) => {
        const img = shot.querySelector<HTMLImageElement>('img');
        if (img) {
          img.src = optimizedImageUrl(MATERIALS[i].url, 2688);
          decodeJobs.push(img.decode().catch(() => {}));
        }
      });

      mcEls.forEach((mc, i) => {
        const swL = mc.querySelector<HTMLElement>('.mc-swatch-l');
        const swR = mc.querySelector<HTMLElement>('.mc-swatch-r');
        const bg = `url(${assets.matSwatches[i]})`;
        if (swL) swL.style.backgroundImage = bg;
        if (swR) swR.style.backgroundImage = bg;
      });

      await Promise.all([document.fonts.ready, ...decodeJobs]);
    } catch (err) {
      console.error('Asset initialization error:', err);
    } finally {
      if (!destroyed) {
        syncSignatureColors(0);
        positionAeroFlow();
        updatePowerCardsHighlight();
        updateAeroCardsHighlight();
        updateWheelCardsHighlight();
        updateMatCardsHighlight();
        updatePowerGauge(1100);
        updateAeroTelemetry();
        updateTotalPrice(false);
        setDarkStepImmediate('colours');
        renderSummary(false);
        layout();
        app.classList.add('ready');
      }
    }
  }

  layout();
  void buildAssets();

  return () => {
    destroyed = true;
    cancelAnimationFrame(rafId);
    if (landingSpinTimer) window.clearTimeout(landingSpinTimer);
    if (delayedScrollTimer) window.clearTimeout(delayedScrollTimer);
    if (revFlashTimer) window.clearTimeout(revFlashTimer);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('pointermove', onPointerMove);
    dark.removeEventListener('click', onDarkClick);
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('touchstart', onTouchStart);
    window.removeEventListener('touchend', onTouchEnd);
    window.removeEventListener('keydown', onKeyDown);
    vantaAudio.dispose();
    createdBlobs.forEach((u) => URL.revokeObjectURL(u));
  };
}
