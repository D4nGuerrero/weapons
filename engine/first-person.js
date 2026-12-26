// First-person view: camera, hands, night scene, crosshair and ammo.
// patch.mjs puts this file inside each weapon's bundle and passes `host`, its link to the engine.
//
// Gun axes: x to the muzzle, y up, z to the shooter's right.
const FPS_FOVS = [75, 90, 110]
const FPS_LOOK = [0.35, 0.17] // how far you can look sideways and up or down, in radians
const FPS_DEPTH = 5 // camera distance from the middle of the scene, so the gun stays in the light

// Two mittens with sleeves, as parts of the gun.
function fpsArms(kit, piece, cfg) {
  const { ball, torus, limb, V } = kit
  const add = (g, ...a) => g.next().add(...a)
  const soft = { crease: 1.5 }
  const sleeve = (g, wrist, elbow, r) => {
    const way = V(...elbow).sub(V(...wrist)).normalize()
    const cuff = V(...wrist).addScaledVector(way, 0.12)
    add(g, 'cloth', limb(V(...wrist), V(...elbow), r, r * 1.7), 'red', soft)
    add(g, 'fur', limb(cuff.clone().addScaledVector(way, -0.2), cuff.clone().addScaledVector(way, 0.24), r * 1.32, r * 1.36), 'snow', { ...soft, bias: 0.08 })
  }
  const finger = (g, a, b, r) => {
    add(g, 'cloth', limb(V(...a), V(...b), r, r), 'green', soft)
    add(g, 'cloth', ball(r, 12, 10).translate(...a), 'green', soft)
    add(g, 'cloth', ball(r, 12, 10).translate(...b), 'green', soft)
  }

  // Right hand, on the grip
  let g = piece('armRight')
  const [gx, gy] = cfg.grip
  add(g, 'cloth', ball(0.5, 18, 14).scale(0.98, 1.12, 0.92).rotateZ(-0.35).translate(gx - 0.08, gy + 0.02, 0.1), 'green', soft)
  for (let i = 0; i < 3; i++) finger(g, [gx + 0.32 - i * 0.12, gy + 0.18 - i * 0.27, 0.42], [gx + 0.36 - i * 0.12, gy + 0.18 - i * 0.27, -0.3], 0.165)
  finger(g, [gx + 0.1, gy + 0.55, 0.5], [gx + 1.02, gy + 0.6, 0.36], 0.15) // trigger finger
  finger(g, [gx - 0.2, gy + 0.5, -0.36], [gx + 0.5, gy + 0.56, -0.46], 0.16) // thumb
  sleeve(g, [gx - 0.5, gy - 0.3, 0.22], [gx - 5.2, gy - 3.7, 2.3], 0.4)

  // Left hand, under the handguard
  g = piece('armLeft')
  const { x, bottom, half } = cfg.hand
  add(g, 'cloth', ball(0.6, 18, 14).scale(1.08, 0.62, (half + 0.2) / 0.6).translate(x, bottom - 0.16, -0.05), 'green', soft)
  for (let i = 0; i < 4; i++) finger(g, [x - 0.45 + i * 0.3, bottom - 0.02, half + 0.02], [x - 0.42 + i * 0.3, bottom + 0.5, half + 0.12], 0.16)
  finger(g, [x - 0.15, bottom - 0.05, -half - 0.02], [x + 0.35, bottom + 0.62, -half - 0.14], 0.18) // thumb
  sleeve(g, [x - 0.55, bottom - 0.4, -half * 0.5], [x - 6.4, bottom - 4, -2.6], 0.4)
}

// A snowy night, drawn once as a wide picture that slides as you look around.
function fpsScene(w, h) {
  const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h })
  const c = canvas.getContext('2d')
  let seed = 11
  const rnd = (a = 0, b = 1) => a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a)
  const put = (color, x, y, a = 1, b = 1) => { c.fillStyle = color; c.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b)) }
  const mid = Math.round(h / 2)
  const cx = w / 2
  // Bands of colour with dithered edges
  const bands = (colors, from, to) => {
    for (let y = from; y < to; y++)
      for (let x = 0; x < w; x++) {
        const t = ((y - from) / (to - from)) * (colors.length - 1) + (((x * 7 + y * 13 + ((x * y) % 5)) % 16) / 16 - 0.5) * 0.7
        put(colors[Math.max(0, Math.min(colors.length - 1, Math.round(t)))], x, y)
      }
  }
  bands(['#070a1c', '#0a1027', '#0f1734', '#152044', '#1d2b57', '#28396c', '#384b82'], 0, mid)
  for (let i = 0; i < (w * mid) / 420; i++) put(['#5a6ca8', '#93a5dc', '#e8efff'][Math.floor(rnd(0, 3))], rnd(0, w), rnd(0, mid * 0.82))
  // Moon
  const [mx, my, mr] = [cx + w * 0.15, mid - h * 0.27, h * 0.034]
  for (let y = -mr * 3; y <= mr * 3; y++)
    for (let x = -mr * 3; x <= mr * 3; x++) {
      const d = Math.hypot(x, y) / mr
      if (d < 1) put(d > 0.82 || Math.hypot(x + mr * 0.35, y - mr * 0.1) < mr * 0.24 ? '#d3dcf5' : '#fbfaee', mx + x, my + y)
      else if (d < 2.8 && (Math.round(x) + Math.round(y)) % 2 === 0 && rnd() > d / 2.8) put('#34477f', mx + x, my + y)
    }
  // Mountains with snow on top
  const ridge = (height, rough, rock, snow, line) => {
    const p = rnd(0, 99)
    for (let x = 0; x < w; x++) {
      const u = x / h
      const top = height * h * (0.55 + 0.45 * Math.sin(u * 3.1 * rough + p) * Math.sin(u * 5.3 * rough + p * 2)) + Math.abs(((u * 14 * rough + p) % 2) - 1) * h * 0.02
      const y = mid - top
      put(rock, x, y, 1, top + 1)
      const cap = top * line + (((x * 7) % 5) - 2)
      if (cap > 0) put(snow, x, y, 1, cap)
    }
  }
  ridge(0.17, 1, '#25335f', '#6f83bd', 0.4)
  ridge(0.1, 1.7, '#1a254b', '#4c5f98', 0.25)
  // Ground
  bands(['#6578b4', '#7f93ca', '#98acdc', '#b0c2ea', '#c4d3f3', '#d3dff8', '#dfe8fc'], mid, h)
  // A trodden path to the middle of the view
  for (let y = mid + 2; y < h; y++) {
    const t = (y - mid) / (h - mid)
    const wide = 2 + t * h * 0.3
    const at = cx + Math.sin(t * 5) * h * 0.05 * t
    for (let x = -wide; x < wide; x++) if ((Math.round(x) + y) % 2 === 0 || Math.abs(x) < wide * 0.8) if (rnd() > 0.45) put(t < 0.3 ? '#7688c0' : '#a3b5df', at + x, y)
  }
  const pine = (x, y, size) => {
    const near = size > h * 0.13
    const [dark, body, light, snow] = near ? ['#0a1a20', '#12303a', '#1c4750', '#dbe6fb'] : ['#0d1a2f', '#14283f', '#1c3850', '#94a8d6']
    for (let s = -size * 0.42; s < size * 0.42; s++) if ((Math.round(s) + Math.round(y)) % 2) put('#6b7eb6', x + s, y, 1, Math.max(1, size * 0.03))
    put('#1a1216', x - size * 0.03, y - size * 0.1, Math.max(1, size * 0.06), size * 0.12)
    for (let tier = 0; tier < 5; tier++) {
      const base = y - size * 0.08 - tier * size * 0.17
      const half = size * (0.32 - tier * 0.055)
      for (let r = 0; r < size * 0.25; r++) {
        const k = half * (1 - r / (size * 0.26))
        for (let s = -k; s <= k; s++) {
          const edge = r < size * 0.045 && rnd() < 0.6
          put(edge ? dark : s < -k * 0.35 ? light : s > k * 0.45 ? dark : body, x + s, base - r)
        }
        if (r > size * 0.05 && r < size * 0.16) put(snow, x - k, base - r, k * rnd(0.25, 0.6), 1)
      }
    }
    put(snow, x - size * 0.02, y - size * 1.0, Math.max(1, size * 0.04), size * 0.05)
  }
  for (let i = 0; i < w / 9; i++) pine(rnd(0, w), mid + rnd(1, h * 0.012), h * rnd(0.045, 0.08))
  // Cabin, clear of the snowman on narrow screens too
  const cabin = cx - Math.max(w * 0.17, h * 0.2)
  {
    const s = h * 0.0026
    const [x, y] = [cabin, mid + h * 0.045]
    const box = (color, a, b, cw, ch) => put(color, x + a * s, y + b * s, Math.max(1, cw * s), Math.max(1, ch * s))
    box('#2b1713', 0, -26, 48, 26)
    for (let i = 0; i < 5; i++) box(i % 2 ? '#4a2a1f' : '#5c3626', 0, -26 + i * 5.2, 48, 4)
    for (let i = 0; i < 20; i++) box(i > 16 ? '#8fa3d4' : '#e6eefc', -6 + i * 1.5, -26 - i, 60 - i * 3, 1.6)
    box('#33201c', 36, -48, 6, 14)
    box('#e6eefc', 35, -50, 8, 3)
    for (const a of [6, 33]) { box('#ffb83d', a, -19, 9, 9); box('#fff0a8', a + 1, -18, 4, 4); box('#2b1713', a + 4, -19, 1.2, 9) }
    box('#1d0f0d', 20, -17, 9, 17)
    box('#2f8f4a', 21.5, -14, 6, 5)
    for (let i = 0; i < 12; i++) box(['#ff4a4a', '#ffd34a', '#5ce07a', '#62aaff'][i % 4], -3 + i * 4.8, -25 + (i % 2), 1.8, 1.8)
    for (const a of [4, 31]) for (let r = 0; r < 60; r++) box('#e6cfae', a + rnd(-3, 15), 2 + rnd(0, 8), 1, 1)
    for (let i = 0; i < 26; i++) box('#3c4d84', 37 + Math.sin(i / 3) * 2 + i * 0.4, -53 - i * 2, 3 + i * 0.2, 2.6)
  }
  for (let i = 0; i < w / 22; i++) {
    const x = rnd(0, w)
    if (Math.abs(x - cx) > h * 0.16 && Math.abs(x - cabin - h * 0.06) > h * 0.13) pine(x, mid + h * rnd(0.03, 0.06), h * rnd(0.12, 0.2))
  }
  for (const [x, y, size] of [[-0.6, 0.16, 0.5], [0.66, 0.15, 0.46], [-0.95, 0.12, 0.42], [1.02, 0.17, 0.52], [0.46, 0.08, 0.27]]) pine(cx + x * h, mid + y * h, size * h)
  // Snowman, straight ahead
  {
    const [x, y, s] = [cx, mid + h * 0.055, h * 0.0024]
    const round = (by, r) => {
      for (let j = -r * s; j <= r * s; j++) for (let i = -r * s; i <= r * s; i++) {
        const d = Math.hypot(i, j)
        if (d <= r * s) put(i + j > r * s * 0.7 ? '#8ea2d4' : i + j > 0 ? '#c9d7f5' : '#ffffff', x + i, y - by * s + j)
      }
    }
    round(8, 10); round(22, 7.5); round(33, 5.5)
    const box = (color, a, b, cw, ch) => put(color, x + a * s, y - b * s, Math.max(1, cw * s), Math.max(1, ch * s))
    box('#c22a34', -6, 29, 12, 3); box('#c22a34', 2, 27, 3, 7)
    box('#15161f', -3, 36, 1.6, 1.6); box('#15161f', 2, 36, 1.6, 1.6); box('#ff8a2a', -1, 34, 5, 1.6)
    box('#15161f', -6, 40, 12, 2); box('#15161f', -4, 47, 8, 8)
    box('#4a2a1f', -15, 25, 8, 1.4); box('#4a2a1f', 7, 25, 8, 1.4)
  }
  return canvas
}

function firstPerson(host, cfg) {
  const { V, Q, canvas, camera, near } = host
  const [xAxis, yAxis, zAxis] = [V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)]
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
  const el = (tag, cls, parent, text = '') => { const n = document.createElement(tag); n.className = cls; n.textContent = text; parent?.append(n); return n }

  let aimHeld = false
  let aimOn = false
  let firing = false
  let walking = false
  let hud = true
  let fov = 1
  let ammo = cfg.rounds
  let refill = false
  const s = { aim: 0, rise: 0, walk: 0, step: 0, yaw: 0, pitch: 0, lagX: 0, lagY: 0, spread: 0, time: 0 }
  const want = { yaw: 0, pitch: 0 }
  const q = new Q()
  const turn = new Q()
  const place = V()
  const eye = V()
  const swing = V()
  const path = V()
  let v = 50 // vertical field of view, degrees

  // ---- Page elements
  const back = el('div', 'fps-back', null)
  const flakes = el('canvas', 'fps-flakes', back)
  const snow = Array.from({ length: 110 }, () => [Math.random(), Math.random(), 0.4 + Math.random()])
  let scene = null
  const ui = el('div', 'fps-hud', null)
  const cross = el('div', 'fps-cross', ui)
  for (let i = 0; i < 4; i++) el('i', '', cross)
  const count = el('div', 'fps-ammo', ui)
  const left = el('b', '', count)
  el('span', '', count, `/ ${cfg.rounds}`)
  const touch = matchMedia('(pointer: coarse)').matches
  el('p', 'fps-hint', ui, touch ? 'Drag to look. Tap to fire.' : 'Move the mouse to look. Click to fire. Hold right click to aim. R reloads.')
  const bar = el('div', 'fps-bar', null)
  bar.setAttribute('role', 'group')
  bar.setAttribute('aria-label', 'First person options')
  const button = (text, title, act) => {
    const b = el('button', '', bar, text)
    b.type = 'button'
    b.title = title
    b.addEventListener('click', () => { act(b); b.blur(); show() })
    return b
  }
  const buttons = {
    aim: button('Aim', 'Aim down the sights (Q, or hold right click)', () => { aimOn = !aimOn }),
    walk: button('Walk', 'Walking movement (G)', () => { walking = !walking }),
    hud: button('HUD', 'Crosshair and ammo (H)', () => { hud = !hud }),
    fov: button('', 'Field of view', () => { fov = (fov + 1) % FPS_FOVS.length }),
  }
  const show = () => {
    buttons.aim.setAttribute('aria-pressed', aimOn)
    buttons.walk.setAttribute('aria-pressed', walking)
    buttons.hud.setAttribute('aria-pressed', hud)
    buttons.fov.textContent = `FOV ${FPS_FOVS[fov]}`
    ui.classList.toggle('bare', !hud)
    left.textContent = refill ? '--' : ammo
    count.classList.toggle('low', ammo <= cfg.rounds / 5)
  }

  const arms = (on) => { for (const g of host.groups()) g.armRight.visible = g.armLeft.visible = on }
  arms(false)

  const draw = () => {
    scene?.remove()
    scene = fpsScene(Math.ceil((innerWidth * 1.9) / 3), Math.ceil((innerHeight * 1.9) / 3))
    scene.className = 'fps-scene'
    back.prepend(scene)
    flakes.width = Math.ceil(innerWidth / 3)
    flakes.height = Math.ceil(innerHeight / 3)
  }

  const look = (x, y) => {
    want.yaw = Math.max(-1, Math.min(1, x)) * FPS_LOOK[0]
    want.pitch = Math.max(-1, Math.min(1, y)) * FPS_LOOK[1]
  }
  const fingers = new Map()
  // With one mouse button held, the browser reports the other one as a move, not a press
  const mouse = (e) => {
    aimHeld = !!(e.buttons & 2)
    if (e.buttons & 1) {
      if (!firing && e.button === 0) { firing = true; host.shoot(); host.hold(true) }
    } else if (firing) stop()
  }
  const stop = () => { firing = false; host.hold(false) }

  const self = {
    on: false,

    enter() {
      if (self.on) return
      host.prepare()
      self.on = true
      Object.assign(s, { aim: 0, rise: 0, yaw: 0, pitch: 0, lagX: 0, lagY: 0, spread: 0 })
      look(0, 0)
      aimHeld = aimOn = false
      refill = false
      ammo = cfg.rounds
      draw()
      document.body.append(back, ui, bar)
      document.body.classList.add('fps')
      near.value = 0.3
      host.cut(1)
      arms(true)
      show()
    },

    leave() {
      if (!self.on) return
      self.on = false
      fingers.clear()
      firing = false
      back.remove()
      ui.remove()
      bar.remove()
      document.body.classList.remove('fps')
      camera.fov = 17
      near.value = 14
      host.cut(0)
      host.release()
      arms(false)
    },

    // The gun's direction for this frame
    pose(dt) {
      s.time += dt
      s.rise = Math.min(1, s.rise + dt / 0.5)
      const aiming = (aimHeld || aimOn) && host.swap() > 1.4
      s.aim += ((aiming ? 1 : 0) - s.aim) * (1 - Math.exp(-dt * 13))
      s.walk += ((walking ? 1 : 0) - s.walk) * (1 - Math.exp(-dt * 7))
      s.step += dt * 8.5
      s.spread *= Math.exp(-dt * 7)
      const [y0, p0] = [s.yaw, s.pitch]
      const slow = 1 - Math.exp(-dt * 12)
      s.yaw += (want.yaw * (1 - 0.45 * s.aim) - s.yaw) * slow
      s.pitch += (want.pitch * (1 - 0.45 * s.aim) - s.pitch) * slow
      // The gun trails behind fast turns
      const pull = (x) => Math.max(-0.09, Math.min(0.09, x))
      if (dt) {
        s.lagX += (pull(((s.yaw - y0) / dt) * 0.05) - s.lagX) * (1 - Math.exp(-dt * 9))
        s.lagY += (pull(((s.pitch - p0) / dt) * 0.05) - s.lagY) * (1 - Math.exp(-dt * 9))
      }
      const loose = 1 - 0.92 * s.aim
      const down = 1 - smooth(0, 1, s.rise)
      const busy = smooth(0, 0.25, host.swap()) * (1 - smooth(1.1, 1.55, host.swap()))
      const toward = (1 - s.aim) * Math.atan2(cfg.hip[2], 60) // point at the crosshair, not beside it
      q.setFromAxisAngle(yAxis, Math.PI / 2 - toward + s.lagX * loose + Math.sin(s.step / 2) * 0.012 * s.walk * loose)
      q.premultiply(turn.setFromAxisAngle(xAxis, s.lagY * loose - down * 0.7 + busy * 0.16 + Math.sin(s.time * 1.4) * 0.004 * loose))
      q.premultiply(turn.setFromAxisAngle(zAxis, -s.lagX * 0.7 * loose + busy * 0.32))

      const at = (i) => cfg.hip[i] + (cfg.aim[i] - cfg.hip[i]) * smooth(0, 1, s.aim)
      eye.set(at(0), at(1), at(2)).sub(host.centre).applyQuaternion(q)
      place.set(0, 0, FPS_DEPTH).sub(eye)
      place.x += Math.sin(s.step / 2) * 0.09 * s.walk * loose
      place.y += -Math.abs(Math.cos(s.step / 2)) * 0.1 * s.walk * loose + Math.sin(s.time * 1.4) * 0.018 * loose - down * 2.4 - busy * 0.35
      return q
    },

    // The camera, once the engine has set up its own
    camera(swords, kick) {
      // While aiming, recoil turns the gun around your eye, so the sights stay on the target
      const calm = 1 - 0.95 * s.aim
      swing.copy(eye).applyQuaternion(turn.copy(q).invert()).applyQuaternion(swords[0].quaternion).sub(eye)
      place.addScaledVector(swing, -s.aim)
      place.x -= kick.x * calm
      place.y += -kick.y * calm + kick.up * calm
      place.z -= kick.z * (1 - 0.7 * s.aim)
      for (const sword of swords) sword.position.copy(place)
      const wide = Math.tan((FPS_FOVS[fov] * Math.PI) / 360) * (9 / 16) * (innerWidth < innerHeight ? 1.3 : 1)
      v = (Math.atan(wide * (1 - 0.32 * smooth(0, 1, s.aim))) * 360) / Math.PI
      camera.fov = v
      camera.zoom = 1
      camera.near = near.value
      camera.position.set(0, 0, FPS_DEPTH)
      for (const g of host.groups()) {
        for (const name of cfg.clear) if (self.hides(name)) g[name].visible = false
        // The left hand goes down for the new magazine and brings it up
        const t = host.swap()
        const go = smooth(0, 0.3, t) * (1 - smooth(1.1, 1.5, t))
        const dip = smooth(0.1, 0.45, t) * (1 - smooth(0.5, 0.95, t))
        g.armLeft.position.set((cfg.mag[0] - cfg.hand.x) * go, (cfg.mag[1] - cfg.hand.bottom) * go - 3.4 * dip, 0)
      }
      if (refill && host.swap() > 1.1) { refill = false; ammo = cfg.rounds; show() }
      self.paint()
    },

    paint() {
      const f = innerHeight / 2 / Math.tan((v * Math.PI) / 360)
      const f0 = innerHeight / 2 / (Math.tan(Math.PI / 4) * (9 / 16))
      const bob = Math.abs(Math.cos(s.step / 2)) * 5 * s.walk
      const shake = s.spread * (5 + 9 * s.aim)
      scene.style.transform = `translate(-50%, -50%) translate(${(-Math.tan(s.yaw) * f).toFixed(1)}px, ${(Math.tan(s.pitch) * f + bob + shake).toFixed(1)}px) scale(${((f / f0) * 3).toFixed(4)})`
      cross.style.setProperty('--gap', `${(7 + s.spread * 16 + s.walk * 5).toFixed(1)}px`)
      cross.style.opacity = 1 - smooth(0.2, 0.6, s.aim)
      const c = flakes.getContext('2d')
      c.clearRect(0, 0, flakes.width, flakes.height)
      c.fillStyle = '#eaf1ff'
      for (const [x, y, size] of snow) {
        const u = (((x + Math.sin(s.time * 0.5 + y * 40) * 0.02 - s.yaw * 0.9 * size) % 1) + 1) % 1
        const w = (((y + s.time * 0.07 * size + s.pitch * size) % 1) + 1) % 1
        c.globalAlpha = Math.min(1, 0.35 + size * 0.4)
        c.fillRect(Math.round(u * flakes.width), Math.round(w * flakes.height), size > 1.1 ? 2 : 1, size > 1.1 ? 2 : 1)
      }
    },

    // Decorations that would block the sights go away while aiming
    hides: (name) => self.on && s.aim > 0.4 && cfg.clear.includes(name),

    // Less muzzle climb while aiming
    climb: (angle) => (self.on ? angle * (1 - 0.92 * s.aim) : angle),
    // Shots go from the muzzle to the middle of the view
    shot: (muzzle) => path.set(0, 0, -45).sub(muzzle).normalize(),

    // Size of one pixel at the gun
    unit: (rows) => (2 * Math.tan((v * Math.PI) / 360) * FPS_DEPTH) / rows,

    // Takes a round, or reloads when there are none
    spend() {
      if (refill) return false
      if (ammo <= 0) { host.reload(); return false }
      ammo--
      s.spread = Math.min(1, s.spread + 0.4)
      show()
      return true
    },
    reloading() {
      if (self.on) { refill = true; show() }
    },

    down(e) {
      e.preventDefault()
      canvas.setPointerCapture(e.pointerId)
      if (e.pointerType === 'mouse') return mouse(e)
      if (!e.button) fingers.set(e.pointerId, { x: e.clientX, y: e.clientY, moved: false })
    },
    move(e) {
      if (e.pointerType === 'mouse') {
        mouse(e)
        return look((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2)
      }
      const f = fingers.get(e.pointerId)
      if (!f) return
      const [dx, dy] = [e.clientX - f.x, e.clientY - f.y]
      if (!f.moved && Math.hypot(dx, dy) < 6) return
      Object.assign(f, { x: e.clientX, y: e.clientY, moved: true })
      look(want.yaw / FPS_LOOK[0] - (dx / innerWidth) * 2.4, want.pitch / FPS_LOOK[1] - (dy / innerHeight) * 2.4)
    },
    up(e) {
      if (e.pointerType === 'mouse') return mouse(e)
      const f = fingers.get(e.pointerId)
      if (!f) return
      fingers.delete(e.pointerId)
      if (!f.moved && e.type === 'pointerup') host.shoot()
    },

    // True when the key was used here
    key(e, key) {
      if (key === 'f' && !e.repeat) { self.on ? host.home() : self.enter(); return true }
      if (!self.on) return false
      const step = { arrowleft: [-0.25, 0], arrowright: [0.25, 0], arrowup: [0, 0.25], arrowdown: [0, -0.25] }[key]
      if (step) { e.preventDefault(); look(want.yaw / FPS_LOOK[0] + step[0], want.pitch / FPS_LOOK[1] + step[1]); return true }
      if (key === 'escape') { host.home(); return true }
      const pressed = { q: 'aim', g: 'walk', h: 'hud' }[key]
      if (pressed) { if (!e.repeat) buttons[pressed].click(); return true }
      return false
    },
  }
  addEventListener('resize', () => { if (self.on) draw() })
  // A right button let go over a button or outside the window still stops aiming
  addEventListener('pointerup', (e) => { if (e.button === 2) aimHeld = false })
  addEventListener('blur', () => { aimHeld = false; if (self.on) stop() })
  return self
}
