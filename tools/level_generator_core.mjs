// Determinisztikus 200 pályás generátor és validátor motor a Lufi-Emelő játékhoz
// Használható Node.js-ből (tools/generate_levels.mjs) és böngészőből / ES modulként is.

export const WORLD_W = 450;
export const WORLD_H = 740;
export const PLAYER_R = 18;
export const BALLOON_R = 22;
export const SEED = 20261231;
export const TOTAL_LEVELS = 200;

export const TIERS = [
  { id: 1, name: 'Bemelegítés', range: [1, 40] },
  { id: 2, name: 'Szélcsatornák', range: [41, 80] },
  { id: 3, name: 'Ládás tüskefedés', range: [81, 120] },
  { id: 4, name: 'Kapcsoló + kapu', range: [121, 160] },
  { id: 5, name: 'Szűkebb labirintusok', range: [161, 200] }
];

// Az eredeti 4 kézzel tervezett pálya változatlan geometriával
export const HANDCRAFTED_LEVELS = [
  {
    id: 1,
    tier: 1,
    tierName: 'Bemelegítés',
    name: 'Első Felszállás',
    hint: 'A 2 lufi felemel! A jobb oldalon koppints 1 lufira, hogy a célba süllyedj.',
    start: { x: 92, y: 650 },
    goal: { x: 380, y: 425, r: 46 },
    platforms: [
      { x: 295, y: 525, w: 155, h: 20 }
    ],
    ramps: [
      { x1: 6, y1: 390, x2: 235, y2: 245, r: 10 }
    ],
    winds: [
      { x: 185, y: 45, w: 255, h: 245, fx: 175, fy: 0 }
    ],
    spikes: [
      { x: 245, y: 0, w: 205, h: 26, dir: 'down' }
    ],
    spares: [],
    crates: [],
    switches: [],
    gates: []
  },
  {
    id: 2,
    tier: 1,
    tierName: 'Bemelegítés',
    name: 'Szélcsatorna',
    hint: 'Pukkassz ki 1 lufit a süllyedéshez, majd kapd el a zöld tartalék lufit!',
    start: { x: 95, y: 340 },
    goal: { x: 345, y: 135, r: 46 },
    platforms: [
      { x: 210, y: 0, w: 24, h: 485 }
    ],
    ramps: [
      { x1: 446, y1: 395, x2: 360, y2: 335, r: 9 }
    ],
    winds: [
      { x: 10, y: 505, w: 385, h: 225, fx: 265, fy: 0 }
    ],
    spikes: [
      { x: 234, y: 0, w: 48, h: 24, dir: 'down' }
    ],
    spares: [
      { x: 392, y: 688, r: 38 }
    ],
    crates: [],
    switches: [],
    gates: []
  },
  {
    id: 3,
    tier: 1,
    tierName: 'Bemelegítés',
    name: 'Híd a tüskék felett',
    hint: 'Pukkasszd ki az arany lufit, hogy a láda befedje a tüskéket!',
    start: { x: 74, y: 295 },
    goal: { x: 382, y: 135, r: 46 },
    platforms: [
      { x: 145, y: 0, w: 22, h: 495 }
    ],
    ramps: [
      { x1: 112, y1: 736, x2: 176, y2: 694, r: 8 }
    ],
    winds: [
      { x: 8, y: 508, w: 385, h: 222, fx: 275, fy: 0 }
    ],
    spikes: [
      { x: 174, y: 714, w: 132, h: 26, dir: 'up', coverable: true }
    ],
    spares: [
      { x: 394, y: 668, r: 38 }
    ],
    crates: [
      {
        x: 174, y: 350, w: 132, h: 24,
        stopY: 690,
        balloonOffset: { x: 66, y: -64 },
        coversSpikes: true
      }
    ],
    switches: [],
    gates: []
  },
  {
    id: 4,
    tier: 1,
    tierName: 'Bemelegítés',
    name: 'Kapcsoló és Szél',
    hint: 'Pukkasszd ki az arany lufit a kapu nyitásához, és kerüld el a középső tüskéket!',
    start: { x: 72, y: 462 },
    goal: { x: 386, y: 120, r: 46 },
    platforms: [
      { x: 0, y: 0, w: 162, h: 74 },
      { x: 0, y: 495, w: 140, h: 18 },
      { x: 140, y: 235, w: 22, h: 505 },
      { x: 300, y: 0, w: 22, h: 510 }
    ],
    ramps: [],
    winds: [
      { x: 10, y: 74, w: 275, h: 160, fx: 260, fy: 0 },
      { x: 162, y: 525, w: 255, h: 205, fx: 270, fy: 0 }
    ],
    spikes: [
      { x: 174, y: 0, w: 118, h: 26, dir: 'down' }
    ],
    spares: [
      { x: 392, y: 684, r: 38 }
    ],
    crates: [
      {
        x: 38, y: 604, w: 64, h: 34,
        stopY: 694,
        balloonOffset: { x: 32, y: -56 },
        isWeight: true
      }
    ],
    switches: [
      { id: 'sw1', x: 32, y: 724, w: 76, h: 16, gateId: 'g1' }
    ],
    gates: [
      { id: 'g1', x: 322, y: 236, w: 128, h: 22 }
    ]
  }
];

// =============================================================================
// DETERMINISZTIKUS PRNG (Mulberry32)
// =============================================================================
export function createRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randInt(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

// =============================================================================
// PÁLYA TÜKRÖZÉS (bal-jobb variációk tiszta geometriával)
// =============================================================================
function mirrorLevel(level) {
  const mx = (x) => Math.round(WORLD_W - x);
  const mirrorRect = (r) => ({ ...r, x: Math.round(WORLD_W - (r.x + r.w)) });

  return {
    ...level,
    start: { x: mx(level.start.x), y: level.start.y },
    goal: { ...level.goal, x: mx(level.goal.x) },
    platforms: level.platforms.map(mirrorRect),
    ramps: level.ramps.map((r) => ({
      x1: mx(r.x1),
      y1: r.y1,
      x2: mx(r.x2),
      y2: r.y2,
      r: r.r
    })),
    winds: level.winds.map((w) => ({
      ...mirrorRect(w),
      fx: -w.fx,
      fy: w.fy
    })),
    spikes: level.spikes.map(mirrorRect),
    spares: level.spares.map((s) => ({ ...s, x: mx(s.x) })),
    crates: level.crates.map((c) => ({
      ...mirrorRect(c),
      balloonOffset: {
        x: Math.round(c.w - c.balloonOffset.x),
        y: c.balloonOffset.y
      }
    })),
    switches: level.switches.map(mirrorRect),
    gates: level.gates.map(mirrorRect)
  };
}

// =============================================================================
// SÁV 1: BEMELEGÍTÉS (5–40) — Rámpás terelés, finom szél, célzott süllyedés
// =============================================================================
const NAMES_T1 = [
  'Szellős Kanyar', 'Felhőcsúszda', 'Lágy Süllyedés', 'Égi Terelő',
  'Kettős Rámpa', 'Napos Emelkedés', 'Lufi-Sikítás', 'Felső Áramlat',
  'Békés Repülés', 'Magas Kanyar', 'Szivárvány Hágó', 'Könnyű Landolás'
];

function genTier1(id, rng) {
  const variant = id % 3;
  const mirror = rng() < 0.5;
  const name = `${pick(rng, NAMES_T1)} #${id - 4}`;
  const goalR = randInt(rng, 43, 46);

  let lvl;
  if (variant === 0) {
    // Egyszerű terelőrámpa + felső szél + alsó célzóna
    const startX = randInt(rng, 72, 118);
    const startY = randInt(rng, 610, 665);
    const rampY1 = randInt(rng, 375, 430);
    const rampX2 = randInt(rng, 215, 255);
    const rampY2 = rampY1 - randInt(rng, 125, 165);
    const goalX = randInt(rng, 345, 385);
    const goalY = randInt(rng, 395, 485);
    const shelfY = Math.min(680, goalY + randInt(rng, 92, 120));
    const windFx = randInt(rng, 165, 215);

    lvl = {
      id,
      tier: 1,
      tierName: 'Bemelegítés',
      name,
      hint: 'Engedd, hogy a rámpa áttoljon a túloldalra, majd pukkassz ki 1 lufit a landoláshoz!',
      start: { x: startX, y: startY },
      goal: { x: goalX, y: goalY, r: goalR },
      platforms: [
        { x: 285, y: shelfY, w: 165, h: 20 }
      ],
      ramps: [
        { x1: 6, y1: rampY1, x2: rampX2, y2: rampY2, r: 10 }
      ],
      winds: [
        { x: rampX2 - 45, y: 42, w: WORLD_W - (rampX2 - 45) - 10, h: Math.max(150, rampY2 + 30), fx: windFx, fy: 0 }
      ],
      spikes: [
        { x: rampX2 + 12, y: 0, w: WORLD_W - (rampX2 + 12), h: 26, dir: 'down' }
      ],
      spares: [],
      crates: [],
      switches: [],
      gates: []
    };
  } else if (variant === 1) {
    // Kettős rámpa (cikk-cakk emelkedés) -> süllyedés a célba
    const startX = randInt(rng, 75, 115);
    const startY = randInt(rng, 635, 675);
    const goalX = randInt(rng, 348, 385);
    const goalY = randInt(rng, 445, 520);
    const shelfY = Math.min(680, goalY + 102);

    lvl = {
      id,
      tier: 1,
      tierName: 'Bemelegítés',
      name,
      hint: 'A terelőlapok felvezetnek a felső szélbe — ott pukkassz ki 1 lufit!',
      start: { x: startX, y: startY },
      goal: { x: goalX, y: goalY, r: goalR },
      platforms: [
        { x: 285, y: shelfY, w: 165, h: 20 }
      ],
      ramps: [
        { x1: 8, y1: randInt(rng, 470, 505), x2: randInt(rng, 185, 215), y2: randInt(rng, 385, 415), r: 9 },
        { x1: randInt(rng, 130, 155), y1: randInt(rng, 290, 315), x2: randInt(rng, 260, 285), y2: randInt(rng, 195, 225), r: 9 }
      ],
      winds: [
        { x: 195, y: 40, w: 245, h: 190, fx: randInt(rng, 175, 225), fy: 0 }
      ],
      spikes: [
        { x: 265, y: 0, w: 185, h: 26, dir: 'down' }
      ],
      spares: [],
      crates: [],
      switches: [],
      gates: []
    };
  } else {
    // Középső rövid oszlop fölötti átkelés széllel -> landolás a túloldali célzónába
    const wallX = randInt(rng, 200, 232);
    const wallTop = randInt(rng, 250, 315);
    const startX = randInt(rng, 75, wallX - 68);
    const startY = randInt(rng, 580, 650);
    const goalX = randInt(rng, wallX + 95, 388);
    const goalY = randInt(rng, 440, 540);
    const shelfY = Math.min(690, goalY + 100);

    lvl = {
      id,
      tier: 1,
      tierName: 'Bemelegítés',
      name,
      hint: 'Repülj át a fal felett a széllel, majd 1 lufi kipukkasztásával ereszkedj a célba!',
      start: { x: startX, y: startY },
      goal: { x: goalX, y: goalY, r: goalR },
      platforms: [
        { x: wallX, y: wallTop, w: 22, h: WORLD_H - wallTop },
        { x: wallX + 55, y: shelfY, w: WORLD_W - (wallX + 55), h: 20 }
      ],
      ramps: [],
      winds: [
        { x: 15, y: 55, w: WORLD_W - 30, h: wallTop - 65, fx: randInt(rng, 185, 235), fy: 0 }
      ],
      spikes: [
        { x: wallX + 22, y: 0, w: WORLD_W - (wallX + 22), h: 26, dir: 'down' }
      ],
      spares: [],
      crates: [],
      switches: [],
      gates: []
    };
  }

  return mirror ? mirrorLevel(lvl) : lvl;
}

// =============================================================================
// SÁV 2: SZÉLCSATORNÁK (41–80) — Süllyedés, alagút, tartalék lufi, S-kanyar
// =============================================================================
const NAMES_T2 = [
  'Passzátszél', 'Alagút-Áramlat', 'Légörvény', 'Kettős Szélcsatorna',
  'Zöld Mentőöv', 'Felszálló Ág', 'Fuvallat-Járat', 'Szelek Útja',
  'Mély Légáram', 'Keresztszél', 'Völgyi Sürgősség', 'Felhőlift'
];

function genTier2(id, rng) {
  const variant = id % 3;
  const mirror = rng() < 0.5;
  const name = `${pick(rng, NAMES_T2)} #${id - 40}`;
  const goalR = randInt(rng, 42, 45);

  let lvl;
  if (variant === 0) {
    // Klasszikus függő fal + alsó szél + zöld tartalék lufi + felszállás rámpával
    const wallX = randInt(rng, 190, 230);
    const wallH = randInt(rng, 465, 515);
    const startX = randInt(rng, 72, wallX - 65);
    const startY = randInt(rng, 250, 390);
    const spareX = randInt(rng, 378, 402);
    const spareY = randInt(rng, 668, 692);
    const goalX = randInt(rng, wallX + 95, 385);
    const goalY = randInt(rng, 118, 175);
    const rampY1 = randInt(rng, 365, 430);

    lvl = {
      id,
      tier: 2,
      tierName: 'Szélcsatornák',
      name,
      hint: 'Pukkassz ki 1 lufit az alsó szélcsatornához, kapd el a zöld lufit és szállj a célba!',
      start: { x: startX, y: startY },
      goal: { x: goalX, y: goalY, r: goalR },
      platforms: [
        { x: wallX, y: 0, w: 22, h: wallH }
      ],
      ramps: [
        { x1: 446, y1: rampY1, x2: Math.max(wallX + 115, 355), y2: rampY1 - randInt(rng, 52, 72), r: 9 }
      ],
      winds: [
        { x: 10, y: wallH + 14, w: 390, h: WORLD_H - (wallH + 24), fx: randInt(rng, 245, 295), fy: 0 }
      ],
      spikes: [
        { x: wallX + 22, y: 0, w: randInt(rng, 42, 62), h: 24, dir: 'down' }
      ],
      spares: [
        { x: spareX, y: spareY, r: 38 }
      ],
      crates: [],
      switches: [],
      gates: []
    };
  } else if (variant === 1) {
    // 3-aknás S-kanyar: fel balra -> felső szél -> le középen -> alsó szél + tartalék lufi -> fel jobbra
    const w1X = randInt(rng, 136, 152);
    const w2X = randInt(rng, 292, 308);
    const w1Top = randInt(rng, 225, 260);
    const w2H = randInt(rng, 480, 515);
    const startX = randInt(rng, 64, w1X - 52);
    const startY = randInt(rng, 575, 650);
    const goalX = randInt(rng, w2X + 74, 396);
    const goalY = randInt(rng, 118, 165);

    lvl = {
      id,
      tier: 2,
      tierName: 'Szélcsatornák',
      name,
      hint: 'A felső szél átvisz középre: pukkassz ki 1 lufit a tüskék előtt, lent pedig kapd el a zöld lufit!',
      start: { x: startX, y: startY },
      goal: { x: goalX, y: goalY, r: goalR },
      platforms: [
        { x: 0, y: 0, w: w1X + 22, h: 72 },
        { x: w1X, y: w1Top, w: 22, h: WORLD_H - w1Top },
        { x: w2X, y: 0, w: 22, h: w2H }
      ],
      ramps: [],
      winds: [
        { x: 10, y: 74, w: w2X - 24, h: w1Top - 80, fx: randInt(rng, 245, 285), fy: 0 },
        { x: w1X + 22, y: w2H + 12, w: WORLD_W - (w1X + 22) - 24, h: WORLD_H - (w2H + 22), fx: randInt(rng, 255, 295), fy: 0 }
      ],
      spikes: [
        { x: w1X + 32, y: 0, w: Math.max(60, w2X - w1X - 42), h: 25, dir: 'down' }
      ],
      spares: [
        { x: 394, y: 684, r: 38 }
      ],
      crates: [],
      switches: [],
      gates: []
    };
  } else {
    // Emelő légáramlat (függőleges feláramlás + vízszintes szél) 1 lufis lebegéssel is segítve
    const wallX = randInt(rng, 185, 220);
    const wallH = randInt(rng, 455, 500);
    const startX = randInt(rng, 72, wallX - 64);
    const startY = randInt(rng, 240, 360);
    const goalX = randInt(rng, wallX + 100, 386);
    const goalY = randInt(rng, 120, 175);

    lvl = {
      id,
      tier: 2,
      tierName: 'Szélcsatornák',
      name,
      hint: 'Süllyedj az alsó szélcsatornába, vedd fel a tartalék lufit és használd a felszálló légáramot!',
      start: { x: startX, y: startY },
      goal: { x: goalX, y: goalY, r: goalR },
      platforms: [
        { x: wallX, y: 0, w: 22, h: wallH }
      ],
      ramps: [
        { x1: wallX + 26, y1: 310, x2: wallX + 90, y2: 265, r: 8 }
      ],
      winds: [
        { x: 12, y: wallH + 15, w: 380, h: WORLD_H - (wallH + 25), fx: randInt(rng, 250, 290), fy: 0 },
        { x: wallX + 95, y: 205, w: WORLD_W - (wallX + 105), h: 250, fx: 0, fy: -randInt(rng, 110, 160) }
      ],
      spikes: [
        { x: wallX + 22, y: 0, w: 46, h: 24, dir: 'down' }
      ],
      spares: [
        { x: 392, y: 682, r: 38 }
      ],
      crates: [],
      switches: [],
      gates: []
    };
  }

  return mirror ? mirrorLevel(lvl) : lvl;
}

// =============================================================================
// SÁV 3: LÁDÁS TÜSKEFEDÉS (81–120) — Arany lufis hidak 1 vagy 2 tüskesor felett
// =============================================================================
const NAMES_T3 = [
  'Arany Híd', 'Tüskefedő', 'Láda-Átkelő', 'Kettős Hídverés',
  'Súlyos Megoldás', 'Biztonságos Padló', 'Fapalló Felülről', 'Tüske-Csapda',
  'Arany Szállítmány', 'Függő Palló', 'Kettős Tüskesor', 'Hídmester'
];

function genTier3(id, rng) {
  const variant = id % 3;
  const mirror = rng() < 0.5;
  const name = `${pick(rng, NAMES_T3)} #${id - 80}`;
  const goalR = randInt(rng, 41, 45);

  let lvl;
  if (variant === 0) {
    // Egy ládás tüskefedés az alsó alagútban
    const wallX = randInt(rng, 138, 160);
    const wallH = randInt(rng, 470, 505);
    const spikeX = wallX + 30;
    const spikeW = randInt(rng, 116, 136);
    const crateH = 24;
    const crateStartY = randInt(rng, 285, 395);
    const spikeY = WORLD_H - 26; // 714
    const stopY = spikeY - crateH; // 690
    const startX = randInt(rng, 64, wallX - 54);
    const startY = randInt(rng, 250, 355);
    const goalX = randInt(rng, Math.max(350, spikeX + spikeW + 45), 392);
    const goalY = randInt(rng, 115, 165);

    lvl = {
      id,
      tier: 3,
      tierName: 'Ládás tüskefedés',
      name,
      hint: 'Pukkasszd ki az arany lufit, hogy a láda befedje a tüskéket, majd süllyedj a szélbe!',
      start: { x: startX, y: startY },
      goal: { x: goalX, y: goalY, r: goalR },
      platforms: [
        { x: wallX, y: 0, w: 22, h: wallH }
      ],
      ramps: [
        { x1: Math.max(85, spikeX - 64), y1: 736, x2: spikeX + 2, y2: stopY + 4, r: 8 }
      ],
      winds: [
        { x: 10, y: wallH + 14, w: 385, h: WORLD_H - (wallH + 24), fx: randInt(rng, 260, 300), fy: 0 }
      ],
      spikes: [
        { x: spikeX, y: spikeY, w: spikeW, h: 26, dir: 'up', coverable: true }
      ],
      spares: [
        { x: 394, y: 668, r: 38 }
      ],
      crates: [
        {
          x: spikeX,
          y: crateStartY,
          w: spikeW,
          h: crateH,
          stopY,
          balloonOffset: { x: Math.round(spikeW * 0.5), y: -62 },
          coversSpikes: true
        }
      ],
      switches: [],
      gates: []
    };
  } else if (variant === 1) {
    // Kettős ládás tüskefedés: két egymás melletti tüskesor + két arany lufis láda!
    const wallX = 124;
    const wallH = randInt(rng, 475, 505);
    const spikeY = WORLD_H - 26;
    const crateH = 24;
    const stopY = spikeY - crateH;
    const s1X = 156;
    const s1W = 86;
    const s2X = 250;
    const s2W = 86;
    const c1Y = randInt(rng, 280, 360);
    const c2Y = randInt(rng, 370, 445);

    lvl = {
      id,
      tier: 3,
      tierName: 'Ládás tüskefedés',
      name,
      hint: 'Mindkét arany lufit pukkasszd ki, hogy teljes híd épüljön a tüskék felett!',
      start: { x: 62, y: randInt(rng, 260, 345) },
      goal: { x: 390, y: randInt(rng, 118, 165), r: goalR },
      platforms: [
        { x: wallX, y: 0, w: 20, h: wallH }
      ],
      ramps: [
        { x1: 96, y1: 736, x2: s1X + 2, y2: stopY + 4, r: 8 }
      ],
      winds: [
        { x: 10, y: wallH + 12, w: 390, h: WORLD_H - (wallH + 22), fx: randInt(rng, 270, 305), fy: 0 }
      ],
      spikes: [
        { x: s1X, y: spikeY, w: s1W, h: 26, dir: 'up', coverable: true },
        { x: s2X, y: spikeY, w: s2W, h: 26, dir: 'up', coverable: true }
      ],
      spares: [
        { x: 396, y: 668, r: 38 }
      ],
      crates: [
        {
          x: s1X, y: c1Y, w: s1W, h: crateH, stopY,
          balloonOffset: { x: Math.round(s1W * 0.5), y: -60 },
          coversSpikes: true
        },
        {
          x: s2X, y: c2Y, w: s2W, h: crateH, stopY,
          balloonOffset: { x: Math.round(s2W * 0.5), y: -60 },
          coversSpikes: true
        }
      ],
      switches: [],
      gates: []
    };
  } else {
    // 3-aknás S-pálya tüskefedéssel a középső-jobb átjáróban
    const w1X = 136;
    const w1Top = randInt(rng, 230, 260);
    const spikeY = WORLD_H - 26;
    const crateH = 24;
    const stopY = spikeY - crateH;
    const spikeX = 212;
    const spikeW = 114;
    const crateY = randInt(rng, 320, 410);

    lvl = {
      id,
      tier: 3,
      tierName: 'Ládás tüskefedés',
      name,
      hint: 'Repülj át a bal fal felett, fedd le a tüskéket az arany lufival, és szerezd meg a zöld lufit!',
      start: { x: 68, y: randInt(rng, 580, 645) },
      goal: { x: 388, y: randInt(rng, 120, 165), r: goalR },
      platforms: [
        { x: 0, y: 0, w: w1X + 22, h: 72 },
        { x: w1X, y: w1Top, w: 22, h: WORLD_H - w1Top }
      ],
      ramps: [
        { x1: 162, y1: 736, x2: spikeX + 2, y2: stopY + 4, r: 8 }
      ],
      winds: [
        { x: 10, y: 74, w: 255, h: w1Top - 80, fx: randInt(rng, 245, 285), fy: 0 },
        { x: w1X + 22, y: 515, w: 255, h: 215, fx: randInt(rng, 265, 300), fy: 0 }
      ],
      spikes: [
        { x: 170, y: 0, w: 120, h: 25, dir: 'down' },
        { x: spikeX, y: spikeY, w: spikeW, h: 26, dir: 'up', coverable: true }
      ],
      spares: [
        { x: 394, y: 668, r: 38 }
      ],
      crates: [
        {
          x: spikeX, y: crateY, w: spikeW, h: crateH, stopY,
          balloonOffset: { x: Math.round(spikeW * 0.5), y: -62 },
          coversSpikes: true
        }
      ],
      switches: [],
      gates: []
    };
  }

  return mirror ? mirrorLevel(lvl) : lvl;
}

// =============================================================================
// SÁV 4: KAPCSOLÓ + KAPU (121–160) — Nehezékek, kapunyitás, kombinált rejtvények
// =============================================================================
const NAMES_T4 = [
  'Vörös Zsilip', 'Kapcsolókamra', 'Kettős Zár', 'Kapuőr',
  'Súly és Híd', 'Légzsilip', 'Nehezék-Taktika', 'Zárt Égbolt',
  'Nyomógomb-Kulcs', 'Vörös Sorompó', 'Időzített Nyitás', 'Kapu-Kombináció'
];

function genTier4(id, rng) {
  const variant = id % 3;
  const mirror = rng() < 0.5;
  const name = `${pick(rng, NAMES_T4)} #${id - 120}`;
  const goalR = randInt(rng, 40, 44);

  let lvl;
  if (variant === 0) {
    // 3-aknás kapcsoló + kapu (változó kapumagassággal és légárammal)
    const w1X = randInt(rng, 136, 148);
    const w2X = randInt(rng, 296, 308);
    const gateY = randInt(rng, 215, 310);
    const crateY = randInt(rng, 588, 622);
    const goalY = Math.min(gateY - 96, randInt(rng, 108, 145));

    lvl = {
      id,
      tier: 4,
      tierName: 'Kapcsoló + kapu',
      name,
      hint: 'Ejtsd a nehezéket a piros kapcsolóra a kapu nyitásához, és kerüld el a középső tüskéket!',
      start: { x: 70, y: 460 },
      goal: { x: Math.round((w2X + 22 + WORLD_W) * 0.5), y: goalY, r: goalR },
      platforms: [
        { x: 0, y: 0, w: w1X + 22, h: 74 },
        { x: 0, y: 495, w: w1X, h: 18 },
        { x: w1X, y: 235, w: 22, h: WORLD_H - 235 },
        { x: w2X, y: 0, w: 22, h: 510 }
      ],
      ramps: [],
      winds: [
        { x: 10, y: 74, w: w2X - 24, h: 158, fx: randInt(rng, 250, 290), fy: 0 },
        { x: w1X + 22, y: 525, w: WORLD_W - (w1X + 22) - 26, h: 205, fx: randInt(rng, 260, 300), fy: 0 }
      ],
      spikes: [
        { x: w1X + 30, y: 0, w: w2X - w1X - 38, h: 26, dir: 'down' }
      ],
      spares: [
        { x: 394, y: 684, r: 38 }
      ],
      crates: [
        {
          x: 36, y: crateY, w: 64, h: 34,
          stopY: 694,
          balloonOffset: { x: 32, y: -56 },
          isWeight: true
        }
      ],
      switches: [
        { id: 'sw1', x: 30, y: 724, w: 76, h: 16, gateId: 'g1' }
      ],
      gates: [
        { id: 'g1', x: w2X + 22, y: gateY, w: WORLD_W - (w2X + 22), h: 22 }
      ]
    };
  } else if (variant === 1) {
    // KOMBINÁLT: Kapcsoló + Kapu ÉS Ládás Tüskefedés egyszerre!
    const w1X = 136;
    const w2X = 312;
    const spikeY = WORLD_H - 26;
    const bridgeH = 24;
    const bridgeStopY = spikeY - bridgeH;
    const gateY = randInt(rng, 225, 290);

    lvl = {
      id,
      tier: 4,
      tierName: 'Kapcsoló + kapu',
      name,
      hint: 'Két arany lufi: a bal a kaput nyitja, a középső hidat ejt a tüskékre!',
      start: { x: 68, y: 460 },
      goal: { x: 390, y: 118, r: goalR },
      platforms: [
        { x: 0, y: 0, w: w1X + 22, h: 74 },
        { x: 0, y: 495, w: w1X, h: 18 },
        { x: w1X, y: 235, w: 22, h: WORLD_H - 235 },
        { x: w2X, y: 0, w: 22, h: 505 }
      ],
      ramps: [
        { x1: 160, y1: 736, x2: 204, y2: bridgeStopY + 4, r: 8 }
      ],
      winds: [
        { x: 10, y: 74, w: 280, h: 158, fx: randInt(rng, 250, 285), fy: 0 },
        { x: w1X + 22, y: 518, w: 255, h: 212, fx: randInt(rng, 270, 305), fy: 0 }
      ],
      spikes: [
        { x: 168, y: 0, w: 134, h: 25, dir: 'down' },
        { x: 202, y: spikeY, w: 104, h: 26, dir: 'up', coverable: true }
      ],
      spares: [
        { x: 396, y: 668, r: 38 }
      ],
      crates: [
        {
          x: 36, y: 604, w: 64, h: 34,
          stopY: 694,
          balloonOffset: { x: 32, y: -56 },
          isWeight: true
        },
        {
          x: 202, y: randInt(rng, 340, 410), w: 104, h: bridgeH,
          stopY: bridgeStopY,
          balloonOffset: { x: 52, y: -60 },
          coversSpikes: true
        }
      ],
      switches: [
        { id: 'sw1', x: 30, y: 724, w: 76, h: 16, gateId: 'g1' }
      ],
      gates: [
        { id: 'g1', x: w2X + 22, y: gateY, w: WORLD_W - (w2X + 22), h: 22 }
      ]
    };
  } else {
    // KETTŐS KAPCSOLÓ + KETTŐS KAPU (mindkét nehezéket le kell ejteni!)
    const w1X = 148;
    const w2X = 304;
    const g1Y = randInt(rng, 325, 365);
    const g2Y = randInt(rng, 205, 240);

    lvl = {
      id,
      tier: 4,
      tierName: 'Kapcsoló + kapu',
      name,
      hint: 'Mindkét arany lufit pukkasszd ki, hogy mindkét vörös kapu kinyíljon a cél előtt!',
      start: { x: 74, y: 458 },
      goal: { x: 388, y: 112, r: goalR },
      platforms: [
        { x: 0, y: 0, w: w1X + 22, h: 74 },
        { x: 0, y: 495, w: w1X, h: 18 },
        { x: w1X, y: 235, w: 22, h: WORLD_H - 235 },
        { x: w2X, y: 0, w: 22, h: 510 }
      ],
      ramps: [],
      winds: [
        { x: 10, y: 74, w: 278, h: 158, fx: randInt(rng, 255, 290), fy: 0 },
        { x: w1X + 22, y: 525, w: 255, h: 205, fx: randInt(rng, 265, 300), fy: 0 }
      ],
      spikes: [
        { x: 180, y: 0, w: 116, h: 25, dir: 'down' }
      ],
      spares: [
        { x: 394, y: 684, r: 38 }
      ],
      crates: [
        {
          x: 16, y: 604, w: 50, h: 32,
          stopY: 696,
          balloonOffset: { x: 25, y: -56 },
          isWeight: true
        },
        {
          x: 84, y: 604, w: 50, h: 32,
          stopY: 696,
          balloonOffset: { x: 25, y: -56 },
          isWeight: true
        }
      ],
      switches: [
        { id: 'sw1', x: 12, y: 724, w: 58, h: 16, gateId: 'g1' },
        { id: 'sw2', x: 80, y: 724, w: 58, h: 16, gateId: 'g2' }
      ],
      gates: [
        { id: 'g1', x: w2X + 22, y: g1Y, w: WORLD_W - (w2X + 22), h: 20 },
        { id: 'g2', x: w2X + 22, y: g2Y, w: WORLD_W - (w2X + 22), h: 20 }
      ]
    };
  }

  return mirror ? mirrorLevel(lvl) : lvl;
}

// =============================================================================
// SÁV 5: SZŰKEBB LABIRINTUSOK (161–200) — Összetett mesterpályák
// =============================================================================
const NAMES_T5 = [
  'Felhőlabirintus', 'Szűk Kürtő', 'Mester-Szlalom', 'Acél-Átjáró',
  'Vihar-Labirintus', 'Kettős Zsilip-Híd', 'Égi Próbaterem', 'Tűfok-Kanyar',
  'Bajnoki Emelkedő', 'Szelek Labirintusa', 'Kristálykürtő', 'Végső Próba'
];

function genTier5(id, rng) {
  const variant = id % 3;
  const mirror = rng() < 0.5;
  const name = `${pick(rng, NAMES_T5)} #${id - 160}`;
  const goalR = randInt(rng, 38, 41);

  let lvl;
  if (variant === 0) {
    // Szűkebb 3-aknás labirintus: kapcsoló+kapu + cikk-cakk terelők a jobb kürtőben
    const w1X = 136;
    const w2X = 304;
    const gateY = randInt(rng, 218, 255);
    const ramp1Y = randInt(rng, 455, 485);
    const ramp2Y = randInt(rng, 330, 360);

    lvl = {
      id,
      tier: 5,
      tierName: 'Szűkebb labirintusok',
      name,
      hint: 'Nyisd ki a kaput, ereszkedj át a középső kürtőn, majd szlalomozz fel a célba!',
      start: { x: 68, y: 460 },
      goal: { x: 388, y: 112, r: goalR },
      platforms: [
        { x: 0, y: 0, w: w1X + 22, h: 78 },
        { x: 0, y: 495, w: w1X, h: 18 },
        { x: w1X, y: 228, w: 22, h: WORLD_H - 228 },
        { x: w2X, y: 0, w: 22, h: 525 }
      ],
      ramps: [
        { x1: 446, y1: ramp1Y, x2: 392, y2: ramp1Y - 40, r: 8 },
        { x1: w2X + 24, y1: ramp2Y, x2: w2X + 76, y2: ramp2Y - 38, r: 8 }
      ],
      winds: [
        { x: 10, y: 78, w: 280, h: 146, fx: randInt(rng, 265, 305), fy: 0 },
        { x: w1X + 22, y: 535, w: 260, h: 195, fx: randInt(rng, 275, 315), fy: 0 }
      ],
      spikes: [
        { x: 168, y: 0, w: 128, h: 26, dir: 'down' }
      ],
      spares: [
        { x: 394, y: 686, r: 36 }
      ],
      crates: [
        {
          x: 36, y: 604, w: 64, h: 34,
          stopY: 694,
          balloonOffset: { x: 32, y: -56 },
          isWeight: true
        }
      ],
      switches: [
        { id: 'sw1', x: 30, y: 724, w: 76, h: 16, gateId: 'g1' }
      ],
      gates: [
        { id: 'g1', x: w2X + 22, y: gateY, w: WORLD_W - (w2X + 22), h: 22 }
      ]
    };
  } else if (variant === 1) {
    // Teljes mester-kombó: kapcsoló + kapu + ládás tüskefedés + szűkebb áthaladás + szlalom rámpa
    const w1X = 134;
    const w2X = 310;
    const spikeY = WORLD_H - 26;
    const bridgeH = 24;
    const bridgeStopY = spikeY - bridgeH;
    const gateY = randInt(rng, 215, 250);

    lvl = {
      id,
      tier: 5,
      tierName: 'Szűkebb labirintusok',
      name,
      hint: 'Mesterpróba: kapcsoló, láda-híd, szélcsatorna és szlalom egyetlen pályán!',
      start: { x: 66, y: 460 },
      goal: { x: 390, y: 112, r: goalR },
      platforms: [
        { x: 0, y: 0, w: w1X + 22, h: 78 },
        { x: 0, y: 495, w: w1X, h: 18 },
        { x: w1X, y: 228, w: 22, h: WORLD_H - 228 },
        { x: w2X, y: 0, w: 22, h: 520 }
      ],
      ramps: [
        { x1: 158, y1: 736, x2: 202, y2: bridgeStopY + 4, r: 8 },
        { x1: 446, y1: 410, x2: 394, y2: 372, r: 8 }
      ],
      winds: [
        { x: 10, y: 78, w: 284, h: 146, fx: randInt(rng, 270, 310), fy: 0 },
        { x: w1X + 22, y: 530, w: 256, h: 200, fx: randInt(rng, 280, 315), fy: 0 }
      ],
      spikes: [
        { x: 166, y: 0, w: 134, h: 26, dir: 'down' },
        { x: 200, y: spikeY, w: 104, h: 26, dir: 'up', coverable: true }
      ],
      spares: [
        { x: 396, y: 668, r: 36 }
      ],
      crates: [
        {
          x: 34, y: 604, w: 64, h: 34,
          stopY: 694,
          balloonOffset: { x: 32, y: -56 },
          isWeight: true
        },
        {
          x: 200, y: randInt(rng, 325, 395), w: 104, h: bridgeH,
          stopY: bridgeStopY,
          balloonOffset: { x: 52, y: -60 },
          coversSpikes: true
        }
      ],
      switches: [
        { id: 'sw1', x: 28, y: 724, w: 76, h: 16, gateId: 'g1' }
      ],
      gates: [
        { id: 'g1', x: w2X + 22, y: gateY, w: WORLD_W - (w2X + 22), h: 22 }
      ]
    };
  } else {
    // Kettős kapu + alsó feláramlás + szűk célkürtő
    const w1X = 148;
    const w2X = 308;
    const g1Y = randInt(rng, 350, 385);
    const g2Y = randInt(rng, 210, 240);

    lvl = {
      id,
      tier: 5,
      tierName: 'Szűkebb labirintusok',
      name,
      hint: 'Oldd fel mindkét zsilipet a bal kamrában, és lovagold meg a jobb oldali feláramlást!',
      start: { x: 74, y: 458 },
      goal: { x: 390, y: 108, r: goalR },
      platforms: [
        { x: 0, y: 0, w: w1X + 22, h: 78 },
        { x: 0, y: 495, w: w1X, h: 18 },
        { x: w1X, y: 228, w: 22, h: WORLD_H - 228 },
        { x: w2X, y: 0, w: 22, h: 522 }
      ],
      ramps: [
        { x1: 172, y1: 350, x2: 222, y2: 392, r: 8 }
      ],
      winds: [
        { x: 10, y: 78, w: 282, h: 146, fx: randInt(rng, 265, 305), fy: 0 },
        { x: w1X + 22, y: 534, w: 256, h: 196, fx: randInt(rng, 275, 315), fy: 0 },
        { x: w2X + 28, y: 260, w: WORLD_W - (w2X + 36), h: 200, fx: 0, fy: -randInt(rng, 100, 145) }
      ],
      spikes: [
        { x: 178, y: 0, w: 120, h: 26, dir: 'down' }
      ],
      spares: [
        { x: 396, y: 684, r: 36 }
      ],
      crates: [
        {
          x: 16, y: 604, w: 50, h: 32,
          stopY: 696,
          balloonOffset: { x: 25, y: -56 },
          isWeight: true
        },
        {
          x: 84, y: 604, w: 50, h: 32,
          stopY: 696,
          balloonOffset: { x: 25, y: -56 },
          isWeight: true
        }
      ],
      switches: [
        { id: 'sw1', x: 12, y: 724, w: 58, h: 16, gateId: 'g1' },
        { id: 'sw2', x: 80, y: 724, w: 58, h: 16, gateId: 'g2' }
      ],
      gates: [
        { id: 'g1', x: w2X + 22, y: g1Y, w: WORLD_W - (w2X + 22), h: 20 },
        { id: 'g2', x: w2X + 22, y: g2Y, w: WORLD_W - (w2X + 22), h: 20 }
      ]
    };
  }

  return mirror ? mirrorLevel(lvl) : lvl;
}

// =============================================================================
// ÖSSZES PÁLYA GENERÁLÁSA (200 pálya, determinisztikus seed)
// =============================================================================
export function generateAllLevels(seed = SEED, count = TOTAL_LEVELS) {
  const rng = createRng(seed);
  const levels = [];

  for (let id = 1; id <= count; id++) {
    if (id <= HANDCRAFTED_LEVELS.length) {
      levels.push(structuredClone(HANDCRAFTED_LEVELS[id - 1]));
      continue;
    }

    if (id <= 40) levels.push(genTier1(id, rng));
    else if (id <= 80) levels.push(genTier2(id, rng));
    else if (id <= 120) levels.push(genTier3(id, rng));
    else if (id <= 160) levels.push(genTier4(id, rng));
    else levels.push(genTier5(id, rng));
  }

  return levels;
}

// =============================================================================
// VALIDÁTOR (séma, ütközésmentes start/goal, stopY illeszkedés, kapu-kapcsoló)
// =============================================================================
const REQUIRED_KEYS = [
  'id', 'name', 'hint', 'start', 'goal',
  'platforms', 'ramps', 'winds', 'spikes',
  'spares', 'crates', 'switches', 'gates'
];

function circleHitsRect(cx, cy, cr, r) {
  const closestX = Math.max(r.x, Math.min(cx, r.x + r.w));
  const closestY = Math.max(r.y, Math.min(cy, r.y + r.h));
  const dx = cx - closestX;
  const dy = cy - closestY;
  return dx * dx + dy * dy < cr * cr;
}

function circleHitsSegment(cx, cy, cr, seg) {
  const vx = seg.x2 - seg.x1;
  const vy = seg.y2 - seg.y1;
  const lenSq = vx * vx + vy * vy || 1;
  const t = Math.max(0, Math.min(1, ((cx - seg.x1) * vx + (cy - seg.y1) * vy) / lenSq));
  const px = seg.x1 + t * vx;
  const py = seg.y1 + t * vy;
  const minDist = cr + seg.r;
  const dx = cx - px;
  const dy = cy - py;
  return dx * dx + dy * dy < minDist * minDist;
}

function horizOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x;
}

export function validateLevel(lvl, expectedId) {
  const errors = [];

  for (const key of REQUIRED_KEYS) {
    if (!(key in lvl)) {
      errors.push(`Hiányzó mező: ${key}`);
    }
  }
  if (errors.length > 0) return errors;

  if (lvl.id !== expectedId) errors.push(`Érvénytelen id (${lvl.id}, várt: ${expectedId})`);
  if (typeof lvl.name !== 'string' || !lvl.name.trim()) errors.push('Üres name');
  if (typeof lvl.hint !== 'string' || !lvl.hint.trim()) errors.push('Üres hint');

  const arrayKeys = ['platforms', 'ramps', 'winds', 'spikes', 'spares', 'crates', 'switches', 'gates'];
  for (const ak of arrayKeys) {
    if (!Array.isArray(lvl[ak])) errors.push(`${ak} nem tömb`);
  }
  if (errors.length > 0) return errors;

  // Start pozíció határon belül és ütközésmentesen
  const { start, goal } = lvl;
  if (start.x < PLAYER_R || start.x > WORLD_W - PLAYER_R || start.y < PLAYER_R || start.y > WORLD_H - PLAYER_R) {
    errors.push(`Start kilóg a világból: (${start.x}, ${start.y})`);
  }
  if (goal.x < goal.r * 0.5 || goal.x > WORLD_W - goal.r * 0.5 || goal.y < goal.r * 0.5 || goal.y > WORLD_H - goal.r * 0.5) {
    errors.push(`Goal kilóg a világból: (${goal.x}, ${goal.y})`);
  }
  if (Math.hypot(start.x - goal.x, start.y - goal.y) < 120) {
    errors.push('Start és goal túl közel van egymáshoz');
  }

  // Kezdő lufik pozíciói
  const startBalloons = [
    { x: start.x - 26, y: start.y - 56 },
    { x: start.x + 26, y: start.y - 56 }
  ];

  for (const plat of lvl.platforms) {
    if (circleHitsRect(start.x, start.y, PLAYER_R, plat)) {
      errors.push('Start ütközik egy fallal/platformmal');
    }
    if (circleHitsRect(goal.x, goal.y, PLAYER_R, plat)) {
      errors.push('Goal középpontja ütközik egy fallal/platformmal');
    }
    for (const sb of startBalloons) {
      if (circleHitsRect(sb.x, sb.y, BALLOON_R * 0.85, plat)) {
        errors.push('Kezdő lufi ütközik egy fallal/platformmal');
      }
    }
  }

  for (const ramp of lvl.ramps) {
    if (circleHitsSegment(start.x, start.y, PLAYER_R, ramp)) {
      errors.push('Start ütközik egy rámpával');
    }
    if (circleHitsSegment(goal.x, goal.y, PLAYER_R, ramp)) {
      errors.push('Goal ütközik egy rámpával');
    }
  }

  for (const sp of lvl.spikes) {
    if (circleHitsRect(start.x, start.y, PLAYER_R + 4, sp)) {
      errors.push('Start ütközik tüskével');
    }
    if (circleHitsRect(goal.x, goal.y, PLAYER_R + 4, sp)) {
      errors.push('Goal ütközik tüskével');
    }
    for (const sb of startBalloons) {
      if (circleHitsRect(sb.x, sb.y, BALLOON_R, sp)) {
        errors.push('Kezdő lufi tüskébe ér');
      }
    }
  }

  for (const g of lvl.gates) {
    if (circleHitsRect(start.x, start.y, PLAYER_R, g)) {
      errors.push('Start ütközik kapuval');
    }
    if (circleHitsRect(goal.x, goal.y, PLAYER_R, g)) {
      errors.push('Goal ütközik kapuval');
    }
  }

  // Ládák és stopY illeszkedés ellenőrzése
  for (let i = 0; i < lvl.crates.length; i++) {
    const c = lvl.crates[i];
    if (circleHitsRect(start.x, start.y, PLAYER_R, c)) {
      errors.push(`Start ütközik a(z) ${i}. ládával`);
    }
    if (c.stopY <= c.y || c.stopY + c.h > WORLD_H) {
      errors.push(`Láda #${i} érvénytelen stopY: ${c.stopY}`);
    }

    const bx = c.x + c.balloonOffset.x;
    const by = c.y + c.balloonOffset.y;
    if (bx < BALLOON_R || bx > WORLD_W - BALLOON_R || by < BALLOON_R || by > WORLD_H - BALLOON_R) {
      errors.push(`Láda #${i} arany lufija kilóg a pályáról`);
    }
    for (const plat of lvl.platforms) {
      if (circleHitsRect(bx, by, BALLOON_R * 0.85, plat)) {
        errors.push(`Láda #${i} arany lufija platformba ér`);
      }
    }

    if (c.coversSpikes) {
      const targetSpikes = lvl.spikes.filter((sp) => sp.coverable && horizOverlap(c, sp));
      if (targetSpikes.length === 0) {
        errors.push(`Láda #${i} coversSpikes=true, de nincs alatta coverable tüske`);
      } else {
        for (const sp of targetSpikes) {
          const diff = Math.abs((c.stopY + c.h) - sp.y);
          if (diff > 2) {
            errors.push(`Láda #${i} stopY+h (${c.stopY + c.h}) nem illeszkedik a tüske tetejéhez (${sp.y})`);
          }
        }
      }
    }

    if (c.isWeight) {
      const targetSwitches = lvl.switches.filter((sw) => horizOverlap(c, sw));
      if (targetSwitches.length === 0) {
        errors.push(`Nehezék #${i} alatt nincs kapcsoló`);
      } else {
        for (const sw of targetSwitches) {
          const bottom = c.stopY + c.h;
          if (bottom < sw.y || bottom > sw.y + sw.h) {
            errors.push(`Nehezék #${i} stopY+h (${bottom}) nem illeszkedik a kapcsolóhoz (${sw.y}..${sw.y + sw.h})`);
          }
        }
      }
    }
  }

  // Kapcsolók és kapuk összerendelése
  const gateIds = new Set(lvl.gates.map((g) => g.id));
  const controlledGates = new Set();
  for (const sw of lvl.switches) {
    if (!gateIds.has(sw.gateId)) {
      errors.push(`Kapcsoló (${sw.id}) ismeretlen kapura hivatkozik: ${sw.gateId}`);
    } else {
      controlledGates.add(sw.gateId);
    }
  }
  for (const g of lvl.gates) {
    if (!controlledGates.has(g.id)) {
      errors.push(`Kapu (${g.id}) nincs egyetlen kapcsolóhoz sem kötve`);
    }
  }

  // Tartalék lufik biztonságossága
  for (let i = 0; i < lvl.spares.length; i++) {
    const sp = lvl.spares[i];
    if (sp.x < 20 || sp.x > WORLD_W - 20 || sp.y < 20 || sp.y > WORLD_H - 20) {
      errors.push(`Tartalék lufi #${i} kilóg a pályáról`);
    }
    for (const sk of lvl.spikes) {
      if (circleHitsRect(sp.x, sp.y, 18, sk)) {
        errors.push(`Tartalék lufi #${i} tüskén van`);
      }
    }
  }

  return errors;
}

export function validateAllLevels(levels) {
  const tierCounts = {};
  const invalid = [];

  for (let i = 0; i < levels.length; i++) {
    const lvl = levels[i];
    const errs = validateLevel(lvl, i + 1);
    const tKey = `${lvl.tier || 0}: ${lvl.tierName || 'Ismeretlen'}`;
    tierCounts[tKey] = (tierCounts[tKey] || 0) + 1;
    if (errs.length > 0) {
      invalid.push({ id: lvl.id, name: lvl.name, errors: errs });
    }
  }

  return {
    total: levels.length,
    validCount: levels.length - invalid.length,
    invalidCount: invalid.length,
    tierCounts,
    invalid
  };
}
