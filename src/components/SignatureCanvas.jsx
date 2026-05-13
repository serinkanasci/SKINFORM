import { useRef, useState, useEffect } from 'react'
import { COLORS } from '../styles/theme.js'

export default function SignatureCanvas({ onSigned }) {
  const canvasRef = useRef(null)
  const drawing = useRef(false)
  const [hasSig, setHasSig] = useState(false)

  useEffect(() => {
    const c = canvasRef.current
    if (!c) return
    c.width = c.offsetWidth
    c.height = c.offsetHeight
  }, [])

  const getPos = (e) => {
    const r = canvasRef.current.getBoundingClientRect()
    const src = e.touches ? e.touches[0] : e
    return {
      x: (src.clientX - r.left) * (canvasRef.current.width / r.width),
      y: (src.clientY - r.top) * (canvasRef.current.height / r.height),
    }
  }

  const start = (e) => {
    e.preventDefault()
    drawing.current = true
    setHasSig(true)
    onSigned(true)
    const ctx = canvasRef.current.getContext('2d')
    const p = getPos(e)
    ctx.beginPath()
    ctx.moveTo(p.x, p.y)
  }

  const move = (e) => {
    e.preventDefault()
    if (!drawing.current) return
    const ctx = canvasRef.current.getContext('2d')
    ctx.strokeStyle = COLORS.navy
    ctx.lineWidth = 2
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    const p = getPos(e)
    ctx.lineTo(p.x, p.y)
    ctx.stroke()
  }

  const end = () => { drawing.current = false }

  const clear = () => {
    const c = canvasRef.current
    c.getContext('2d').clearRect(0, 0, c.width, c.height)
    setHasSig(false)
    onSigned(false)
  }

  return (
    <div>
      <div style={{ position: 'relative', height: 100 }}>
        {!hasSig && (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            color: COLORS.gold, fontSize: 13, gap: 4,
            pointerEvents: 'none', zIndex: 1,
          }}>
            <span style={{ fontSize: 20 }}>✍️</span>
            Signez ici
          </div>
        )}
        <canvas
          ref={canvasRef}
          style={{
            width: '100%', height: 100,
            border: `1.5px dashed ${COLORS.gold}`,
            borderRadius: 8,
            background: '#fdfbf7',
            display: 'block',
            cursor: 'crosshair',
            touchAction: 'none',
          }}
          onMouseDown={start}
          onMouseMove={move}
          onMouseUp={end}
          onMouseLeave={end}
          onTouchStart={start}
          onTouchMove={move}
          onTouchEnd={end}
        />
      </div>
      <button
        onClick={clear}
        style={{ background: 'none', border: 'none', fontSize: 11, color: COLORS.muted, cursor: 'pointer', marginTop: 4, fontFamily: 'inherit' }}
      >
        Recommencer
      </button>
    </div>
  )
}
