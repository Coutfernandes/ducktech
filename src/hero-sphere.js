// Esfera de partículas do hero, desenhada com a API Canvas 2D (nativa do navegador).
export function initSphere(canvas) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Respeita quem pediu "reduzir movimento" nas configurações do sistema.
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // 1) 320 pontos espalhados por igual na esfera (espiral de Fibonacci).
  const N = 320
  const points = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    points.push([Math.cos(theta) * r, y, Math.sin(theta) * r])
  }

  // 2) Liga cada ponto aos vizinhos próximos. Calculado uma vez só, para não pesar.
  const pairs = []
  for (let a = 0; a < N; a++) {
    for (let b = a + 1; b < N; b++) {
      const dx = points[a][0] - points[b][0]
      const dy = points[a][1] - points[b][1]
      const dz = points[a][2] - points[b][2]
      if (dx * dx + dy * dy + dz * dz < 0.052) pairs.push([a, b])
    }
  }

  // 3) Dois anéis em volta, cada um com um ponto brilhante percorrendo a órbita.
  const rings = [
    { rx: 1.3, ry: 0.34, rot: -0.35, speed: 0.00006, dot: 0.00022, alpha: 0.2 },
    { rx: 1.18, ry: 0.52, rot: 0.55, speed: -0.00004, dot: -0.00016, alpha: 0.14 },
  ]

  // 4) A esfera acompanha o mouse. tx/ty = alvo, mx/my = posição suavizada.
  let mx = 0, my = 0, tx = 0, ty = 0
  if (!reduce) {
    window.addEventListener('mousemove', (e) => {
      const box = canvas.getBoundingClientRect()
      tx = Math.max(-1, Math.min(1, (e.clientX - (box.left + box.width / 2)) / (box.width / 2)))
      ty = Math.max(-1, Math.min(1, (e.clientY - (box.top + box.height / 2)) / (box.height / 2)))
    }, { passive: true })
  }

  // 5) Só anima enquanto a esfera está visível na tela (economiza bateria e CPU).
  let visible = true
  let raf = null
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible && !raf) raf = requestAnimationFrame(draw)
  }).observe(canvas)

  function draw(t) {
    raf = null
    if (!visible) return

    // Ajusta a resolução do canvas à tela (nítido em telas retina).
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)

    // Movimento suave: o valor atual anda 4% em direção ao alvo a cada quadro (easing).
    mx += (tx - mx) * 0.04
    my += (ty - my) * 0.04
    const floatY = reduce ? 0 : Math.sin(t * 0.0008) * 8
    const R = Math.min(w, h) * 0.36
    const cx = w / 2 + mx * 14
    const cy = h / 2 + floatY + my * 10

    // Brilho cáqui suave atrás da esfera.
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.6)
    glow.addColorStop(0, 'rgba(181,173,126,0.12)')
    glow.addColorStop(1, 'rgba(181,173,126,0)')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, w, h)

    // Rotação: gira com o tempo e inclina conforme o mouse.
    const rotY = reduce ? 0.6 : t * 0.00016 + mx * 0.5
    const rotX = 0.38 + (reduce ? 0 : Math.sin(t * 0.00005) * 0.08) + my * 0.3
    const cosY = Math.cos(rotY), sinY = Math.sin(rotY)
    const cosX = Math.cos(rotX), sinX = Math.sin(rotX)
    const pulse = reduce ? 1 : 1 + Math.sin(t * 0.0012) * 0.015

    // Projeta cada ponto 3D na tela 2D. depth: 1 = frente, 0 = fundo.
    const projected = points.map(([px, py, pz]) => {
      const x = px * cosY + pz * sinY
      const z = -px * sinY + pz * cosY
      const y = py * cosX - z * sinX
      const zz = py * sinX + z * cosX
      const scale = (2.8 / (2.8 + zz)) * pulse
      return [cx + x * R * scale, cy + y * R * scale, (1 - zz) / 2]
    })

    // Anéis.
    for (const ring of rings) {
      const rot = ring.rot + (reduce ? 0 : t * ring.speed)
      ctx.strokeStyle = `rgba(196,188,146,${ring.alpha})`
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.ellipse(cx, cy, R * ring.rx, R * ring.ry, rot, 0, Math.PI * 2)
      ctx.stroke()

      const ang = reduce ? 1 : t * ring.dot
      const ex = R * ring.rx * Math.cos(ang)
      const ey = R * ring.ry * Math.sin(ang)
      const dotX = cx + ex * Math.cos(rot) - ey * Math.sin(rot)
      const dotY = cy + ex * Math.sin(rot) + ey * Math.cos(rot)
      ctx.fillStyle = 'rgba(181,173,126,0.25)'
      ctx.beginPath(); ctx.arc(dotX, dotY, 6, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = 'rgba(244,240,226,0.9)'
      ctx.beginPath(); ctx.arc(dotX, dotY, 2.2, 0, Math.PI * 2); ctx.fill()
    }

    // Linhas entre vizinhos: mais fortes na frente, quase somem atrás.
    ctx.lineWidth = 0.8
    for (const [a, b] of pairs) {
      const A = projected[a], B = projected[b]
      const depth = (A[2] + B[2]) / 2
      ctx.strokeStyle = `rgba(196,188,146,${(0.06 + depth * depth * 0.32).toFixed(3)})`
      ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke()
    }

    // Pontos: maiores e mais claros na frente.
    for (const [x, y, depth] of projected) {
      ctx.fillStyle = `rgba(244,240,226,${(0.2 + depth * 0.75).toFixed(3)})`
      ctx.beginPath(); ctx.arc(x, y, 0.6 + depth * 1.5, 0, Math.PI * 2); ctx.fill()
    }

    if (!reduce) raf = requestAnimationFrame(draw)
  }

  raf = requestAnimationFrame(draw)
}