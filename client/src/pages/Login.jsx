import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const { setUser } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await API.post('/auth/login', form)
      setUser(data.user)
      toast.success('Login successful!')
      navigate('/')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(ellipse at center, #1a0000 0%, #0A0A0A 70%)'
    }}>
      <div style={{
        background: '#111111',
        border: '1px solid #222222',
        borderRadius: '16px',
        padding: '48px',
        width: '100%',
        maxWidth: '420px'
      }}>
        <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>
          Welcome Back
        </h2>
        <p style={{ color: '#888888', marginBottom: '32px', fontSize: '14px' }}>
          Login to your Evento account
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            style={{
              background: '#0A0A0A',
              border: '1px solid #222222',
              borderRadius: '8px',
              padding: '14px 16px',
              color: 'white',
              fontSize: '14px',
              width: '100%'
            }}
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            style={{
              background: '#0A0A0A',
              border: '1px solid #222222',
              borderRadius: '8px',
              padding: '14px 16px',
              color: 'white',
              fontSize: '14px',
              width: '100%'
            }}
          />

          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              background: loading ? '#333' : '#E50914',
              color: 'white',
              padding: '14px',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '700',
              marginTop: '8px',
              width: '100%'
            }}
          >
            {loading ? 'Logging in...' : 'Login →'}
          </button>
        </div>

        <p style={{ textAlign: 'center', marginTop: '24px', color: '#888888', fontSize: '14px' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: '#E50914', fontWeight: '600' }}>Register</Link>
        </p>
      </div>
    </div>
  )
}

export default Login