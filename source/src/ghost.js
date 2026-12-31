// The page opens in the opposite of the device's mode (index.html sets that).
// Then this cursor floats in by itself and presses the switch, which puts the device's mode back.
// Pressing the switch yourself, or the Escape key, stops it. Times are in milliseconds.
const START = 2300
const FLOAT = 2300
const PRESS = 260
const LEAVE = 800

const device = window.matchMedia('(prefers-color-scheme: dark)')
const ease = (x) => (1 - Math.cos(Math.PI * x)) / 2
const curve = (a, b, c, d, t) => {
  const u = 1 - t
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d
}

export function playGhost(button) {
  const root = document.documentElement
  if (!root.dataset.mode) return // less motion was asked for, or the page took too long to load

  const cursor = document.createElement('div')
  cursor.className = 'ghost'
  cursor.setAttribute('aria-hidden', 'true')
  cursor.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 3l15 8.2-6.6 1.9L9 19.5z"/></svg>'
  document.body.append(cursor)

  let pressed = false
  function press() {
    if (pressed) return
    pressed = true
    if (root.dataset.mode !== (device.matches ? 'dark' : 'light')) button.click()
  }

  let done = false
  function stop() {
    done = true
    cursor.remove()
    button.removeEventListener('click', byHand)
    removeEventListener('keydown', escape)
  }
  const byHand = (e) => e.isTrusted && stop()
  const escape = (e) => {
    if (e.key !== 'Escape') return
    press()
    stop()
  }
  button.addEventListener('click', byHand)
  addEventListener('keydown', escape)

  let begin
  function tick(now) {
    if (done) return
    begin ??= now
    const t = now - begin - START
    const box = button.getBoundingClientRect()
    const toX = box.left + box.width / 2
    const toY = box.top + box.height / 2
    const w = innerWidth
    const h = innerHeight
    let x, y
    let scale = 1
    let opacity = 1
    if (t < FLOAT) {
      const p = Math.max(0, t / FLOAT)
      const e = ease(p)
      x = curve(w * 0.2, w * 0.35, w * 0.95, toX, e)
      y = curve(h * 0.8, h * 0.2, h * 0.75, toY, e)
      opacity = Math.min(1, p * 6)
    } else if (t < FLOAT + PRESS) {
      x = toX
      y = toY
      scale = 1 - 0.25 * Math.sin((Math.PI * (t - FLOAT)) / PRESS)
      if (t > FLOAT + PRESS / 2) press()
    } else {
      press()
      const p = Math.min(1, (t - FLOAT - PRESS) / LEAVE)
      x = toX - 50 * ease(p)
      y = toY + 60 * ease(p)
      opacity = 1 - p
    }
    cursor.style.opacity = opacity
    cursor.style.transform = `translate(${x}px,${y}px) scale(${scale})`
    if (t >= FLOAT + PRESS + LEAVE) stop()
    else requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
  return stop
}
