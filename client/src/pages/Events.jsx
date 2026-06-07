import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import API from '../api'

const Events = () => {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await API.get('/events')
        setEvents(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchEvents()
  }, [])

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '100px', color: '#888' }}>
      Loading events...
    </div>
  )

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
      <h1 style={{ fontSize: '40px', fontWeight: '800', marginBottom: '8px' }}>
        All <span style={{ color: '#E50914' }}>Events</span>
      </h1>
      <p style={{ color: '#888888', marginBottom: '40px' }}>
        Discover and book amazing events near you
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
        gap: '24px'
      }}>
        {events.map(event => (
          <div key={event._id} style={{
            background: '#111111',
            border: '1px solid #222222',
            borderRadius: '16px',
            overflow: 'hidden',
            transition: 'transform 0.2s, border-color 0.2s',
          }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-4px)'
              e.currentTarget.style.borderColor = '#E50914'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.borderColor = '#222222'
            }}
          >
            <img
              src={event.image || 'https://via.placeholder.com/400x200'}
              alt={event.title}
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />
            <div style={{ padding: '20px' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px'
              }}>
                <span style={{
                  background: '#1a0000',
                  color: '#E50914',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>
                  {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
                <span style={{ color: '#E50914', fontWeight: '700', fontSize: '18px' }}>
                  {event.price === 0 ? 'FREE' : `₹${event.price}`}
                </span>
              </div>

              <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>
                {event.title}
              </h3>
              <p style={{ color: '#888888', fontSize: '13px', marginBottom: '16px', lineHeight: '1.5' }}>
                {event.description.substring(0, 80)}...
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#888888', fontSize: '13px' }}>
                  📍 {event.location}
                </span>
                <span style={{ color: '#888888', fontSize: '13px' }}>
                  🪑 {event.availableSeats} seats left
                </span>
              </div>

              <Link to={`/events/${event._id}`} style={{
                display: 'block',
                background: '#E50914',
                color: 'white',
                padding: '12px',
                borderRadius: '8px',
                textAlign: 'center',
                fontWeight: '700',
                fontSize: '14px',
                marginTop: '16px',
                textDecoration: 'none'
              }}>
                Book Now →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Events