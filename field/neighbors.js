// Each bucket is one connection radius wide. Look up prior points only,
// so a pair can be emitted once even when both points share a bucket.
function visitNeighbors(points, radius, connect) {
  if (!Number.isFinite(radius) || radius <= 0) throw new RangeError("Invalid radius")
  const buckets = new Map()
  let checks = 0
  points.forEach(({x, y}, i) => {
    const col = Math.floor(x / radius)
    const row = Math.floor(y / radius)
    for (let u = col - 1; u <= col + 1; u++) {
      for (let v = row - 1; v <= row + 1; v++) {
        const bucket = buckets.get(u + "," + v)
        if (!bucket) continue
        for (const j of bucket) {
          checks++
          const d2 = (x - points[j].x) ** 2 + (y - points[j].y) ** 2
          if (d2 <= radius ** 2) connect(j, i, d2)
        }
      }
    }
    const key = col + "," + row
    if (!buckets.has(key)) buckets.set(key, [])
    buckets.get(key).push(i)
  })
  return checks
}
if (typeof module !== "undefined") module.exports = visitNeighbors
