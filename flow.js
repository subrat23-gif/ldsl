// Let the visitor override the initial reduced-motion preference.
const movie = document.querySelector('.flow video')
const motion = document.querySelector('#motion')
const preference = matchMedia('(prefers-reduced-motion: reduce)')
let paused = preference.matches
let inView = true
movie.muted = true
function label() {
  const off = movie.paused
  motion.classList.toggle('paused',off)
  motion.setAttribute('aria-label',off?'Play animation':'Pause animation')
  motion.title = motion.getAttribute('aria-label')
}
function playback() {
  if (paused || document.hidden || !inView) movie.pause()
  else movie.play().catch(label)
  label()
}
movie.onplay = movie.onpause = label
movie.onerror = () => { motion.hidden = true }
motion.onclick = () => { paused = !movie.paused; playback() }
preference.onchange = () => { paused = preference.matches; playback() }
document.addEventListener('visibilitychange',playback)
new IntersectionObserver(([entry])=>{
  inView = entry.isIntersecting
  playback()
}).observe(movie)
playback()
