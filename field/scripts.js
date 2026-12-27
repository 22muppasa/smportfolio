const canvas = document.querySelector("canvas")
const ctx = canvas.getContext("2d")
const motion = matchMedia("(prefers-reduced-motion: reduce)")
const pause = document.querySelector("#pause")
const density = document.querySelector("#density")
const meter = document.querySelector("#meter")
let paused = motion.matches
let width, height, radius, previous, frame, pointer
const points = []

function resize() {
  const box = canvas.getBoundingClientRect()
  const scale = Math.min(devicePixelRatio || 1, 2)
  for (const p of points) {
    p.x *= box.width / width
    p.y *= box.height / height
  }
  width = box.width
  height = box.height
  canvas.width = Math.round(width * scale)
  canvas.height = Math.round(height * scale)
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  radius = Math.max(35, Math.min(150, Math.sqrt(width * height) / 9))
  draw()
}

function changeCount() {
  const count = density.valueAsNumber
  document.querySelector("output").value = count
  points.splice(count)
  while (points.length < count) {
    const angle = Math.random() * Math.PI * 2
    points.push({ x: Math.random() * width, y: Math.random() * height,
      vx: 17 * Math.cos(angle), vy: 17 * Math.sin(angle) })
  }
  draw()
}

function draw(dt = 0) {
  ctx.clearRect(0, 0, width, height)
  for (const p of points) {
    if (pointer) {
      const dx = p.x - pointer.x, dy = p.y - pointer.y
      const distance = Math.hypot(dx, dy)
      const push = 5 * Math.max(0, 1 - distance / 155)
      p.x += dx * push * dt
      p.y += dy * push * dt
    }
    p.x = (p.x + p.vx * dt + width) % width
    p.y = (p.y + p.vy * dt + height) % height
  }
  ctx.strokeStyle = "#80adff"
  const checks = visitNeighbors(points, radius, (a, b, distanceSquared) => {
    ctx.globalAlpha = 0.55 * (1 - Math.sqrt(distanceSquared) / radius)
    ctx.beginPath()
    ctx.moveTo(points[a].x, points[a].y)
    ctx.lineTo(points[b].x, points[b].y)
    ctx.stroke()
  })
  ctx.globalAlpha = 1
  points.forEach(({x, y}, i) => {
    ctx.fillStyle = i % 7 === 0 ? "#deff6e" : "#82afff"
    ctx.beginPath()
    ctx.arc(x, y, i % 7 === 0 ? 3 : 1.8, 0, Math.PI * 2)
    ctx.fill()
  })
  const pairs = points.length * (points.length - 1) / 2
  meter.textContent = checks.toLocaleString("en-US") + " checks / " + pairs.toLocaleString("en-US") + " pairs"
}

function tick(time) {
  draw(Math.min(0.05, (time - previous) / 1000))
  previous = time
  frame = requestAnimationFrame(tick)
}
function syncMotion() {
  cancelAnimationFrame(frame)
  pause.textContent = paused ? "Play motion" : "Pause motion"
  if (!paused && !document.hidden) {
    previous = performance.now()
    frame = requestAnimationFrame(tick)
  }
}
pause.onclick = () => { paused = !paused; syncMotion() }
density.oninput = changeCount
motion.onchange = () => { paused = motion.matches; syncMotion() }
document.onvisibilitychange = syncMotion
window.onresize = resize
window.onpointermove = e => { pointer = {x: e.clientX, y: e.clientY} }
document.documentElement.onpointerleave = window.onblur = window.onpointercancel =
  window.onpointerup = () => { pointer = null }
resize()
changeCount()
syncMotion()
