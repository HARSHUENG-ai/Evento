import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import API from '../api'
import toast from 'react-hot-toast'

const VerifyOTP = () => {
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const { state } = useLocation()
  const navigate = useNavigate()

  const handleVerify = async () => {
    setLoading(true)
    try {
      await API.post('/auth/verify-otp', { userId: state?.userId, otp })
      toast.success('Email verified!')
      navigate('/login')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid OTP')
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
        maxWidth: '420px',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>Verify OTP</h2>
        <p style={{ color: '#888888', marginBottom: '8px', fontSize: '14px' }}>
          OTP sent to: <span style={{ color: '#E50914' }}>{state?.email}</span>
        </p>
        <p style={{ color: '#888888', marginBottom: '32px', fontSize: '14px' }}>
          Enter the 6-digit OTP
        </p>
        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={e => setOtp(e.target.value)}
          maxLength={6}
          style={{
            background: '#0A0A0A',
            border: '1px solid #222222',
            borderRadius: '8px',
            padding: '14px 16px',
            color: 'white',
            fontSize: '24px',
            width: '100%',
            textAlign: 'center',
            letterSpacing: '8px',
            marginBottom: '16px'
          }}
        />
        <button
          onClick={handleVerify}
          disabled={loading}
          style={{
            background: loading ? '#333' : '#E50914',
            color: 'white',
            padding: '14px',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '700',
            width: '100%'
          }}
        >
          {loading ? 'Verifying...' : 'Verify OTP →'}
        </button>
      </div>
    </div>
  )
}

export default VerifyOTP