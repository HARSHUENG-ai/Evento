import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import API from '../api'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'

const EventDetail = () => {
  const { id } = useParams()
  const [event, setEvent] = useState(null)
  const [seats, setSeats] = useState(1)
  const [loading, setLoading] = useState(true)
  const [paying, setPaying] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data } = await API.get(`/events/${id}`)
        setEvent(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchEvent()
  }, [id])

  const handlePayment = async () => {
    if (!user) {
      toast.error('Please login first!')
      navigate('/login')
      return
    }
    setPaying(true)
    try {
      const { data } = await API.post('/payment/create-order', {
        eventId: event._id,
        seats
      })

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: 'Evento',
        description: data.eventTitle,
        order_id: data.orderId,
        handler: async (response) => {
          try {
            await API.post('/payment/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              eventId: event._id,
              seats
            })
            toast.success('Booking confirmed! 🎉')
            navigate('/my-bookings')
          } catch {
            toast.error('Payment verification failed')
          }
        },
        theme: { color: '#E50914' }
      }

      const razor = new window.Razorpay(options)
      razor.open()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Payment failed')
    } finally {
      setPaying(false)
    }
  }

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '100px', color: '#888' }}>Loading...</div>
  )

  if (!event) return (
    <div style={{ textAlign: 'center', padding: '100px', color: '#888' }}>Event not found</div>
  )

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px' }}>
      <img
        src={event.image}
        alt={event.title}
        style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '16px', marginBottom: '32px' }}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '32px' }}>
        {/* Left */}
        <div>
          <h1 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '16px' }}>
            {event.title}
          </h1>
          <p style={{ color: '#888888', lineHeight: '1.8', marginBottom: '24px' }}>
            {event.description}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { icon: '📅', label: 'Date', value: new Date(event.date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) },
              { icon: '📍', label: 'Location', value: event.location },
              { icon: '🪑', label: 'Available Seats', value: event.availableSeats },
            ].map(item => (
              <div key={item.label} style={{
                background: '#111111',
                border: '1px solid #222222',
                borderRadius: '10px',
                padding: '16px',
                display: 'flex',
                gap: '12px',
                alignItems: 'center'
              }}>
                <span style={{ fontSize: '20px' }}>{item.icon}</span>
                <div>
                  <div style={{ color: '#888888', fontSize: '12px' }}>{item.label}</div>
                  <div style={{ fontWeight: '600' }}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Booking */}
        <div style={{
          background: '#111111',
          border: '1px solid #222222',
          borderRadius: '16px',
          padding: '24px',
          height: 'fit-content'
        }}>
          <div style={{ fontSize: '32px', fontWeight: '800', color: '#E50914', marginBottom: '8px' }}>
            {event.price === 0 ? 'FREE' : `₹${event.price}`}
          </div>
          <div style={{ color: '#888888', fontSize: '13px', marginBottom: '24px' }}>per seat</div>

          <label style={{ fontSize: '14px', color: '#888888', display: 'block', marginBottom: '8px' }}>
            Number of Seats
          </label>
          <input
            type="number"
            min="1"
            max={event.availableSeats}
            value={seats}
            onChange={e => setSeats(Number(e.target.value))}
            style={{
              background: '#0A0A0A',
              border: '1px solid #222222',
              borderRadius: '8px',
              padding: '12px 16px',
              color: 'white',
              fontSize: '16px',
              width: '100%',
              marginBottom: '16px'
            }}
          />

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '24px',
            padding: '16px',
            background: '#0A0A0A',
            borderRadius: '8px'
          }}>
            <span style={{ color: '#888888' }}>Total</span>
            <span style={{ fontWeight: '800', fontSize: '20px', color: '#E50914' }}>
              ₹{seats * event.price}
            </span>
          </div>

          <button
            onClick={handlePayment}
            disabled={paying}
            style={{
              background: paying ? '#333' : '#E50914',
              color: 'white',
              padding: '16px',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '700',
              width: '100%'
            }}
          >
            {paying ? 'Processing...' : 'Book Now →'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default EventDetail