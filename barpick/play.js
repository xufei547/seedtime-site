// Native audio stays available if JavaScript is disabled or cannot load.
const tracks = [...document.querySelectorAll('.track')].map(track => {
  const audio = track.querySelector('audio')
  const button = track.querySelector('button')
  const fallback = track.querySelector('.fallback')
  let frame = 0
  const paint = () => {
    const t = Math.min(1, audio.currentTime / (audio.duration || 5))
    track.style.setProperty('--played', (100 * t) + '%')
    if (!audio.paused && !audio.ended) frame = requestAnimationFrame(paint)
  }
  const reset = () => {
    cancelAnimationFrame(frame)
    track.classList.remove('active')
    button.setAttribute('aria-label', button.dataset.start)
    track.style.setProperty('--played', '0%')
  }
  const stop = () => {
    audio.pause()
    if (audio.readyState) audio.currentTime = 0
    reset()
  }
  const fail = () => {
    reset()
    fallback.hidden = false
  }
  audio.addEventListener('error', fail)
  audio.addEventListener('ended', reset)
  audio.addEventListener('pause', reset)
  audio.addEventListener('play', () => {
    if (audio.paused) return
    track.classList.add('active')
    button.setAttribute('aria-label', button.dataset.stop)
    cancelAnimationFrame(frame)
    paint()
  })
  button.addEventListener('click', () => {
    if (!audio.paused) return stop()
    for (const other of tracks) if (other.audio !== audio) other.stop()
    if (audio.readyState) audio.currentTime = 0
    audio.play().catch(error => { if (error.name !== 'AbortError') fail() })
  })
  track.querySelector('.controls').hidden = false
  audio.controls = false
  if (audio.error) fail()
  return {audio, stop}
})
window.addEventListener('pagehide', () => tracks.forEach(t => t.stop()))
