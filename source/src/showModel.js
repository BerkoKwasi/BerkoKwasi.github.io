// Shows a small 3D model beside a row: on hover with a mouse, on tap with a finger.
let closeOpen // hides whichever model was opened by a tap

export function showModel(row, host, name, load) {
  let model
  let wanted = false
  const get = () => (model ??= load().then(({ mountModel }) => mountModel(host, name)))
  const set = (on) => {
    row.classList.toggle('on', on) // the traced outline
    wanted = on
    if (on && !host.clientWidth) return // models are hidden on very narrow screens
    if (!on && !model) return
    get()
      .then((m) => (wanted ? m.show() : m.hide()))
      .catch(() => {}) // no 3D on this device: the row still works as text
  }
  const close = () => set(false)
  const enter = (e) => e.pointerType === 'mouse' && set(true)
  const leave = (e) => e.pointerType === 'mouse' && set(false)
  const tap = (e) => {
    if (e.pointerType === 'mouse') return
    const opening = !wanted
    closeOpen?.()
    closeOpen = opening ? close : undefined
    if (opening) set(true)
  }
  // Fetch the 3D code early where there is a mouse, so the first hover is instant
  if (window.matchMedia('(hover: hover)').matches) setTimeout(() => load().catch(() => {}), 3500)
  row.addEventListener('pointerenter', enter)
  row.addEventListener('pointerleave', leave)
  row.addEventListener('click', tap)
  return () => {
    row.removeEventListener('pointerenter', enter)
    row.removeEventListener('pointerleave', leave)
    row.removeEventListener('click', tap)
  }
}
