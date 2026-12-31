// The small 3D models that appear beside the work rows, all built in code.
// To add one: write a build function, then list it in MODELS at the bottom of this part.
import * as THREE from 'three'

// One colour, sage (#8A9A7B), in a light, middle and dark shade
const SAGE = 0x7f9070
const PALE = 0xcbd6bf
const DEEP = 0x4c5a40
const THIN = 0.12 // thickness shared by the app icon and the logo
const paint = (color, roughness = 0.6) => new THREE.MeshStandardMaterial({ color, roughness })

function mesh(geometry, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geometry, material)
  m.position.set(x, y, z)
  m.castShadow = m.receiveShadow = true
  return m
}

// Turns a flat shape into a solid with softened edges, centred on z
function solid(shape, depth, bevel, material) {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(depth - bevel * 2, 0.001),
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 5,
    curveSegments: 16,
  })
  geometry.translate(0, 0, bevel - depth / 2)
  return mesh(geometry, material)
}

// A box with rounded corners
function slab(w, h, d, corner, bevel, material) {
  const x = w / 2 - corner
  const y = h / 2 - corner
  const r = corner - bevel
  const shape = new THREE.Shape()
  shape.absarc(x, y, r, 0, Math.PI / 2)
  shape.absarc(-x, y, r, Math.PI / 2, Math.PI)
  shape.absarc(-x, -y, r, Math.PI, Math.PI * 1.5)
  shape.absarc(x, -y, r, Math.PI * 1.5, Math.PI * 2)
  return solid(shape, d, bevel, material)
}
const softBox = (w, h, d, r, material) => slab(w, h, d, r, r / 2, material)
const box = (w, h, d, material, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), material, x, y, z)

function buildChair() {
  const wood = paint(0x9a5f35, 0.55)
  const cloth = paint(SAGE, 0.9)
  const chair = new THREE.Group()
  const add = (mesh, x, y, z, rx = 0, rz = 0) => {
    mesh.position.set(x, y, z)
    mesh.rotation.set(rx, 0, rz)
    chair.add(mesh)
  }

  for (const side of [-1, 1]) {
    for (const [z, height, lean] of [[0.4, 0.66, -0.1], [-0.4, 0.62, 0.16]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.024, height, 20), wood)
      leg.castShadow = true
      add(leg, side * 0.5, height / 2, z, lean, side * 0.03)
    }
    add(softBox(0.1, 0.05, 1.02, 0.04, wood), side * 0.5, 0.67, 0, 0.05)
    add(softBox(0.045, 0.09, 0.86, 0.03, wood), side * 0.46, 0.3, 0, 0.08)
  }
  add(softBox(0.92, 0.08, 0.05, 0.03, wood), 0, 0.33, 0.4)
  add(softBox(0.92, 0.08, 0.05, 0.03, wood), 0, 0.27, -0.38)

  // The backrest leans back as one piece
  const back = new THREE.Group()
  for (const x of [-0.42, 0.42]) {
    const post = softBox(0.05, 0.9, 0.05, 0.03, wood)
    post.position.set(x, 0.45, 0)
    back.add(post)
  }
  for (const y of [0.3, 0.52, 0.74, 0.88]) {
    const slat = softBox(0.86, 0.06, 0.03, 0.02, wood)
    slat.position.set(0, y, 0)
    back.add(slat)
  }
  const backCushion = softBox(0.8, 0.66, 0.16, 0.12, cloth)
  backCushion.position.set(0, 0.56, 0.11)
  back.add(backCushion)
  back.position.set(0, 0.27, -0.36)
  back.rotation.x = -0.3
  chair.add(back)

  add(softBox(0.84, 0.17, 0.84, 0.12, cloth), 0, 0.43, 0.04, 0.08)
  return chair
}

function buildApp() {
  const app = new THREE.Group()
  const white = paint(0xffffff, 0.5)
  const tile = slab(0.92, 0.92, THIN, 0.25, 0.03, paint(SAGE, 0.4))
  // The symbol on the icon is a switch, like the one at the top of the site
  const pill = slab(0.58, 0.3, 0.05, 0.15, 0.015, white)
  pill.position.set(0, 0, 0.07)
  const knob = mesh(new THREE.SphereGeometry(0.115, 32, 20), paint(0x3a4630, 0.4), 0.135, 0, 0.095)
  knob.scale.z = 0.3
  const badge = mesh(new THREE.SphereGeometry(0.14, 32, 20), paint(DEEP, 0.4), 0.42, 0.42, 0.03)
  badge.scale.z = 0.55
  app.add(tile, pill, knob, badge)
  app.position.y = 0.6
  return app
}

function buildWeb() {
  // One sheet of glass with a few lines of code on it
  const web = new THREE.Group()
  const code = [
    [[0.34, SAGE], [0.24, DEEP]],
    [[0.16, DEEP], [0.42, SAGE]],
    [[0.28, DEEP], [0.2, DEEP]],
    [[0.46, SAGE]],
    [[0.18, DEEP], [0.26, DEEP]],
  ]
  const glass = slab(0.92, 0.92, 0.05, 0.09, 0.015, new THREE.MeshPhysicalMaterial({
    color: PALE, transparent: true, opacity: 0.5, roughness: 0.08, clearcoat: 1, depthWrite: false,
  }))
  web.add(glass)
  code.forEach((line, row) => {
    let left = -0.36 + (row === 1 || row === 2 ? 0.1 : 0)
    for (const [width, color] of line) {
      const bar = softBox(width, 0.065, 0.035, 0.03, paint(color, 0.5))
      bar.position.set(left + width / 2, 0.29 - row * 0.145, 0.04)
      bar.renderOrder = 1
      web.add(bar)
      left += width + 0.05
    }
  })
  web.position.y = 0.6
  return web
}

function buildHome() {
  // A low tropical house: floating slab, deep flat roof, brick, glass and timber louvres
  const home = new THREE.Group()
  const white = paint(0xf6f4ef, 0.8)
  const brick = paint(0xb0492f, 0.9)
  const glass = paint(0x2b3a63, 0.15)
  const timber = paint(0xa8683a, 0.7)
  const steel = paint(0x1d3f94, 0.5)
  home.add(
    box(1.0, 0.07, 0.72, paint(0x55504a), 0, 0.035, 0),
    box(1.16, 0.06, 0.88, white, 0, 0.1, 0),
    box(0.92, 0.36, 0.62, white, 0, 0.31, -0.04),
    box(0.27, 0.36, 0.64, brick, -0.33, 0.31, -0.035),
    box(0.3, 0.28, 0.02, glass, -0.02, 0.28, 0.275),
    box(1.3, 0.06, 1.0, white, 0, 0.52, 0),
    box(0.56, 0.26, 0.5, white, -0.15, 0.67, -0.08),
    box(0.34, 0.16, 0.02, glass, -0.15, 0.67, 0.175),
    box(0.76, 0.05, 0.7, white, -0.15, 0.825, -0.06),
  )
  for (let i = 0; i < 6; i++) home.add(box(0.24, 0.028, 0.03, timber, 0.29, 0.17 + i * 0.052, 0.285))
  for (const x of [-0.55, 0.55]) home.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.37, 12), steel, x, 0.31, 0.4))
  return home
}

function buildKettle() {
  const kettle = new THREE.Group()
  const enamel = new THREE.MeshPhysicalMaterial({ color: SAGE, roughness: 0.3, clearcoat: 0.6 })
  const wood = paint(0x9a5f35, 0.55)
  const steel = paint(0xd9d6e0, 0.35)
  const outline = [[0, 0], [0.36, 0], [0.42, 0.04], [0.43, 0.14], [0.38, 0.32], [0.27, 0.46], [0.2, 0.5], [0, 0.5]]
  const curve = new THREE.SplineCurve(outline.slice(1, 7).map(([x, y]) => new THREE.Vector2(x, y)))
  const profile = [new THREE.Vector2(0, 0), ...curve.getPoints(40), new THREE.Vector2(0, 0.5)]
  enamel.side = THREE.DoubleSide
  kettle.add(mesh(new THREE.LatheGeometry(profile, 64), enamel))
  const lid = mesh(new THREE.SphereGeometry(0.2, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2), steel, 0, 0.5, 0)
  lid.scale.y = 0.3
  kettle.add(lid, mesh(new THREE.SphereGeometry(0.05, 24, 16), wood, 0, 0.59, 0))
  const spout = new THREE.CatmullRomCurve3([[0.3, 0.17, 0], [0.46, 0.26, 0], [0.55, 0.42, 0], [0.62, 0.47, 0]].map((p) => new THREE.Vector3(...p)))
  kettle.add(mesh(new THREE.TubeGeometry(spout, 32, 0.055, 20), enamel))
  // Two steel arms rise to a wooden grip
  const arch = mesh(new THREE.TorusGeometry(0.31, 0.02, 12, 48, Math.PI), steel, 0, 0.5, 0)
  arch.scale.y = 1.35
  const grip = mesh(new THREE.CapsuleGeometry(0.045, 0.28, 8, 20), wood, 0, 0.915, 0)
  grip.rotation.z = Math.PI / 2
  kettle.add(arch, grip)
  kettle.scale.setScalar(1.05)
  return kettle
}

function buildLogo() {
  // An abstract K: an upright bar and two leaves
  const logo = new THREE.Group()
  const leaf = new THREE.Shape()
  leaf.moveTo(0, 0)
  leaf.absarc(0.46, 0, 0.46, Math.PI, Math.PI / 2, true)
  leaf.absarc(0, 0.46, 0.46, 0, -Math.PI / 2, true)
  const bar = slab(0.24, 1, THIN, 0.06, 0.02, paint(SAGE, 0.4))
  bar.position.x = -0.34
  const up = solid(leaf, THIN, 0.02, paint(PALE, 0.45))
  up.position.set(-0.14, 0.02, 0)
  const down = solid(leaf, THIN, 0.02, paint(DEEP, 0.45))
  down.position.set(-0.14, -0.02, 0)
  down.rotation.z = -Math.PI / 2
  logo.add(bar, up, down)
  logo.scale.set(0.95, 0.95, 1)
  logo.position.y = 0.6
  return logo
}

// swing: how far it sways either side while facing the visitor. Without it, it turns all the way round.
const MODELS = {
  chair: { build: buildChair },
  app: { build: buildApp, swing: 0.6 },
  web: { build: buildWeb, swing: 0.6 },
  home: { build: buildHome, swing: 0.75 },
  kettle: { build: buildKettle, swing: 0.6 },
  logo: { build: buildLogo, swing: 0.6 },
}

// One renderer draws every model, then copies the picture into that row's own canvas
let renderer
function getRenderer() {
  if (!renderer) {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.shadowMap.enabled = true
  }
  return renderer
}

export function mountModel(host, name) {
  const { build, swing } = MODELS[name]
  const gl = getRenderer()
  const canvas = document.createElement('canvas')
  const pixels = Math.round(host.clientWidth * Math.min(window.devicePixelRatio, 2) * 1.5)
  canvas.width = canvas.height = pixels
  host.append(canvas)
  const picture = canvas.getContext('2d')

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 20)
  camera.position.set(0, 1.35, 4.2)
  camera.lookAt(0, 0.56, 0)

  scene.add(new THREE.HemisphereLight(0xffffff, 0xc3c8b8, 2.1))
  const sun = new THREE.DirectionalLight(0xfff1dd, 2.8)
  sun.position.set(0.7, 4.2, swing ? 2.6 : 1.1)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.radius = 5
  sun.shadow.normalBias = 0.02
  Object.assign(sun.shadow.camera, { left: -1.5, right: 1.5, top: 1.5, bottom: -1.5 })
  scene.add(sun)

  const floor = new THREE.Mesh(new THREE.CircleGeometry(1.4, 48), new THREE.ShadowMaterial({ opacity: 0.25 }))
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(floor)

  const model = new THREE.Group()
  model.add(build())
  scene.add(model)

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let target = 0
  let size = 0
  let speed = 0
  let time = 0
  let last = 0
  let frame = 0

  function draw(now) {
    const dt = Math.min((now - last) / 1000, 0.04)
    last = now
    if (still) {
      size = target
    } else {
      // A light spring, so the model pops in and settles
      speed += ((target - size) * 170 - speed * 17) * dt
      size = Math.max(0, size + speed * dt)
      time += dt
    }
    model.scale.setScalar(Math.max(size, 0.001))
    model.rotation.y = swing ? Math.sin(time * 1.3 - 0.9) * swing : time * 0.8 - 0.6
    picture.clearRect(0, 0, pixels, pixels)
    const gone = target === 0 && size < 0.01
    if (!gone) {
      gl.setSize(pixels, pixels, false)
      gl.render(scene, camera)
      picture.drawImage(gl.domElement, 0, 0)
    }
    frame = gone || (still && size === target) ? 0 : requestAnimationFrame(draw)
  }

  function go(to) {
    target = to
    if (to && size < 0.01) time = 0 // always arrive facing forward
    if (frame) return
    last = performance.now()
    frame = requestAnimationFrame(draw)
  }

  return { show: () => go(1), hide: () => go(0) }
}
