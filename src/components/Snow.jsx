const FLAKES = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 3 + ((i * 7) % 4),
  dur: 10 + ((i * 5) % 9),
  delay: -((i * 3) % 14),
  drift: ((i * 13) % 50) - 25,
}))

// Nieve suave que cae por todo el sitio. Es fija en pantalla, no recibe clics y se apaga con "reducir movimiento".
export default function Snow() {
  return (
    <div className="snow" aria-hidden="true">
      {FLAKES.map((f, i) => (
        <span key={i} style={{ left: `${f.left}%`, width: f.size, height: f.size, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`, '--drift': `${f.drift}px` }} />
      ))}
    </div>
  )
}
