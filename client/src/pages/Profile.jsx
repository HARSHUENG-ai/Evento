import { useState, useEffect } from 'react'
import API from '../api'
import toast from 'react-hot-toast'

const Profile = () => {
  const [user, setUser] = useState(null)
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [editMode, setEditMode] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: userData } = await API.get('/auth/profile')
        setUser(userData)
        setForm({ name: userData.name, email: userData.email, phone: userData.phone || '' })
        const { data: bookingData } = await API.get('/booking/my-bookings')
        setBookings(bookingData)
      } catch (err) {
  toast.error(err.response?.data?.message || 'Update failed')

      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const handleUpdate = async () => {
    setSaving(true)
    try {
      const { data } = await API.put('/auth/profile', form)
      setUser(data)
      setEditMode(false)
      toast.success('Profile updated!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '100px', color: '#888' }}>
      <div style={{ fontSize: '40px', marginBottom: '16px' }}>⏳</div>
      Loading your profile...
    </div>
  )

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '40px', fontWeight: '800', color: 'white' }}>
          My <span style={{ color: '#E50914' }}>Profile</span>
        </h1>
        <p style={{ color: '#888' }}>Manage your account and bookings</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>

        <div>
          <div style={{ background: '#111', border: '1px solid #222', borderRadius: '16px', padding: '32px', textAlign: 'center' }}>
            <div style={{
              width: '90px', height: '90px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #E50914, #ff4d4d)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '36px', fontWeight: '800', color: 'white', margin: '0 auto 20px'
            }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>

            {!editMode ? (
              <>
                <h2 style={{ fontSize: '22px', fontWeight: '700', color: 'white', marginBottom: '8px' }}>{user?.name}</h2>
                <p style={{ color: '#888', fontSize: '14px', marginBottom: '6px' }}>✉️ {user?.email}</p>
                {user?.phone && <p style={{ color: '#888', fontSize: '14px', marginBottom: '6px' }}>📞 {user?.phone}</p>}
                <div style={{
                  display: 'inline-block',
                  background: user?.role === 'admin' ? '#E50914' : '#1a1a1a',
                  border: `1px solid ${user?.role === 'admin' ? '#E50914' : '#333'}`,
                  color: user?.role === 'admin' ? 'white' : '#aaa',
                  padding: '4px 12px', borderRadius: '20px', fontSize: '12px',
                  fontWeight: '600', marginTop: '12px', textTransform: 'uppercase', letterSpacing: '1px'
                }}>
                  {user?.role || 'User'}
                </div>
                <button onClick={() => setEditMode(true)} style={{
                  marginTop: '24px', width: '100%', background: 'transparent',
                  border: '1px solid #E50914', color: '#E50914', padding: '10px',
                  borderRadius: '8px', fontWeight: '700', fontSize: '14px', cursor: 'pointer'
                }}>
                  ✏️ Edit Profile
                </button>
              </>
            ) : (
              <>
                <h3 style={{ color: 'white', marginBottom: '20px', fontWeight: '700' }}>Edit Profile</h3>
                {['name', 'email', 'phone'].map(field => (
                  <input key={field}
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    value={form[field]}
                    onChange={e => setForm({ ...form, [field]: e.target.value })}
                    style={{
                      width: '100%', background: '#0A0A0A', border: '1px solid #333',
                      borderRadius: '8px', padding: '10px 14px', color: 'white',
                      fontSize: '14px', marginBottom: '12px', boxSizing: 'border-box'
                    }}
                  />
                ))}
                <button onClick={handleUpdate} disabled={saving} style={{
                  width: '100%', background: '#E50914', color: 'white', padding: '10px',
                  borderRadius: '8px', fontWeight: '700', fontSize: '14px',
                  cursor: 'pointer', border: 'none', marginBottom: '8px'
                }}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
                <button onClick={() => setEditMode(false)} style={{
                  width: '100%', background: 'transparent', border: '1px solid #444',
                  color: '#888', padding: '10px', borderRadius: '8px',
                  fontWeight: '600', fontSize: '14px', cursor: 'pointer'
                }}>
                  Cancel
                </button>
              </>
            )}
          </div>

          <div style={{
            background: '#111', border: '1px solid #222', borderRadius: '16px',
            padding: '24px', marginTop: '16px', display: 'grid',
            gridTemplateColumns: '1fr 1fr', gap: '16px', textAlign: 'center'
          }}>
            <div>
              <div style={{ fontSize: '28px', fontWeight: '800', color: '#E50914' }}>{bookings.length}</div>
              <div style={{ fontSize: '12px', color: '#888', marginTop: '4px' }}>Total Bookings</div>
            </div>
            <div>
              <div style={{ fontSize: '28px', fontWeight: '800', color: '#E50914' }}>
                {bookings.filter(b => new Date(b.event?.date) >= new Date()).length}
              </div>
              <div style={{ fontSize: '12px', color: '#888', marginTop: '4px' }}>Upcoming</div>
            </div>
          </div>
        </div>

        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '700', color: 'white', marginBottom: '20px' }}>My Bookings</h2>

          {bookings.length === 0 ? (
            <div style={{
              background: '#111', border: '1px solid #222', borderRadius: '16px',
              padding: '60px', textAlign: 'center', color: '#555'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎟️</div>
              <p style={{ fontSize: '16px' }}>No bookings yet</p>
              <p style={{ fontSize: '13px', marginTop: '8px' }}>Book an event to see it here!</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {bookings.map(booking => {
                const isPast = new Date(booking.event?.date) < new Date()
                return (
                  <div key={booking._id} style={{
                    background: '#111',
                    border: `1px solid ${isPast ? '#222' : '#2a1a1a'}`,
                    borderLeft: `4px solid ${isPast ? '#444' : '#E50914'}`,
                    borderRadius: '12px', padding: '20px',
                    display: 'grid', gridTemplateColumns: '60px 1fr auto',
                    gap: '16px', alignItems: 'center'
                  }}>
                    <img src={booking.event?.image || 'https://via.placeholder.com/60'}
                      alt={booking.event?.title}
                      style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
                    <div>
                      <h3 style={{ fontWeight: '700', color: 'white', marginBottom: '4px' }}>{booking.event?.title || 'Event'}</h3>
                      <p style={{ color: '#888', fontSize: '13px', marginBottom: '4px' }}>
                        📍 {booking.event?.location} &nbsp;•&nbsp; 📅 {new Date(booking.event?.date).toLocaleDateString('en-IN')}
                      </p>
                      <p style={{ color: '#666', fontSize: '12px' }}>
                        🪑 Seats: {booking.seats} &nbsp;•&nbsp; 💰 ₹{booking.totalAmount}
                      </p>
                    </div>
                    <span style={{
                      background: isPast ? '#1a1a1a' : '#1a0a0a',
                      color: isPast ? '#666' : '#E50914',
                      border: `1px solid ${isPast ? '#333' : '#E50914'}`,
                      padding: '4px 12px', borderRadius: '20px', fontSize: '11px',
                      fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px'
                    }}>
                      {isPast ? 'Completed' : 'Upcoming'}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile