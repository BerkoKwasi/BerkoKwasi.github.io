// The opening: the grid draws itself, then the lines under the work, then the text writes out.
// The lines are drawn boldly, then fade to their usual strength while the text writes.
// A click or the Escape key skips to the end. index.html adds the "hold" class that starts it.
// Times are in milliseconds: [start, end]
const GRID = [300, 1800]
const LINES = [1500, 2300]
const TEXT = [2100, 4200]
const FADE = [2100, 3600]

const part = (t, [from, to]) => Math.min(1, Math.max(0, (t - from) / (to - from)))
const ease = (x) => (1 - Math.cos(Math.PI * x)) / 2

export function playIntro(page) {
  const root = document.documentElement
  if (!root.classList.contains('hold')) return

  // Text is hidden with a highlight, so the page's own elements are never changed
  const canWrite = 'highlights' in CSS && typeof Highlight === 'function'
  const texts = []
  let total = 0
  const walker = document.createTreeWalker(page, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode
    if (!node.data.trim() || node.parentElement.closest('details p, .strip, script, style')) continue
    texts.push({ node, start: total })
    total += node.length
  }

  function write(count) {
    if (!canWrite) return
    const hidden = new Highlight()
    for (const { node, start } of texts) {
      const from = Math.max(0, count - start)
      if (from >= node.length) continue
      const range = new Range()
      range.setStart(node, from)
      range.setEnd(node, node.length)
      hidden.add(range)
    }
    CSS.highlights.set('unwritten', hidden)
  }

  let done = false
  function finish() {
    done = true
    if (canWrite) CSS.highlights.delete('unwritten')
    root.classList.remove('hold', 'drawing')
    root.style.removeProperty('--g')
    root.style.removeProperty('--l')
    root.style.removeProperty('--b')
    removeEventListener('pointerdown', finish)
    removeEventListener('keydown', escape)
  }
  const escape = (e) => e.key === 'Escape' && finish()
  addEventListener('pointerdown', finish)
  addEventListener('keydown', escape)

  let begin
  function tick(now) {
    if (done) return
    begin ??= now
    const t = now - begin
    root.style.setProperty('--g', ease(part(t, GRID)))
    root.style.setProperty('--l', part(t, LINES))
    root.style.setProperty('--b', 1 - part(t, FADE))
    write(Math.floor(part(t, TEXT) * total))
    if (t === 0) {
      root.classList.add('drawing')
      if (canWrite) root.classList.remove('hold')
    }
    if (!canWrite && t >= TEXT[0]) root.classList.remove('hold')
    if (t >= TEXT[1]) finish()
    else requestAnimationFrame(tick)
  }
  clearTimeout(window.introFallback) // a page opened in a background tab waits until it is looked at
  requestAnimationFrame(tick)
}
