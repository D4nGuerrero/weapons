// The M4: every part, colour and position that differs from the AK-47 scene.
// make.mjs puts this into a copy of the AK's engine, which draws and animates it.
//
// Axes: x runs from the stock (-6.3) to the muzzle (+7), y is up, z faces the viewer.
// `kit.*` are the engine's shape helpers, `piece(name)` starts a part that moves on its own.
export default {
  bore: 0.72,
  tip: 7.05,
  butt: -6.3,
  shellFrom: [0.35, 0.8, 0.5],
  triggerPin: [-0.55, -0.3, 0],
  bellsHang: [-4.15, 0.3, 0],
  antlerBase: [5.02, 2.42, 0],

  // Which part each one is attached to.
  parents: {
    snowStock: `stock`,
    wrapStock: `stock`,
    plate: `stock`,
    bell: `stock`,
    wrapHand: `handL`,
    bow: `handL`,
    snowHand: `handL`,
    snowCover: `sightR`,
    charger: `cover`,
    sightF: `barrel`,
    brake: `barrel`,
    nose: `brake`,
    hat: `sightF`,
    foot: `mag`,
    footCandy: `candy`,
    holly: `receiver`,
  },

  // Magazine curve: start, length, first angle, extra bend.
  mag: { from: [0.68, -0.35], length: 2.75, angle: -1.6, bend: 0.36 },

  // 3x5 letters the AK's lettering did not need.
  glyphs: {
    B: `110101110101110`,
    L: `100100100100111`,
    M: `101111111101101`,
    O: `111101101101111`,
    Z: `111001010100111`,
  },

  // How far the light string sits from the gun at x: centre height, height, depth.
  lights: (x) => (x > 4.45 ? [0.74, 0.3, 0.3] : x > 1.5 ? [0.74, 0.88, 0.86] : [0.45, 1.02, 0.6]),

  // Dark to light. Themes below can replace these and the engine's own colours.
  colours: {
    paper: `2c0615 5c0a1e 960f27 cc1c30 ee3d42 ff7c6c ffd9c8`,
    paper2: `06190f 0c3320 15532f 24793c 45a34c 86cd6c dcf6ae`,
    flake: `2f3b63 4f6494 7b95c4 a9c3e4 d3e6f7 f1f9ff ffffff`,
    nose: `3a0412 740a1c b30f24 e01c2c ff3a3c ff7a6a ffd9c8`,
  },

  icons: {
    antlers: [
      `#..#.....#..#`,
      `#..#.....#..#`,
      `##.##...##.##`,
      `.####...####.`,
      `...##...##...`,
      `....#...#....`,
      `....#####....`,
      `...#######...`,
      `...#.###.#...`,
      `...#######...`,
      `....#...#....`,
      `....#...#....`,
      `.....###.....`,
    ],
    gift: [
      `...##...##...`,
      `..#..#.#..#..`,
      `..#...#...#..`,
      `...#######...`,
      `######.######`,
      `######.######`,
      `.............`,
      `.#####.#####.`,
      `.#####.#####.`,
      `.#####.#####.`,
      `.#####.#####.`,
      `.#####.#####.`,
    ],
  },

  // The buttons at the top right. `hat` and `trims` keep the engine's ids.
  extras: [
    { id: `lights`, name: `Fairy lights (L)`, key: `l`, icon: `bulb`, groups: [`lights`], far: [0, 2.8], tip: [1.6, 1.2, 0], spot: [2.6, 0.9, 0.5] },
    { id: `snow`, name: `Snow (S)`, key: `s`, icon: `snow`, groups: [`snowStock`, `snowCover`, `snowHand`], far: [0, 2.6], tip: [-0.6, 1.4, 0], spot: [-1, 1.2, 0.2] },
    { id: `hat`, name: `Reindeer antlers and nose (A)`, key: `a`, icon: `antlers`, groups: [`hat`, `nose`], far: [0, 2.6], tip: [5, 2, 0], spot: [5, 1.7, 0.3] },
    { id: `trims`, name: `Wrapping paper (W)`, key: `w`, icon: `bow`, groups: [`wrapHand`, `wrapStock`, `bow`, `bell`, `holly`], far: [0, -2.4], tip: [0, 0.4, 0], spot: [3, 0.9, 0.5] },
    { id: `mag`, name: `Gift wrapped magazine (M)`, key: `m`, icon: `gift` },
  ],
  setByExtras: [`mag`, `candy`, `lights`, `snowStock`, `snowCover`, `snowHand`, `hat`, `nose`, `wrapHand`, `wrapStock`, `bow`, `holly`, `bell`, `bolt`, `trigger`],

  // Taken apart: x, y, z to move each part, then when it starts.
  apart: {
    mag: [-0.1, -1.3, 0, 0],
    candy: [-0.1, -1.3, 0, 0],
    foot: [0.05, -0.4, 0, 0.5],
    footCandy: [0.05, -0.4, 0, 0.5],
    lights: [3.4, -3.3, 0, 0.02],
    hat: [0.1, 0.35, 0, 0.1],
    nose: [0.6, 0, 0, 0.6],
    sightR: [-0.2, 2.1, 0, 0.12],
    snowCover: [0, 0.6, 0, 0.5],
    cover: [-0.1, 1.45, 0, 0.2],
    charger: [-0.7, 0.1, 0, 0.6],
    bolt: [0.3, 0.42, 0, 0.3],
    coil: [-1.4, 1.35, 0, 0.34],
    handL: [1.3, -1.6, 0, 0.22],
    wrapHand: [0, 0, 0, 0.5],
    bow: [0, 0.3, 0, 0.56],
    snowHand: [0, 0.15, 0, 0.55],
    barrel: [1.5, 0.35, 0, 0.36],
    sightF: [0.2, 0.4, 0, 0.5],
    brake: [0.7, 0, 0, 0.56],
    tube: [-0.9, 0.1, 0, 0.26],
    stock: [-2, -0.35, 0, 0.16],
    wrapStock: [0, 0, 0, 0.5],
    plate: [-0.6, 0, 0, 0.5],
    snowStock: [0, 0.6, 0, 0.46],
    bell: [0, -0.5, 0, 0.6],
    grip: [-0.6, -0.65, 0, 0.4],
    trigger: [0, -1, 0, 0.5],
    selector: [0, -0.05, 1.3, 0.56],
    holly: [0, 0, 0.8, 0.64],
  },

  views: [
    { name: `Muzzle and antlers`, icon: `antlers`, turn: [-0.72, 0.16, 0.04], at: () => [5.2, 1.5, 0], span: 5.4 },
    { name: `Gift wrapped magazine`, icon: `gift`, turn: [0.32, 0.06, 0.05], at: () => [0.8, -1.2, 0], span: 5.2 },
    { name: `Receiver and sight`, icon: `slide`, turn: [0.45, 0.55, 0.04], at: () => [-0.5, 1.1, 0], span: 5 },
    { name: `Stock`, icon: `bow`, turn: [0.55, 0.18, 0.02], at: () => [-4.3, 0.1, 0], span: 5 },
  ],

  themes(theme, frozen, classic) {
    const deer = `22100b 40231a 653b22 8f5f38 bb8b56 dfb988 f8e8c8`;
    return [
      theme(`Christmas`, `#d6283a`, { wood: deer }, {
        burn: `#ffb050`,
        ray: [0.78, 1, 0.86],
        wall: { floor: `#1c3029`, far: `#0a1613`, line: `#06100d`, lineStrength: 0.45 },
        ui: [`#173a27`, `#8affa848`, `#dcffd9`],
      }),
      theme(`Brown paper`, `#b98a58`, {
        wood: deer,
        paper: `35200f 5a3a1f 855b34 ae8050 cda574 e6c89c fbecd0`,
        paper2: `35200f 5a3a1f 855b34 ae8050 cda574 e6c89c fbecd0`,
        gold: `2c0615 5c0a1e 960f27 cc1c30 ee3d42 ff7c6c ffd9c8`,
      }, {
        burn: `#ffa860`,
        ray: [1, 0.84, 0.66],
        wall: { floor: `#33261f`, far: `#19110e`, line: `#0d0806`, lineStrength: 0.45 },
        ui: [`#43251a`, `#ffc08a48`, `#ffe6bd`],
      }),
      { ...frozen, ramps: { ...frozen.ramps, paper: frozen.ramps.red, paper2: frozen.ramps.green } },
      theme(`Midnight`, `#3b52b0`, {
        wood: deer,
        paper: `0a0f2c 121b4a 1d2d74 2c45a4 4a68cf 86a0ee d8e4ff`,
        paper2: `1a0c33 2c1653 46247d 6539a8 8b5cce b796ea ecdfff`,
        flake: `4a3010 7a5018 ad7a24 d9a63c f4cc62 fde79c fffbe0`,
      }, {
        burn: `#ffd060`,
        ray: [0.72, 0.78, 1],
        wall: { floor: `#1c2140`, far: `#0b0e1f`, line: `#070915`, lineStrength: 0.45 },
        ui: [`#262a5a`, `#a8b4ff48`, `#e2e6ff`],
      }),
      classic,
    ];
  },

  build(kit, piece, seat) {
    const { plate, across, box, disc, lathe, coil, tube, ball, torus, words, mound, sweet, magAt, magSide, mesh, V, curve } = kit;
    const both = (f) => (f(1), f(-1));
    const add = (g, ...a) => g.next().add(...a);
    const ring = (p, u) => [u, p.x, 1];
    let g;

    // ---- Lower receiver
    g = piece(`receiver`);
    add(g, `coat`, plate([[-2.35, 0.36], [-2.35, -0.12, 0.12], [-1.95, -0.38, 0.08], [0.08, -0.38], [0.02, -0.8], [1.34, -0.88], [1.4, -0.1], [1.52, 0, 0.05], [1.52, 0.36]], -0.36, 0.36, { b: 0.05 }), `gun`);
    both((e) => {
      add(g, `coat`, plate([[0.1, 0.16, 0.06], [0.06, -0.72], [1.26, -0.8], [1.3, 0.16, 0.06]], 0.34 * e, 0.41 * e, { b: 0.02 }), `gun`, { bias: 0.07 });
      for (const [x, y] of [[-2.1, 0.2], [-0.75, 0.2], [-0.3, 0.2], [1.42, 0.2]]) add(g, `metal`, disc(x, y, 0.06, 0.35 * e, 0.4 * e, { n: 10, b: 0.015 }), `steel`, { bias: -0.04 });
    });
    add(g, `coat`, plate([[0, -0.72], [-0.03, -0.9], [1.38, -0.99], [1.38, -0.8]], -0.44, 0.44, { b: 0.04 }), `gun`, { bias: 0.12 });
    words(g, `BLITZEN`, -1.08, -0.16, 0.365, 0.052, 1, `gold`, 0.72);
    words(g, `COMET`, -1.08, -0.14, 0.365, 0.06, -1, `gold`, 0.72);
    add(g, `matte`, plate([[-1.4, -0.34], [-1.32, -0.86, 0.1], [-0.02, -0.92, 0.1], [0.12, -0.34]], -0.12, 0.12, {
      b: 0.025,
      holes: [[[-1.26, -0.4, 0.06], [-1.2, -0.76, 0.08], [-0.12, -0.8, 0.08], [-0.02, -0.4, 0.06]]],
    }), `gun`, { bias: 0.08 });
    add(g, `metal`, disc(-0.02, 0.0, 0.08, 0.36, 0.44, { n: 12 }), `steel`);

    g = piece(`selector`);
    add(g, `metal`, disc(-1.55, 0.2, 0.11, 0.36, 0.45, { b: 0.02 }), `steel`, { bias: 0.02 });
    add(g, `metal`, plate([[-1.6, 0.14], [-1.6, 0.26], [-1.16, 0.24, 0.04], [-1.16, 0.16, 0.04]], 0.42, 0.5, { b: 0.012 }), `steel`, { bias: 0.04 });

    // ---- Upper receiver: a core, and a right side with the ejection port cut out
    g = piece(`cover`);
    const upper = [[-2.25, 0.36], [-2.25, 1.0, 0.1], [-2.12, 1.12], [1.52, 1.12], [1.52, 0.36]];
    add(g, `coat`, plate(upper, -0.38, 0.27, { b: 0.05 }), `gun`, { bias: 0.04 });
    add(g, `coat`, plate(upper, 0.3, 0.39, { b: 0.02, holes: [[[-0.42, 0.6, 0.05], [-0.42, 0.95, 0.05], [1.02, 0.95, 0.05], [1.02, 0.6, 0.05]]] }), `gun`, { bias: 0.04 });
    add(g, `flat`, box(-0.5, 1.1, 0.54, 1, 0.26, 0.28, 0.004), `rubber`);
    add(g, `metal`, box(-0.4, 1, 0.46, 0.58, 0.38, 0.5, 0.015), `steel`, { bias: -0.12 }); // open dust cover
    add(g, `coat`, plate([[-0.95, 0.6], [-0.95, 0.98], [-0.6, 0.94], [-0.52, 0.62]], 0.36, 0.52, { b: 0.05 }), `gun`, { bias: 0.1 });
    add(g, `coat`, plate([[-1.75, 0.58], [-1.75, 0.92, 0.06], [-1.2, 0.86], [-1.2, 0.62]], 0.36, 0.5, { b: 0.04 }), `gun`, { bias: 0.06 });
    add(g, `knurl`, lathe([[-1.96, 0], [-1.96, 0.12], [-1.78, 0.13], [-1.74, 0]], 0.76, { n: 14, z: 0.5 }), `steel`, { aux: ring });
    add(g, `metal`, box(-2.2, 1.5, 1.1, 1.2, -0.18, 0.18), `gun`, { bias: 0.02 });
    for (let i = 0; i < 16; i++) add(g, `metal`, box(-2.16 + i * 0.23, -2.03 + i * 0.23, 1.18, 1.27, -0.23, 0.23, 0.01), `gun`, { bias: 0.1 });

    g = piece(`charger`);
    add(g, `metal`, box(-2.5, -2.2, 0.96, 1.07, -0.14, 0.14), `steel`);
    add(g, `metal`, plate([[-2.62, 0.94], [-2.62, 1.09], [-2.42, 1.09], [-2.42, 0.94]], -0.42, 0.42, { b: 0.03 }), `steel`, { bias: 0.04 });

    g = piece(`bolt`);
    add(g, `metal`, box(-0.6, 1.05, 0.6, 0.94, -0.2, 0.33, 0.03), `steel`, { bias: 0.08 });
    add(g, `metal`, box(-0.2, 0.3, 0.7, 0.84, 0.3, 0.36, 0.01), `gold`, { bias: 0.02 });

    // ---- Carry handle with the rear sight
    g = piece(`sightR`);
    add(g, `coat`, box(-2.12, 0.92, 1.2, 1.38, -0.28, 0.28, 0.04), `gun`, { bias: 0.08 });
    // The bar is scooped out: two side walls, and a lower floor between them that
    // ramps up to a solid front.
    const grab = [[-1.0, 1.46, 0.12], [-0.92, 1.97, 0.14], [0.5, 1.86, 0.18], [0.62, 1.46, 0.1]];
    const foot = [[-2.12, 1.3], [-2.0, 1.78], [-2.08, 1.82], [-2.08, 1.96], [-1.34, 1.96]];
    const front = [[0.66, 2.04, 0.28], [0.88, 1.3]];
    both((e) => add(g, `coat`, plate([...foot, [-1.22, 2.3], ...front], 0.145 * e, 0.24 * e, { b: 0.022, holes: [grab] }), `gun`, { bias: 0.1 }));
    add(g, `coat`, plate([...foot, [-1.24, 2.08], [0.16, 1.96], [0.34, 2.05], ...front], -0.16, 0.16, { b: 0.012, holes: [grab] }), `gun`, { bias: -0.1 });
    // Shoulders where the walls meet the sight, then the ears either side of the peep
    both((e) => {
      add(g, `coat`, plate([[-1.22, 1.82], [-1.22, 2.31], [-0.94, 2.28], [-0.94, 2.1], [-1.08, 1.82]], 0.2 * e, 0.28 * e, { b: 0.02 }), `gun`, { bias: 0.14 });
      add(g, `coat`, plate([[-2.1, 1.8], [-2.1, 2.1, 0.03], [-1.94, 2.35, 0.08], [-1.17, 2.35, 0.03], [-1.17, 1.8]], 0.15 * e, 0.27 * e, { b: 0.025 }), `gun`, { bias: 0.04 });
    });
    // Peep: a round-topped tab with a hole through it
    const arc = (r, from, to, n) => Array.from({ length: n + 1 }, (_, k) => {
      const a = from + ((to - from) * k) / n;
      return [Math.cos(a) * r, 2.17 + Math.sin(a) * r];
    });
    add(g, `metal`, across([[-0.135, 1.9], [0.135, 1.9], ...arc(0.135, 0, Math.PI, 10)], -1.7, -1.62, { b: 0.01, holes: [arc(0.1, 0, Math.PI * 2, 12).slice(0, -1)] }), `steel`, { bias: 0.04 });
    add(g, `knurl`, lathe([[-0.15, 0], [-0.15, 0.05], [0.15, 0.05], [0.15, 0]], 0, { n: 10 }).rotateY(Math.PI / 2).translate(-1.66, 2.0, 0), `steel`, { aux: ring });
    // Windage knob on the right, elevation wheel in its window below
    const turned = (profile, side, x, y, z) => lathe(profile, 0, { n: 24 }).rotateY((-Math.PI / 2) * side).translate(x, y, z);
    add(g, `knurl`, turned([[0, 0], [0, 0.19], [0.13, 0.19], [0.14, 0.17]], 1, -1.52, 2.07, 0.26), `steel`, { bias: -0.16, aux: (p) => [Math.atan2(p.y - 2.07, p.x + 1.52) / 6.283, p.z, 1] });
    add(g, `metal`, turned([[0.13, 0.18], [0.22, 0.12], [0.225, 0]], 1, -1.52, 2.07, 0.26), `steel`, { bias: -0.1 });
    both((e) => add(g, `flat`, box(-1.94, -1.2, 1.52, 1.78, 0.236 * e, 0.25 * e, 0.004), `rubber`));
    for (const y of [1.59, 1.71]) add(g, `knurl`, lathe([[-0.045, 0], [-0.045, 0.34], [0.045, 0.34], [0.045, 0]], 0, { n: 28 }).rotateZ(Math.PI / 2).translate(-1.57, y, 0), `steel`, { bias: -0.06, aux: (p) => [Math.atan2(p.x + 1.57, p.z) / 6.283, p.y, 1] });
    add(g, `metal`, lathe([[-0.05, 0], [-0.05, 0.31], [0.05, 0.31], [0.05, 0]], 0, { n: 28 }).rotateZ(Math.PI / 2).translate(-1.57, 1.65, 0), `gun`);
    // Clamps: slotted screws on the right, domed thumb nuts on the left
    for (const x of [-1.0, 0.62]) {
      add(g, `coat`, plate([[x - 0.24, 1.22], [x - 0.18, 1.48, 0.05], [x + 0.18, 1.48, 0.05], [x + 0.24, 1.22]], 0.24, 0.37, { b: 0.03 }), `gun`, { bias: 0.16 });
      add(g, `metal`, disc(x, 1.34, 0.085, 0.36, 0.41, { n: 14, b: 0.015 }), `steel`);
      add(g, `flat`, box(x - 0.06, x + 0.06, 1.33, 1.35, 0.405, 0.418, 0.002), `rubber`);
      add(g, `metal`, turned([[0, 0], [0, 0.12], [0.14, 0.12]], -1, x, 1.32, -0.26), `gun`);
      add(g, `knurl`, turned([[0.1, 0.1], [0.1, 0.2], [0.24, 0.2]], -1, x, 1.32, -0.26), `steel`, { bias: -0.1, aux: (p) => [Math.atan2(p.y - 1.32, p.x - x) / 6.283, p.z, 1] });
      add(g, `metal`, turned([[0.24, 0.2], [0.3, 0.16], [0.34, 0.09], [0.35, 0]], -1, x, 1.32, -0.26), `steel`, { bias: -0.06, crease: 1.4 });
      add(g, `flat`, box(-0.15, 0.15, -0.018, 0.018, -0.36 - 0.26, -0.3 - 0.26, 0.002).rotateZ(0.7).translate(x, 1.32, 0), `rubber`);
    }

    // ---- Barrel, front sight, flash hider
    g = piece(`barrel`);
    add(g, `metal`, lathe([[1.4, 0], [1.4, 0.19], [5.16, 0.17], [5.2, 0.125], [5.6, 0.125], [5.64, 0.17], [6.14, 0.17], [6.14, 0]], seat.bore), `gun`, { bias: 0.12, aux: ring });
    add(g, `coat`, lathe([[1.46, 0], [1.46, 0.42], [1.53, 0.5], [1.55, 0.46], [1.61, 0.56], [1.63, 0.52], [1.69, 0.62], [1.71, 0.58], [1.77, 0.67], [1.86, 0.67], [1.88, 0.6], [1.88, 0]], 0.74, { n: 28 }), `gun`, { bias: 0.1 });

    g = piece(`sightF`);
    add(g, `coat`, plate([[4.46, 0.5], [4.46, 1.0], [4.86, 1.92], [5.16, 1.92], [5.26, 1.0], [5.26, 0.5]], -0.18, 0.18, {
      b: 0.04,
      holes: [[[4.74, 1.06], [4.98, 1.62], [5.05, 1.62], [5.08, 1.06]]],
    }), `gun`, { bias: 0.1 });
    both((e) => add(g, `metal`, plate([[4.88, 1.84], [4.84, 2.28, 0.08], [5.2, 2.28, 0.08], [5.16, 1.84]], 0.1 * e, 0.18 * e, { b: 0.02 }), `gun`, { bias: 0.14 }));
    add(g, `metal`, box(4.98, 5.05, 1.84, 2.16, -0.035, 0.035, 0.01), `steel`, { bias: 0.2 });
    add(g, `coat`, box(4.7, 5.14, 0.34, 0.54, -0.1, 0.1), `gun`, { bias: 0.06 });

    g = piece(`brake`);
    add(g, `metal`, lathe([[6.08, 0], [6.08, 0.2], [6.2, 0.21], [6.24, 0.18], [6.34, 0.2], [6.72, 0.2], [6.78, 0.15], [6.78, 0]], seat.bore), `steel`, { bias: -0.08, aux: ring });
    for (let i = 0; i < 6; i++) add(g, `flat`, box(6.36, 6.66, -0.025, 0.025, 0.18, 0.206, 0.003).rotateX((i / 6) * Math.PI * 2 + 0.3).translate(0, seat.bore, 0), `rubber`);

    // ---- Handguard: a fat oval tube with wide ribs
    const oval = (grow) => Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2;
      return [Math.sin(a) * (0.59 + grow), 0.74 + Math.cos(a) * (0.62 + grow)];
    });
    g = piece(`handL`);
    add(g, `coat`, across(oval(0), 1.86, 4.3, { b: 0.05 }), `rubber`, { bias: -0.04 });
    for (let i = 0; i < 7; i++) add(g, `coat`, across(oval(0.055), 1.92 + i * 0.335, 2.17 + i * 0.335, { b: 0.04 }), `rubber`, { bias: 0.16 });
    add(g, `metal`, across(oval(-0.06), 4.28, 4.4, { b: 0.04 }), `gun`, { bias: 0.12 });

    // ---- Buffer tube, stock, grip, trigger
    g = piece(`tube`);
    add(g, `metal`, lathe([[-5.3, 0], [-5.3, 0.2], [-5.25, 0.24], [-2.3, 0.24], [-2.3, 0]], 0.68), `gun`, { bias: 0.1, aux: ring });
    add(g, `knurl`, lathe([[-2.62, 0.2], [-2.62, 0.34], [-2.44, 0.34], [-2.44, 0.2]], 0.68), `steel`, { aux: ring });
    add(g, `coat`, box(-2.44, -2.32, 0.2, 1.04, -0.3, 0.3, 0.03), `gun`, { bias: 0.08 });

    g = piece(`coil`);
    add(g, `metal`, coil([-4.6, 0.68], [-2.9, 0.68], 0.15, 13, 0.028), `gold`, { bias: 0.05 });

    const stock = [[-3.5, 1.0, 0.1], [-3.5, 0.32, 0.1], [-4.7, 0.2, 0.3], [-5.68, -1.0, 0.1], [-6.12, -0.96, 0.05], [-6.12, 1.02, 0.08]];
    g = piece(`stock`);
    add(g, `coat`, plate(stock, -0.27, 0.27, { b: 0.07, holes: [[[-4.95, 0.18, 0.08], [-5.78, 0.3, 0.08], [-5.78, -0.62, 0.08]]] }), `rubber`, { bias: 0.12 });
    add(g, `coat`, plate([[-3.7, 0.36], [-3.62, 0.2], [-4.4, 0.12], [-4.5, 0.3]], -0.12, 0.12), `gun`, { bias: 0.1 });

    g = piece(`plate`);
    add(g, `matte`, plate([[-6.1, 1.04, 0.05], [-6.1, -1.0, 0.05], [-6.3, -0.98, 0.08], [-6.3, 1.02, 0.08]], -0.29, 0.29, { b: 0.04 }), `rubber`, { bias: 0.1 });

    g = piece(`grip`);
    add(g, `coat`, plate([[-2.18, -0.28], [-1.42, -0.28], [-1.5, -0.62, 0.1], [-1.62, -0.9, 0.08], [-1.66, -1.04, 0.08], [-1.96, -1.82, 0.1], [-2.58, -1.7, 0.12], [-2.3, -0.8, 0.3]], -0.27, 0.27, { b: 0.1, soft: 3, curve: 8 }), `rubber`, { bias: 0.14 });
    both((e) => {
      for (let i = 0; i < 6; i++) add(g, `coat`, plate([[-2.12 - i * 0.055, -0.8 - i * 0.14], [-1.78 - i * 0.055, -0.76 - i * 0.14], [-1.8 - i * 0.055, -0.82 - i * 0.14], [-2.14 - i * 0.055, -0.86 - i * 0.14]], 0.26 * e, 0.29 * e, { b: 0.005 }), `rubber`, { bias: 0.26 });
    });

    g = piece(`trigger`);
    add(g, `metal`, plate([[-0.7, -0.2], [-0.42, -0.2], [-0.46, -0.44, 0.1], [-0.28, -0.68, 0.05], [-0.38, -0.74, 0.05], [-0.64, -0.48, 0.12]], -0.07, 0.07, { b: 0.025 }), `gold`);

    // ---- Magazines: plain, and wrapped as a gift
    g = piece(`mag`);
    add(g, `coat`, plate(magSide(0, 2.6, -0.52, 0.52), -0.26, 0.26, { b: 0.05 }), `gun`, { bias: 0.1 });
    both((e) => {
      for (const t of [-0.22, 0.1]) add(g, `coat`, plate(magSide(0.75, 2.45, t - 0.05, t + 0.05), 0.25 * e, 0.29 * e, { b: 0.015 }), `gun`, { bias: 0.18 });
    });
    add(piece(`foot`), `metal`, plate(magSide(2.58, 2.74, -0.58, 0.58, 3), -0.31, 0.31, { b: 0.04 }), `rubber`, { bias: 0.16 });

    g = piece(`candy`);
    add(g, `wrap`, plate(magSide(0, 2.6, -0.55, 0.55), -0.33, 0.33, { b: 0.06 }), `paper2`, { aux: (p) => [p.x + p.z, p.y, 0] });
    add(g, `cloth`, plate(magSide(0, 2.6, -0.09, 0.09), -0.36, 0.36, { b: 0.02 }), `gold`, { bias: 0.02 });
    add(g, `cloth`, plate(magSide(1.62, 1.8, -0.59, 0.59, 3), -0.37, 0.37, { b: 0.03 }), `gold`, { bias: 0.06 });
    const [cx, cy] = magAt(1.7);
    both((e) => bowAt(g, cx, cy, 0.42 * e, 0.62, `gold`, e));
    add(piece(`footCandy`), `metal`, plate(magSide(2.58, 2.74, -0.6, 0.6, 3), -0.37, 0.37, { b: 0.05 }), `gold`, { bias: 0.02 });
    for (const name of [`mag`, `candy`]) for (let i = 0; i < 2; i++) sweet(piece(name), ...magAt(-0.02 + i * 0.2).slice(0, 2), i ? -0.07 : 0.06);

    // ---- Snow
    mound(piece(`snowStock`), [[-6, 1.04], [-4.8, 1.05], [-3.6, 1.02]], 0.26, 0.24, 1, 8);
    // On the carry handle: packed into the scoop, then heaped over both walls. It stops short of the sight.
    mound(piece(`snowCover`), [[-1.12, 2.1], [-0.4, 2.06], [0.3, 2.04]], 0.13, 0.16, 6, 0);
    mound(piece(`snowCover`), [[-1.1, 2.29], [-0.2, 2.2], [0.72, 2.08]], 0.26, 0.2, 4, 7);
    mound(piece(`snowHand`), [[1.98, 1.4], [3, 1.43], [4.2, 1.4]], 0.38, 0.2, 9, 6);

    // ---- Wrapping paper, ribbon and bow
    g = piece(`wrapHand`);
    add(g, `wrap`, across(oval(0.09), 1.92, 4.22, { b: 0.03 }), `paper`, { aux: (p) => [p.x, Math.atan2(Math.abs(p.z), p.y - 0.74) * 0.66 + 0.015, 0], crease: 1 });
    add(g, `cloth`, across(oval(0.12), 2.9, 3.16, { b: 0.02 }), `gold`, { bias: 0.02, crease: 1 });
    for (const x of [1.9, 4.12]) add(g, `cloth`, across(oval(0.115), x, x + 0.11, { b: 0.02 }), `gold`, { bias: -0.06, crease: 1 });
    both((e) => add(g, `cloth`, box(1.94, 4.18, 0.64, 0.86, 0.67 * e, 0.73 * e, 0.015), `gold`, { bias: -0.02 }));

    g = piece(`wrapStock`);
    add(g, `wrap`, plate([[-3.6, 1.06, 0.08], [-3.6, 0.26, 0.08], [-4.68, 0.13, 0.3], [-5.62, -1.04, 0.08], [-6.06, -1.0, 0.05], [-6.06, 1.07, 0.06]], -0.33, 0.33, { b: 0.06 }), `paper`, { aux: (p) => [p.x, p.y + p.z, 0] });
    add(g, `cloth`, plate([[-5.12, 1.1], [-5.12, -0.42], [-5.32, -0.68], [-5.32, 1.1]], -0.36, 0.36, { b: 0.03 }), `gold`, { bias: 0.02 });
    both((e) => add(g, `cloth`, box(-6.04, -3.62, 0.52, 0.7, 0.31 * e, 0.36 * e, 0.015), `gold`, { bias: -0.02 }));
    both((e) => bowAt(g, -5.22, 0.61, 0.42 * e, 0.8, `gold`, e));

    // A flat bow on a side face.
    function bowAt(g, x, y, z, size, tone, e = 1) {
      for (const t of [1, -1]) {
        add(g, `cloth`, torus(0.2, 0.085, 8, 16).scale(1.35 * size, 0.85 * size, size).rotateZ(0.4 * t).translate(x + 0.29 * t * size, y + 0.05 * size, z), tone, { bias: 0.08, crease: 1.5 });
        add(g, `cloth`, plate([[0, 0], [0.2 * t, -0.56], [0.32 * t, -0.44], [0.44 * t, -0.54], [0.14 * t, 0.02]].map(([a, b]) => [x + a * size, y + b * size]), z - 0.05 * e, z, { b: 0.01 }), tone, { bias: -0.02 });
      }
      add(g, `cloth`, ball(0.12 * size, 10, 8).translate(x, y + 0.03, z + 0.04 * e), tone, { bias: 0.14, crease: 1.5 });
    }
    g = piece(`bow`);
    for (const t of [1, -1]) {
      add(g, `cloth`, torus(0.25, 0.1, 8, 18).scale(1.45, 0.85, 1.5).rotateZ(0.5 * t).translate(3.02 + 0.38 * t, 1.81, 0), `gold`, { bias: 0.06, crease: 1.5 });
      add(g, `cloth`, torus(0.18, 0.08, 8, 16).scale(1.3, 0.85, 1.4).rotateY(Math.PI / 2).rotateX(-0.4 * t).translate(3.02, 1.77, 0.28 * t), `gold`, { bias: 0.02, crease: 1.5 });
    }
    add(g, `cloth`, ball(0.17, 12, 10).translate(3.02, 1.67, 0), `gold`, { bias: 0.14, crease: 1.5 });

    // ---- Bells under the stock
    const [bx, by] = seat.bellsHang;
    g = piece(`bell`);
    add(g, `cloth`, tube(V(bx, by, 0), V(bx, by - 0.4, 0), 0.035), `red`);
    for (const [x, z, y] of [[-0.17, 0.06, 0], [0.18, -0.06, -0.16]]) {
      const [cx, cy] = [bx + x, by - 0.6 + y];
      add(g, `metal`, ball(0.2, 16, 12).translate(cx, cy, z), `gold`, { bias: 0.06, crease: 1.5 });
      add(g, `metal`, torus(0.2, 0.028, 6, 18).rotateX(Math.PI / 2).translate(cx, cy, z), `gold`, { bias: -0.16, crease: 1.5 });
      both((e) => add(g, `flat`, box(cx - 0.022, cx + 0.022, cy - 0.16, cy - 0.05, z + 0.14 * e, z + 0.19 * e, 0.004), `rubber`));
    }

    // ---- Holly on the magazine well
    g = piece(`holly`);
    both((e) => {
      const half = [[0.12, 0.1], [0.17, 0.05], [0.26, 0.14], [0.31, 0.07], [0.4, 0.1], [0.52, 0]];
      const leaf = [[0, 0], ...half, ...half.slice(0, -1).reverse().map(([x, y]) => [x, -y])];
      for (const [turn, x, y] of [[0.35, 0.74, -0.3], [2.7, 0.66, -0.3], [-1.4, 0.7, -0.36]]) {
        add(g, `leaf`, plate(leaf, -0.018, 0.018, { b: 0.008 }).rotateZ(turn).translate(x, y, 0.45 * e), `green`, { bias: 0.04 });
        add(g, `leaf`, box(0.04, 0.44, -0.012, 0.012, 0.015 * e, 0.03 * e, 0.002).rotateZ(turn).translate(x, y, 0.45 * e), `green`, { bias: 0.24 });
      }
      for (const [x, y] of [[0.62, -0.26], [0.78, -0.26], [0.7, -0.4]]) add(g, `metal`, ball(0.085, 10, 8).translate(x, y, 0.5 * e), `red`, { bias: 0.12, crease: 1.5 });
    });

    // ---- Reindeer antlers, ears and nose
    const [ax, ay] = seat.antlerBase;
    // A branch through [x, y, z, thickness] points, mirrored to each side by `e`.
    const branch = (points, e) => {
      const path = curve(points.map(([x, y, z]) => V(ax + x, ay + y, z * e)));
      const [rings, sides] = [18, 9];
      const [pos, index] = [[], []];
      const up = V(0, 0, 1);
      for (let i = 0; i <= rings; i++) {
        const t = i / rings;
        const at = path.getPoint(t);
        const way = path.getTangent(t);
        const a = V().crossVectors(way, up).normalize();
        const b = V().crossVectors(way, a).normalize();
        const k = t * (points.length - 1);
        const j = Math.min(points.length - 2, Math.floor(k));
        const r = points[j][3] + (points[j + 1][3] - points[j][3]) * (k - j);
        for (let s = 0; s <= sides; s++) {
          const q = (s / sides) * Math.PI * 2;
          pos.push(at.x + (a.x * Math.cos(q) + b.x * Math.sin(q)) * r, at.y + (a.y * Math.cos(q) + b.y * Math.sin(q)) * r, at.z + (a.z * Math.cos(q) + b.z * Math.sin(q)) * r);
        }
      }
      for (let i = 0; i < rings; i++)
        for (let s = 0; s < sides; s++) {
          const n = i * (sides + 1) + s;
          const m = n + sides + 1;
          index.push(n, n + 1, m, m, n + 1, m + 1);
        }
      return mesh(pos, index);
    };
    g = piece(`hat`);
    add(g, `fur`, torus(0.27, 0.12, 10, 20).rotateX(Math.PI / 2).translate(ax, ay + 0.04, 0), `red`, { bias: 0.1, crease: 1.5 });
    both((e) => {
      // The far antler leans forward, so both can be seen from the side.
      const lean = e > 0 ? -0.12 : 0.42;
      const at = (x, y, z, r) => [x + lean * (y / 1.6 + 0.35), y, z, r];
      add(g, `wood`, branch([at(0, 0, 0.12, 0.12), at(-0.2, 0.42, 0.3, 0.115), at(-0.5, 0.95, 0.52, 0.1), at(-0.42, 1.5, 0.62, 0.075), at(-0.12, 1.86, 0.62, 0.03)], e), `wood`, { crease: 1.4 });
      add(g, `wood`, branch([at(-0.14, 0.32, 0.27, 0.09), at(0.14, 0.52, 0.34, 0.075), at(0.34, 0.86, 0.36, 0.028)], e), `wood`, { bias: 0.05, crease: 1.4 });
      add(g, `wood`, branch([at(-0.46, 0.86, 0.48, 0.085), at(-0.16, 1.06, 0.52, 0.07), at(0.06, 1.36, 0.52, 0.026)], e), `wood`, { bias: 0.05, crease: 1.4 });
      add(g, `wood`, branch([at(-0.48, 1.2, 0.58, 0.075), at(-0.78, 1.4, 0.64, 0.06), at(-0.92, 1.72, 0.64, 0.024)], e), `wood`, { bias: 0.03, crease: 1.4 });
      add(g, `fur`, ball(0.2, 12, 10).scale(1.75, 0.75, 0.5).rotateZ(-0.35).translate(ax - 0.42, ay + 0.1, 0.26 * e), `wood`, { crease: 1.5 });
      add(g, `cloth`, ball(0.13, 10, 8).scale(1.7, 0.65, 0.4).rotateZ(-0.35).translate(ax - 0.42, ay + 0.1, 0.34 * e), `red`, { bias: 0.2, crease: 1.5 });
    });
    add(piece(`nose`), `nose`, ball(0.31, 20, 16).translate(6.8, seat.bore, 0), `nose`, { crease: 1.5 });
  },
};
