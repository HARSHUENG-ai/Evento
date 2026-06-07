import { useState, useEffect, useCallback } from 'react'
import API from '../api'
import toast from 'react-hot-toast'

const AdminDashboard = () => {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    title: '', description: '', date: '', location: '',
    price: '', totalSeats: '', image: ''
  })

  const fetchEvents = useCallback(async () => {
    try {
      const { data } = await API.get('/events')
      setEvents(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [])

 useEffect(() => {
  const loadEvents = async () => {
    await fetchEvents()
  }
  loadEvents()
}, [fetchEvents])

  const handleCreate = async () => {
    try {
      await API.post('/events', form)
      toast.success('Event created!')
      setShowForm(false)
      setForm({ title: '', description: '', date: '', location: '', price: '', totalSeats: '', image: '' })
      fetchEvents()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return
    try {
      await API.delete(`/events/${id}`)
      toast.success('Event deleted!')
      fetchEvents()
    } catch (_err) {
  toast.error(_err.response?.data?.message || 'Failed')
}
  }

  const inputStyle = {
    background: '#0A0A0A',
    border: '1px solid #222222',
    borderRadius: '8px',
    padding: '12px 16px',
    color: 'white',
    fontSize: '14px',
    width: '100%'
  }

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '100px', color: '#888' }}>Loading...</div>
  )

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div>
          <h1 style={{ fontSize: '40px', fontWeight: '800' }}>
            Admin <span style={{ color: '#E50914' }}>Dashboard</span>
          </h1>
          <p style={{ color: '#888888' }}>Manage your events</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            background: '#E50914',
            color: 'white',
            padding: '12px 24px',
            borderRadius: '8px',
            fontWeight: '700',
            fontSize: '14px'
          }}
        >
          {showForm ? 'Cancel' : '+ Create Event'}
        </button>
      </div>

      {showForm && (
        <div style={{
          background: '#111111',
          border: '1px solid #E50914',
          borderRadius: '16px',
          padding: '32px',
          marginBottom: '40px'
        }}>
          <h2 style={{ marginBottom: '24px', fontWeight: '700' }}>Create New Event</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <input placeholder="Event Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} style={inputStyle} />
            <input placeholder="Location" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} style={inputStyle} />
            <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={inputStyle} />
            <input placeholder="Price (₹)" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} style={inputStyle} />
            <input placeholder="Total Seats" type="number" value={form.totalSeats} onChange={e => setForm({ ...form, totalSeats: e.target.value })} style={inputStyle} />
            <input placeholder="Image URL" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} style={inputStyle} />
            <textarea
              placeholder="Description"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              style={{ ...inputStyle, gridColumn: '1 / -1', height: '100px', resize: 'vertical' }}
            />
          </div>
          <button
            onClick={handleCreate}
            style={{
              background: '#E50914',
              color: 'white',
              padding: '14px 32px',
              borderRadius: '8px',
              fontWeight: '700',
              marginTop: '16px'
            }}
          >
            Create Event →
          </button>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {events.map(event => (
          <div key={event._id} style={{
            background: '#111111',
            border: '1px solid #222222',
            borderRadius: '12px',
            padding: '20px',
            display: 'grid',
            gridTemplateColumns: '60px 1fr auto auto auto',
            gap: '16px',
            alignItems: 'center'
          }}>
            <img src={event.image} alt={event.title} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
            <div>
              <h3 style={{ fontWeight: '700', marginBottom: '4px' }}>{event.title}</h3>
              <p style={{ color: '#888888', fontSize: '13px' }}>📍 {event.location} • 📅 {new Date(event.date).toLocaleDateString('en-IN')}</p>
            </div>
            <span style={{ color: '#E50914', fontWeight: '700' }}>₹{event.price}</span>
            <span style={{ color: '#888888', fontSize: '13px' }}>🪑 {event.availableSeats}/{event.totalSeats}</span>
            <button
              onClick={() => handleDelete(event._id)}
              style={{
                background: 'transparent',
                border: '1px solid #E50914',
                color: '#E50914',
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '13px',
                fontWeight: '600'
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminDashboard