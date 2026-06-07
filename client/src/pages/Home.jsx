import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'

const Home = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.5 + 0.1
    }))

    let animId
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.dx
        p.y += p.dy
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(229, 9, 20, ${p.opacity})`
        ctx.fill()
      })
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(229, 9, 20, ${0.08 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })
      animId = requestAnimationFrame(animate)
    }
    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const cards = [
    { icon: '🎵', title: 'Music Festivals', desc: 'Live concerts & DJ nights', rotate: '-6deg', x: '-20px', y: '20px' },
    { icon: '💻', title: 'Tech Conferences', desc: 'Workshops & hackathons', rotate: '4deg', x: '20px', y: '-10px' },
    { icon: '🎭', title: 'Cultural Events', desc: 'Art, theatre & more', rotate: '-3deg', x: '-10px', y: '30px' },
  ]

  return (
    <div style={{ background: '#0A0A0A', minHeight: '100vh', color: 'white', overflow: 'hidden' }}>
      <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, zIndex: 0, pointerEvents: 'none' }} />

      <div style={{
        position: 'relative', zIndex: 1,
        minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '0 20px',
      }}>
        <div style={{
          position: 'absolute', width: '600px', height: '600px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(229,9,20,0.15) 0%, transparent 70%)',
          top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          pointerEvents: 'none'
        }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '80px', maxWidth: '1200px', width: '100%', flexWrap: 'wrap', justifyContent: 'center' }}>

          <div style={{ flex: '1', minWidth: '320px', maxWidth: '580px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'rgba(229,9,20,0.1)', border: '1px solid rgba(229,9,20,0.3)',
              color: '#E50914', padding: '6px 16px', borderRadius: '20px',
              fontSize: '11px', fontWeight: '700', letterSpacing: '2px', marginBottom: '28px'
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#E50914', display: 'inline-block' }} />
              INDIA'S PREMIER EVENT PLATFORM
            </div>

            <h1 style={{
              fontSize: 'clamp(42px, 6vw, 76px)',
              fontWeight: '900', lineHeight: '1.05',
              marginBottom: '24px',
              textShadow: '0 0 80px rgba(229,9,20,0.3)'
            }}>
              Discover &<br />
              Book <span style={{
                color: '#E50914',
                textShadow: '0 0 40px rgba(229,9,20,0.8), 0 2px 0 #8b0000'
              }}>Amazing</span><br />
              Events
            </h1>

            <p style={{ fontSize: '17px', color: '#888', maxWidth: '440px', lineHeight: '1.7', marginBottom: '40px' }}>
              From music festivals to tech conferences — find events that match your passion and book instantly.
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link to="/events" style={{
                background: 'linear-gradient(135deg, #E50914, #c00)',
                color: 'white', padding: '16px 40px', borderRadius: '12px',
                fontSize: '15px', fontWeight: '700', textDecoration: 'none',
                boxShadow: '0 8px 32px rgba(229,9,20,0.4)',
                display: 'inline-block'
              }}>
                Explore Events →
              </Link>
              <Link to="/register" style={{
                background: 'rgba(255,255,255,0.04)',
                color: 'white', padding: '16px 40px', borderRadius: '12px',
                fontSize: '15px', fontWeight: '700',
                border: '1px solid rgba(255,255,255,0.1)',
                textDecoration: 'none', display: 'inline-block'
              }}>
                Get Started
              </Link>
            </div>

            <div style={{ display: 'flex', gap: '40px', marginTop: '56px' }}>
              {[{ number: '500+', label: 'Events' }, { number: '50K+', label: 'Users' }, { number: '100+', label: 'Cities' }].map((stat, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '32px', fontWeight: '800', color: '#E50914' }}>{stat.number}</div>
                  <div style={{ fontSize: '12px', color: '#555', marginTop: '4px', letterSpacing: '1px', textTransform: 'uppercase' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: 'relative', width: '320px', height: '380px', flexShrink: 0 }}>
            {cards.map((card, i) => (
              <div key={i} style={{
                position: 'absolute',
                top: `${i * 90}px`,
                left: `${i * 20}px`,
                width: '260px',
                background: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '20px',
                padding: '24px',
                transform: `rotate(${card.rotate}) translate(${card.x}, ${card.y})`,
                boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                cursor: 'default',
                zIndex: 3 - i,
                transition: 'transform 0.3s'
              }}
                onMouseEnter={e => e.currentTarget.style.transform = `rotate(0deg) translate(0, -8px) scale(1.03)`}
                onMouseLeave={e => e.currentTarget.style.transform = `rotate(${card.rotate}) translate(${card.x}, ${card.y})`}
              >
                <div style={{ fontSize: '32px', marginBottom: '12px' }}>{card.icon}</div>
                <div style={{ fontSize: '16px', fontWeight: '700', color: 'white', marginBottom: '6px' }}>{card.title}</div>
                <div style={{ fontSize: '13px', color: '#666' }}>{card.desc}</div>
                <div style={{ marginTop: '16px', height: '3px', borderRadius: '2px', background: 'linear-gradient(90deg, #E50914, transparent)' }} />
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}

export default Home