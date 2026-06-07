import { useState, useEffect } from 'react'
import API from '../api'

const MyBookings = () => {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await API.get('/events/my/bookings')
        setBookings(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchBookings()
  }, [])

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '100px', color: '#888' }}>Loading...</div>
  )

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px' }}>
      <h1 style={{ fontSize: '40px', fontWeight: '800', marginBottom: '8px' }}>
        My <span style={{ color: '#E50914' }}>Bookings</span>
      </h1>
      <p style={{ color: '#888888', marginBottom: '40px' }}>Your confirmed event bookings</p>

      {bookings.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '80px',
          background: '#111111',
          borderRadius: '16px',
          border: '1px solid #222222'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎫</div>
          <h3 style={{ marginBottom: '8px' }}>No bookings yet</h3>
          <p style={{ color: '#888888' }}>Book your first event!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {bookings.map(booking => (
            <div key={booking._id} style={{
              background: '#111111',
              border: '1px solid #222222',
              borderRadius: '16px',
              padding: '24px',
              display: 'grid',
              gridTemplateColumns: '80px 1fr auto',
              gap: '20px',
              alignItems: 'center'
            }}>
              <img
                src={booking.event?.image}
                alt={booking.event?.title}
                style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '10px' }}
              />
              <div>
                <h3 style={{ fontWeight: '700', marginBottom: '6px' }}>{booking.event?.title}</h3>
                <p style={{ color: '#888888', fontSize: '13px', marginBottom: '4px' }}>
                  📍 {booking.event?.location}
                </p>
                <p style={{ color: '#888888', fontSize: '13px' }}>
                  📅 {new Date(booking.event?.date).toLocaleDateString('en-IN')}
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ color: '#E50914', fontWeight: '800', fontSize: '20px', marginBottom: '4px' }}>
                  ₹{booking.totalPrice}
                </div>
                <div style={{ color: '#888888', fontSize: '13px', marginBottom: '8px' }}>
                  {booking.seats} seat(s)
                </div>
                <span style={{
                  background: booking.status === 'confirmed' ? '#0a2a0a' : '#2a0a0a',
                  color: booking.status === 'confirmed' ? '#00cc44' : '#E50914',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>
                  {booking.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyBookings