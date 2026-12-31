// The page opens in the opposite of the device's mode (index.html sets that).
// Then this cursor floats in by itself, highlights the introduction in yellow,
// and presses the switch, which puts the device's mode back.
// Pressing the switch yourself, or the Escape key, stops it. Times are in milliseconds.
const ARRIVE = [1900, 3250]
const MARK = [3250, 4900]
const GLIDE = [5050, 6350]
const PRESS = 260
const LEAVE = 800

const device = window.matchMedia('(prefers-color-scheme: dark)')
const ease = (x) => (1 - Math.cos(Math.PI * x)) / 2
const curve = (a, b, c, d, t) => {
  const u = 1 - t
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d
}

export function playGhost(button, intro) {
  const root = document.documentElement

  // The highlight is painted over the text, so the page's own elements are never changed
  const text = intro.firstChild
  const canMark = 'highlights' in CSS && typeof Highlight === 'function'
  function mark(count) {
    if (!canMark) return
    const range = new Range()
    range.setStart(text, 0)
    range.setEnd(text, count)
    CSS.highlights.set('marker', new Highlight(range))
  }

  // Less motion was asked for, or the page took too long to load
  if (!root.dataset.mode) return mark(text.length)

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
    mark(text.length)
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

  // Where the cursor's tip belongs when it is at one letter of the introduction
  function letter(index, side) {
    const range = new Range()
    range.setStart(text, index)
    range.setEnd(text, index + 1)
    const box = range.getBoundingClientRect()
    return [box[side], box.top + box.height * 0.6]
  }

  const part = (t, [from, to]) => Math.min(1, Math.max(0, (t - from) / (to - from)))
  let begin
  let last
  let x = 0
  let y = 0
  let from // where the glide to the switch starts
  function tick(now) {
    if (done) return
    begin ??= now
    const t = now - begin
    const step = now - (last ?? now)
    last = now
    const box = button.getBoundingClientRect()
    const toX = box.left + box.width / 2
    const toY = box.top + box.height / 2
    const w = innerWidth
    const h = innerHeight
    const released = t - GLIDE[1]
    let scale = 1
    let opacity = 1
    if (t < MARK[0]) {
      const p = part(t, ARRIVE)
      const [startX, startY] = letter(0, 'left')
      x = curve(w * 0.75, w * 0.8, w * 0.3, startX, ease(p))
      y = curve(h * 0.85, h * 0.45, h * 0.7, startY, ease(p))
      opacity = Math.min(1, p * 6)
    } else if (t < GLIDE[0]) {
      const count = Math.max(1, Math.round(part(t, MARK) * text.length))
      mark(count)
      // Follow the last letter, sweeping back at the start of each new line
      const [atX, atY] = letter(count - 1, 'right')
      const follow = 1 - Math.exp(-step / 35)
      x += (atX - x) * follow
      y += (atY - y) * follow
    } else if (released < 0) {
      if (!from) {
        from = [x, y]
        mark(text.length)
      }
      const p = ease(part(t, GLIDE))
      x = curve(from[0], from[0] + w * 0.12, toX, toX, p)
      y = curve(from[1], from[1] + h * 0.18, toY + h * 0.2, toY, p)
    } else if (released < PRESS) {
      x = toX
      y = toY
      scale = 1 - 0.25 * Math.sin((Math.PI * released) / PRESS)
      if (released > PRESS / 2) press()
    } else {
      press()
      const p = Math.min(1, (released - PRESS) / LEAVE)
      x = toX - 50 * ease(p)
      y = toY + 60 * ease(p)
      opacity = 1 - p
    }
    cursor.style.opacity = opacity
    cursor.style.transform = `translate(${x}px,${y}px) scale(${scale})`
    if (released >= PRESS + LEAVE) stop()
    else requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
  return stop
}
