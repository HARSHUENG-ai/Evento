import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    toast.success('Logged out!')
    navigate('/')
  }

  return (
    <nav style={{
      background: '#111111',
      borderBottom: '1px solid #222222',
      padding: '0 40px',
      height: '65px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      {/* Logo */}
      <Link to="/" style={{
        fontSize: '24px',
        fontWeight: '800',
        color: '#E50914',
        letterSpacing: '2px'
      }}>
        EVENTO
      </Link>

      {/* Nav Links */}
      <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
        <Link to="/events" style={{
          color: '#888888',
          fontSize: '14px',
          fontWeight: '500',
          transition: 'color 0.2s'
        }}
          onMouseEnter={e => e.target.style.color = '#ffffff'}
          onMouseLeave={e => e.target.style.color = '#888888'}
        >
          Events
        </Link>

        {user ? (
          <>
            <Link to="/my-bookings" style={{
              color: '#888888',
              fontSize: '14px',
              fontWeight: '500'
            }}
              onMouseEnter={e => e.target.style.color = '#ffffff'}
              onMouseLeave={e => e.target.style.color = '#888888'}
            >
              My Bookings
            </Link>

            {user.role === 'admin' && (
              <Link to="/admin" style={{
                color: '#E50914',
                fontSize: '14px',
                fontWeight: '500'
              }}>
                Admin
              </Link>
            )}

            <button onClick={handleLogout} style={{
              background: 'transparent',
              border: '1px solid #E50914',
              color: '#E50914',
              padding: '8px 20px',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'all 0.2s'
            }}
              onMouseEnter={e => {
                e.target.style.background = '#E50914'
                e.target.style.color = '#ffffff'
              }}
              onMouseLeave={e => {
                e.target.style.background = 'transparent'
                e.target.style.color = '#E50914'
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{
              color: '#888888',
              fontSize: '14px',
              fontWeight: '500'
            }}
              onMouseEnter={e => e.target.style.color = '#ffffff'}
              onMouseLeave={e => e.target.style.color = '#888888'}
            >
              Login
            </Link>
            <Link to="/register" style={{
              background: '#E50914',
              color: '#ffffff',
              padding: '8px 20px',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '600'
            }}>
              Register
            </Link>
        <Link to="/profile">My Profile</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar