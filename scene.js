{
  // The battle at the top of the page. Every figure is a model from the game, seen from closer to the ground.
  // A frame is [x, y, wide, high, foot x, foot y] in img/figures.webp.
  const A = {"grubbling":[[915,1515,131,174,77.2,168.2],[517,1515,140,177,77.2,173.2],[1050,1515,140,174,77.2,173.2],[1194,1515,131,168,77.2,168.2],[661,1515,131,176,77.2,173.2],[263,1515,131,181,77.2,173.2]],"cutpurse":[[398,1515,115,181,60.0,176.0],[132,1515,127,182,60.0,181.0],[1767,1298,127,184,60.0,181.0],[796,1515,115,175,60.0,176.0],[0,1515,128,183,60.0,181.0],[1635,1298,128,190,60.0,181.0]],"doorlout":[[1140,1298,161,197,58.2,186.4],[810,1298,161,200,58.2,191.4],[1305,1298,161,195,58.2,191.4],[1470,1298,161,191,58.2,186.4],[975,1298,161,198,58.2,191.4],[645,1298,161,206,58.2,191.4]],"tollogre":[[1173,0,250,343,112.5,319.2],[904,0,265,346,127.5,326.2],[0,410,265,337,127.5,326.2],[1020,410,250,327,112.5,319.2],[1427,0,237,343,99.5,326.2],[663,0,237,353,99.5,326.2]],"captain":[[642,410,182,330,104.5,317.8],[269,410,188,334,104.5,323.8],[828,410,188,330,104.5,323.8],[1479,410,182,321,104.5,317.8],[461,410,177,331,104.5,323.8],[1668,0,177,339,104.5,323.8]],"kessa":[[243,751,154,272,98.0,263.2],[1253,1041,233,225,172.0,216.2],[401,751,181,270,75.0,261.2],[1490,1041,299,225,75.0,216.2]],"bruma":[[205,1041,234,245,116.5,228.4],[443,1041,280,245,162.5,228.4],[727,1041,226,245,108.5,228.4],[957,1041,292,245,108.5,228.4]],"ilyr":[[1802,410,159,303,72.0,291.2],[1665,410,133,305,72.0,289.2],[0,751,239,286,72.0,279.2]],"tovin":[[1351,751,177,254,75.0,242.2],[1532,751,177,254,75.0,242.2],[1713,751,136,253,75.0,241.2]],"proud3":[[586,751,135,267,64.0,260.4],[725,751,135,267,64.0,260.4],[864,751,233,267,70.0,260.4],[1101,751,246,267,64.0,260.4]],"golem":[[1274,410,201,324,87.0,308.6],[0,1041,201,253,87.0,237.6]],"volley":[[0,0,277,406,138.0,377.4]],"mages2":[[472,0,187,387,96.0,366.4],[281,0,187,394,96.0,373.4]],"skimble":[[385,1298,126,210,55.0,207.0],[1793,1041,131,213,60.0,210.0],[0,1298,131,213,60.0,210.0],[515,1298,126,210,55.0,207.0],[135,1298,121,213,50.0,210.0],[260,1298,121,213,50.0,210.0]]};
  // The red dragon and its fire, in img/emberwing.webp: [x, y, wide, high, middle x, middle y, mouth x, mouth y]; the fire stands on its mouth or foot
  const E = {"dragon":[[0,0,570,310,334.0,147.0,192.0,37.7],[574,0,578,287,342.0,201.0,192.0,36.8],[1156,0,583,374,347.0,290.0,192.2,34.5],[1743,0,585,437,349.0,356.0,192.5,31.3],[0,441,585,449,348.0,371.0,192.8,28.1],[589,441,581,419,344.0,344.0,193.0,25.8],[1174,441,575,342,338.0,267.0,193.1,25.0],[1753,441,569,313,332.0,159.0,193.0,25.8],[0,894,564,424,327.0,163.0,192.8,28.1],[568,894,560,477,324.0,164.0,192.5,31.3],[1132,894,560,443,324.0,159.0,192.2,34.5],[1696,894,564,385,328.0,152.0,192.0,36.8]],"jet":[[0,1375,438,411,391.7,26.9],[442,1375,438,411,391.7,26.9],[884,1375,438,411,391.7,26.9],[1326,1375,438,411,391.7,26.9],[1768,1375,438,411,391.7,26.9],[0,1790,438,411,391.7,26.9],[442,1790,438,411,391.7,26.9],[884,1790,438,411,391.7,26.9],[1326,1790,438,411,391.7,26.9],[1768,1790,438,411,391.7,26.9],[0,2205,438,411,391.7,26.9],[442,2205,438,411,391.7,26.9],[884,2205,438,411,391.7,26.9],[1326,2205,438,411,391.7,26.9]],"blaze":[[1768,2205,115,200,57.5,200],[1887,2205,115,200,57.5,200],[2006,2205,115,200,57.5,200],[2125,2205,115,200,57.5,200],[2244,2205,115,200,57.5,200],[0,2620,115,200,57.5,200],[119,2620,115,200,57.5,200],[238,2620,115,200,57.5,200],[357,2620,115,200,57.5,200],[476,2620,115,200,57.5,200],[595,2620,115,200,57.5,200],[714,2620,115,200,57.5,200],[833,2620,115,200,57.5,200],[952,2620,115,200,57.5,200],[1071,2620,115,200,57.5,200],[1190,2620,115,200,57.5,200]]};
  const top = document.getElementById('top'), canvas = document.getElementById('battle'), g = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const load = src => { const i = new Image(); i.src = src; return i; };
  const art = load('img/figures.webp'), fire = load('img/fire.webp'), bits = load('img/bits.webp'), red = load('img/emberwing.webp');
  let awake = false;  // the dragon comes as soon as its picture is there, the battle does not wait for it
  red.decode().then(() => { awake = true; }).catch(() => {});
  const rnd = (a, b) => a + Math.random() * (b - a), pick = list => list[Math.floor(Math.random() * list.length)];

  // Two versions of the painting: [left, top, wide, high] in its own dots
  const WIDE = [0, 0, 2400, 1114], TALL = [1190, -330, 900, 1444];
  let tall, scale, ox, oy, left, right, W, H, front, size, us, foes = [], shots = [], fx = [], clock = 0, spawn = 0, flame = 2.5, dragon = null, next = 5;

  const KINDS = {grubbling: [62, 2, 1], cutpurse: [84, 2, 1], doorlout: [50, 4, 1.05], tollogre: [42, 9, 1.05], captain: [48, 6, 1]}; // pace, blows it takes, size
  const CROWD = ['grubbling', 'grubbling', 'grubbling', 'cutpurse', 'cutpurse', 'doorlout', 'doorlout', 'tollogre', 'captain'];

  const lay = () => {
    const box = top.querySelector('.scene').getBoundingClientRect(), dots = Math.min(devicePixelRatio || 1, 2);
    W = box.width; H = box.height;
    canvas.width = W * dots; canvas.height = H * dots;
    const was = tall;
    tall = matchMedia('(max-aspect-ratio:1/1)').matches;
    const p = tall ? TALL : WIDE;
    scale = Math.max(W / p[2], H / p[3]);
    ox = -p[0] * scale + (W - p[2] * scale) * (tall ? .5 : .8);
    oy = -p[1] * scale + (H - p[3] * scale) * (tall ? 1 : W > H * 2.1 ? .85 : .62);
    left = -ox / scale; right = (W - ox) / scale;
    g.setTransform(scale * dots, 0, 0, scale * dots, ox * dots, oy * dots);
    if (was === tall && us) return;
    size = tall ? 1.08 : 1.15;
    front = tall ? 1590 : 1340;
    // who, x, y, size, seconds between blows, reach, kind of blow
    us = (tall
      ? [['mages2', 1985, 925, 1.15, 2.6, 0, 'ice'], ['golem', 1800, 955, 1.2, 3.4, 230, 'slam'], ['ilyr', 1925, 1030, 1.1, 3.1, 0, 'fire'], ['kessa', 1705, 1006, 1.15, 1.25, 190, 'cut'], ['bruma', 1815, 1066, 1.1, 2.1, 230, 'slam']]
      : [['volley', 1880, 905, 1.12, 1.4, 0, 'arrow'], ['mages2', 2150, 925, 1.2, 2.4, 0, 'ice'], ['golem', 1655, 935, 1.2, 3.3, 270, 'slam'], ['proud3', 1450, 962, 1.1, 1.7, 200, 'cut'], ['ilyr', 1990, 1022, 1.15, 3.1, 0, 'fire'], ['kessa', 1500, 1034, 1.25, 1.2, 230, 'cut'], ['tovin', 1815, 1066, 1.2, 1.5, 0, 'arrow'], ['bruma', 1655, 1080, 1.2, 2.1, 250, 'slam']]
    ).map(([who, x, y, big, every, reach, blow], i) => ({who, x, y, big, every, reach, blow, t: i * .37 % every, done: false}));
    foes = []; shots = []; fx = []; dragon = null; next = 7.5;
    for (let i = 0; i < (tall ? 12 : 24); i++) recruit(rnd(left - 100, front));
    for (let i = 0; i < 120; i++) step(1 / 30);
  };

  const recruit = x => {
    let who = pick(CROWD);
    if (KINDS[who][1] > 5 && foes.filter(f => f.who === who).length > (tall ? 0 : 1)) who = 'grubbling';
    const [pace, hp, big] = KINDS[who];
    foes.push({who, x, y: rnd(948, 1078), pace: pace * rnd(.85, 1.15), hp, big: big * size, t: Math.random() * 6, stop: rnd(-70, 70), hurt: 0, fly: null});
  };
  const strike = (f, power, push = 1) => {
    if (f.fly) return;
    f.hp -= power; f.hurt = .22;
    fx.push({kind: 'star', x: f.x + rnd(-10, 20), y: f.y - 95 * f.big, t: 0, last: .28});
    if (f.hp > 0) { f.x -= 26 * push; return; }
    f.fly = {vx: -rnd(190, 430) * push, vy: -rnd(420, 720) * push, turn: -rnd(4, 9), a: 0, up: 0};
  };
  const near = (x, reach) => foes.filter(f => !f.fly && f.x > x - reach && f.x < x + 40);
  const lead = () => foes.filter(f => !f.fly && f.x > left + 60).sort((a, b) => b.x - a.x);
  const dust = (x, y, n = 5) => { for (let i = 0; i < n; i++) fx.push({kind: 'dust', x: x + rnd(-40, 40), y: y + rnd(-8, 8), vx: rnd(-50, 50), vy: rnd(-46, -8), t: 0, last: rnd(.5, .9), big: rnd(60, 110)}); };
  const burst = (x, y) => {
    fx.push({kind: 'pillar', x, y, t: 0, last: 1.5});
    for (let i = 0; i < 16; i++) fx.push({kind: 'ember', x: x + rnd(-60, 60), y: y - rnd(0, 120), vx: rnd(-90, 90), vy: rnd(-330, -120), t: 0, last: rnd(.8, 1.7), big: rnd(14, 34)});
    for (const f of foes) if (Math.abs(f.x - x) < 135) strike(f, 3, 1.15);
  };

  const blow = u => {
    const from = {x: u.x - 60 * u.big, y: u.y - (u.who === 'volley' ? 285 : u.who === 'mages2' ? 300 : 105) * u.big};
    if (u.blow === 'cut') for (const f of near(u.x, u.reach).slice(0, 2)) strike(f, 1);
    if (u.blow === 'slam') { const hit = near(u.x, u.reach); if (hit.length) dust(u.x - 120, u.y, 7); for (const f of hit.slice(0, 4)) strike(f, 2, 1.1); }
    if (u.blow === 'arrow') { const list = lead(), n = u.who === 'volley' ? 2 : 1; for (let i = 0; i < n; i++) { const f = list[Math.floor(Math.random() * Math.min(list.length, 9))]; if (f) shots.push({kind: 'arrow', x0: from.x, y0: from.y + i * 12, f, t: -i * .06, last: .55, x: from.x, y: from.y}); } }
    if (u.blow === 'ice') { const f = pick(lead().slice(0, 8)); if (f) shots.push({kind: 'ice', x0: u.x, y0: from.y, f, t: 0, last: .5, x: u.x, y: from.y}); }
    if (u.blow === 'fire') { const list = lead().filter(f => f.x < front + 30); if (list.length > 2) { const f = pick(list.slice(2, 12)) || list[2]; burst(f.x, f.y + 6); } }
  };

  const step = dt => {
    clock += dt;
    const most = tall ? 15 : 30;
    if ((spawn -= dt) < 0 && foes.length < most) { recruit(left - rnd(60, 200)); spawn = tall ? .26 : .17; }
    for (const f of foes) {
      f.hurt = Math.max(0, f.hurt - dt);
      if (f.fly) {
        const v = f.fly; v.vy += 1500 * dt; f.x += v.vx * dt; v.up += v.vy * dt; v.a += v.turn * dt;
        if (v.up > 0 && v.vy > 0) { f.gone = true; dust(f.x, f.y, 3); }
        continue;
      }
      const goal = front + f.stop;
      if (f.x < goal) { f.x += f.pace * 1.35 * dt; f.t += dt * f.pace / 7; } else f.t += dt * 7;
    }
    foes = foes.filter(f => !f.gone);
    for (const u of us) {
      u.t += dt;
      if (u.t > u.every * .84 && !u.done) { u.done = true; blow(u); }
      if (u.t > u.every) { u.t = 0; u.done = false; }
    }
    for (const s of shots) {
      s.t += dt; const k = Math.max(0, s.t / s.last), x1 = s.f.x, y1 = s.f.y - 70 * s.f.big, px = s.x, py = s.y;
      s.x = s.x0 + (x1 - s.x0) * k; s.y = s.y0 + (y1 - s.y0) * k - (s.kind === 'arrow' ? 150 : 40) * 4 * k * (1 - k); s.a = Math.atan2(s.y - py, s.x - px);
      if (k >= 1) { s.gone = true; strike(s.f, s.kind === 'ice' ? 2 : 1, .8); }
    }
    shots = shots.filter(s => !s.gone);
    if (!dragon && awake && (next -= dt) < 0) dragon = {x: right + 420, t: 0, jet: 0, lit: 0};
    if (dragon) {
      const d = dragon, big = d.big = tall ? .85 : 1; d.t += dt; d.x -= (tall ? 380 : 470) * dt; d.y = 1030 - 438 * big + 16 * Math.sin(d.t * 2);
      const [,,,,,, mx, my] = d.frame = E.dragon[Math.floor(d.t * 15) % E.dragon.length];
      d.mx = d.x - mx * big; d.my = d.y + my * big;
      const to = d.mx - 240 * big, hot = to < front - 30 && d.x > left + 330 * big;  // only when it is past our own side
      d.jet = Math.max(0, Math.min(1, d.jet + (hot ? 4 : -5) * dt));
      if (d.jet > .9) {
        if ((d.lit -= dt) < 0) { d.lit = .1; fx.push({kind: 'blaze', x: to + rnd(-20, 30), y: rnd(962, 1072), t: 0, last: rnd(1.3, 2), big: rnd(.55, 1), n: Math.floor(rnd(0, 16))}); }
        for (const f of foes) if (!f.fly && Math.abs(f.x - to) < 90 * big && Math.random() < 9 * dt) strike(f, 2, .8);
      }
      if (d.x < left - 460) { dragon = null; next = 9; }
    }
    for (const e of fx) { e.t += dt; if (e.vx) e.x += e.vx * dt; if (e.vy) e.y += e.vy * dt; if (e.kind === 'ember') e.vy += 130 * dt; }
    fx = fx.filter(e => e.t < e.last);
  };

  const figure = (who, n, x, y, big, flip = 1, turn = 0) => {
    const [sx, sy, w, h, ax, ay] = A[who][n % A[who].length];
    g.save(); g.translate(x, y);
    if (turn) { g.translate(0, -h * .5 * big); g.rotate(turn); g.translate(0, h * .5 * big); }
    g.scale(big * flip, big); g.drawImage(art, sx, sy, w, h, -ax, -ay, w, h); g.restore();
  };
  const bit = (col, row, x, y, big, turn = 0) => { g.save(); g.translate(x, y); if (turn) g.rotate(turn); g.drawImage(bits, col * 72, row * 72, 72, 72, -big / 2, -big / 2, big, big); g.restore(); };
  const flare = (what, n, x, y, wide, high) => { const [sx, sy, w, h, ax, ay] = E[what][n % E[what].length]; g.save(); g.translate(x, y); g.scale(wide / .8, high / .8); g.drawImage(red, sx, sy, w, h, -ax, -ay, w, h); g.restore(); };
  const glow = (x, y, r, strong) => { const c = g.createRadialGradient(x, y, 0, x, y, r); c.addColorStop(0, `rgba(255,120,36,${strong})`); c.addColorStop(1, 'rgba(255,90,20,0)'); g.fillStyle = c; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const shade = (x, y, r) => { g.fillStyle = 'rgba(24,30,14,.34)'; g.beginPath(); g.ellipse(x, y, r, r * .2, 0, 0, 7); g.fill(); };
  const BIG = {grubbling: 48, cutpurse: 46, doorlout: 62, tollogre: 80, captain: 62, volley: 104, mages2: 80, golem: 84, kessa: 46, bruma: 72, ilyr: 50, tovin: 40, proud3: 46};

  const draw = () => {
    g.clearRect(left - 9, -400, right - left + 18, 1600);
    if (!tall) { const y = 924; shade(left + 170, y, 70); figure('skimble', Math.floor(clock * 6), left + 170 + 12 * Math.sin(clock * .7), y, 1.75); }
    const all = [...us.map(u => [u.y, u]), ...foes.map(f => [f.y, f]), ...fx.filter(e => e.kind === 'pillar' || e.kind === 'blaze').map(e => [e.y + 1, e])].sort((a, b) => a[0] - b[0]);
    for (const [, o] of all) if (o.who) shade(o.x, o.y - 2, BIG[o.who] * o.big * (o.fly ? .7 : 1));
    for (const [, o] of all) {
      if (o.kind === 'pillar') {
        const k = o.t / o.last, n = Math.floor(o.t * 14) % 12, grow = Math.min(1, k * 7) * Math.min(1, (1 - k) * 4), w = 250, h = 366 * grow;
        const glow = g.createRadialGradient(o.x, o.y, 10, o.x, o.y, 260); glow.addColorStop(0, `rgba(255,190,70,${.55 * grow})`); glow.addColorStop(1, 'rgba(255,150,40,0)');
        g.fillStyle = glow; g.fillRect(o.x - 260, o.y - 260, 520, 520);
        g.drawImage(fire, n % 6 * 208, Math.floor(n / 6) * 304, 208, 304, o.x - w / 2, o.y - h, w, h);
      } else if (o.kind === 'blaze') {
        const k = o.t / o.last, live = Math.min(1, o.t * 6) * Math.min(1, (1 - k) * 2.2);
        g.globalAlpha = Math.min(1, live * 1.6); flare('blaze', Math.floor(o.t * 13) + o.n, o.x, o.y, o.big * 1.25, o.big * 1.25 * (.35 + .65 * live)); g.globalAlpha = 1;
      }
      else if (o.every) {
        const frames = A[o.who].length, k = o.t / o.every, n = frames === 1 ? 0 : k > .84 ? frames - 1 : frames === 2 ? 0 : k > .77 ? frames - 2 : k > .5 ? 1 : 0;
        figure(o.who, n, o.x, o.y + (frames > 2 ? 2 * Math.sin(clock * 3 + o.x) : 0), o.big, -1);
      } else if (o.fly) figure(o.who, 2, o.x, o.y + o.fly.up, o.big, 1, o.fly.a);
      else { figure(o.who, Math.floor(o.t), o.x, o.y - Math.abs(Math.sin(o.t * 1.05)) * 7, o.big); if (o.hurt > 0) { g.globalAlpha = o.hurt * 2; bit(3, 2, o.x + 30, o.y - 90 * o.big, 0); g.globalAlpha = 1; } }
    }
    for (const s of shots) {
      if (s.t < 0) continue;
      if (s.kind === 'ice') { bit(0, 2, s.x, s.y, 74, s.a + Math.PI / 2); continue; }
      g.save(); g.translate(s.x, s.y); g.rotate(s.a); g.lineCap = 'round'; g.strokeStyle = '#14263a'; g.lineWidth = 9; g.beginPath(); g.moveTo(-34, 0); g.lineTo(26, 0); g.stroke(); g.strokeStyle = '#e9c48a'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#f4f7fb'; g.beginPath(); g.moveTo(40, 0); g.lineTo(20, -8); g.lineTo(20, 8); g.fill(); g.restore();
    }
    if (dragon && dragon.frame) {
      const d = dragon, [sx, sy, w, h, ax, ay] = d.frame, to = d.mx - 240 * d.big;
      g.fillStyle = 'rgba(20,24,30,.16)'; g.beginPath(); g.ellipse(d.x + 40, 1040, 190 * d.big, 24, 0, 0, 7); g.fill();
      g.save(); g.translate(d.x, d.y); g.scale(-d.big, d.big); g.drawImage(red, sx, sy, w, h, -ax, -ay, w, h); g.restore();
      if (d.jet > 0) {
        g.globalCompositeOperation = 'lighter'; glow(d.mx, d.my, 90 * d.big, .7 * d.jet); glow(to, 990, 330 * d.big, .45 * d.jet); g.globalCompositeOperation = 'source-over';
        g.globalAlpha = Math.min(1, d.jet * 2); flare('jet', Math.floor(d.t * 18), d.mx, d.my, d.big * (.5 + .5 * d.jet), d.big * (.3 + .7 * d.jet)); g.globalAlpha = 1;
      }
    }
    for (const e of fx) {
      const k = e.t / e.last;
      if (e.kind === 'dust') { g.globalAlpha = .75 * (1 - k); bit(2, 3, e.x, e.y, e.big * (1 + k)); }
      if (e.kind === 'ember') { g.globalAlpha = 1 - k; bit(Math.floor(e.big) % 4, 0, e.x, e.y, e.big); }
      if (e.kind === 'star') { g.globalAlpha = 1 - k; bit(0, 3, e.x, e.y, 60 + 90 * k, k); }
      g.globalAlpha = 1;
    }
  };

  let before = 0, seen = true;
  const run = now => {
    const dt = Math.min(.05, (now - before) / 1000 || 0); before = now;
    if (seen && !document.hidden) { step(dt); draw(); }
    if (!still) requestAnimationFrame(run);
  };
  Promise.all([art, fire, bits].map(i => i.decode())).then(() => {
    lay(); draw(); canvas.classList.add('on');
    addEventListener('resize', () => { lay(); draw(); });
    new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(canvas);
    if (!still) requestAnimationFrame(run);
  }).catch(() => {});  // without the figures the painting stands alone
}
