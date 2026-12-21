import { useState } from 'react'
import { Mail, Lock, Eye, EyeOff, ArrowRight, User, Phone, ShieldCheck } from 'lucide-react'
import GlobixLogo from './GlobixLogo'

export default function AuthView({ onLoginSuccess, onOpenAdmin }) {
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [identifier, setIdentifier] = useState('sandeep.sah@globix.io')
  const [fullName, setFullName] = useState('')
  const [password, setPassword] = useState('••••••••')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!identifier.trim()) {
      setMessage('Please enter your Email or Mobile Number.')
      return
    }
    const displayName = mode === 'signup' && fullName.trim() ? fullName.trim() : 'Sandeep Sah'
    onLoginSuccess(displayName)
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #F8FAFF 0%, #EEF3FB 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px 14px',
      }}
    >
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: '430px',
          padding: '26px 20px',
          borderRadius: '26px',
          boxShadow: '0 20px 50px rgba(17, 35, 71, 0.08)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <GlobixLogo size="md" />
          <p
            style={{
              marginTop: '14px',
              fontSize: '1.05rem',
              fontWeight: 700,
              color: '#172133',
            }}
          >
            {mode === 'login' ? 'Login to your account' : 'Create your GLOBIX account'}
          </p>
        </div>

        {/* Pill Toggle */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '8px',
            background: '#F1F5FA',
            padding: '5px',
            borderRadius: '9999px',
            marginBottom: '22px',
          }}
        >
          <button
            type="button"
            onClick={() => {
              setMode('login')
              setMessage('')
            }}
            style={{
              padding: '10px 14px',
              borderRadius: '9999px',
              fontWeight: 700,
              fontSize: '0.92rem',
              background: mode === 'login' ? '#0B63F6' : 'transparent',
              color: mode === 'login' ? '#FFFFFF' : '#475569',
              boxShadow: mode === 'login' ? '0 4px 12px rgba(11, 99, 246, 0.25)' : 'none',
              transition: 'all 0.18s ease',
            }}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup')
              setMessage('')
            }}
            style={{
              padding: '10px 14px',
              borderRadius: '9999px',
              fontWeight: 700,
              fontSize: '0.92rem',
              background: mode === 'signup' ? '#0B63F6' : 'transparent',
              color: mode === 'signup' ? '#FFFFFF' : '#475569',
              boxShadow: mode === 'signup' ? '0 4px 12px rgba(11, 99, 246, 0.25)' : 'none',
              transition: 'all 0.18s ease',
            }}
          >
            Sign Up
          </button>
        </div>

        {message && (
          <div
            style={{
              background: '#EFF6FF',
              color: '#0B63F6',
              padding: '10px 12px',
              borderRadius: '12px',
              fontSize: '0.84rem',
              fontWeight: 600,
              marginBottom: '14px',
            }}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {mode === 'signup' && (
            <div className="form-field">
              <User size={18} color="#64748B" />
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-field">
            {mode === 'signup' ? <Phone size={18} color="#64748B" /> : <Mail size={18} color="#64748B" />}
            <input
              type="text"
              placeholder="Email / Mobile Number"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <Lock size={18} color="#64748B" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label="Toggle password visibility"
              style={{ color: '#64748B', display: 'flex' }}
            >
              {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.84rem',
              marginTop: '2px',
            }}
          >
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: '#334155', fontWeight: 500 }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ accentColor: '#0B63F6', width: '16px', height: '16px' }}
              />
              Remember Me
            </label>
            <button
              type="button"
              onClick={() => setMessage('Password reset link sent to your registered email / mobile!')}
              style={{ color: '#334155', fontWeight: 600 }}
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{
              width: '100%',
              padding: '13px 20px',
              fontSize: '1rem',
              marginTop: '4px',
            }}
          >
            <span>{mode === 'login' ? 'Login' : 'Create Account'}</span>
            <ArrowRight size={18} />
          </button>
        </form>

        {/* Divider */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            margin: '20px 0 16px',
            color: '#8B98AD',
            fontSize: '0.82rem',
            fontWeight: 500,
          }}
        >
          <div style={{ flex: 1, height: '1px', background: '#E5ECF5' }} />
          <span>or continue with</span>
          <div style={{ flex: 1, height: '1px', background: '#E5ECF5' }} />
        </div>

        {/* Social Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', marginBottom: '20px' }}>
          <button
            type="button"
            onClick={() => onLoginSuccess('Sandeep Sah')}
            aria-label="Continue with Google"
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              border: '1px solid #E5ECF5',
              background: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              fontWeight: 800,
              fontSize: '1.15rem',
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"/>
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"/>
              <path fill="#FBBC05" d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.1-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.9v-2.3z"/>
              <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 20.4 7.4 23 12 23z"/>
            </svg>
          </button>

          <button
            type="button"
            onClick={() => onLoginSuccess('Sandeep Sah')}
            aria-label="Continue with Facebook"
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              border: '1px solid #E5ECF5',
              background: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#1877F2">
              <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 16.99 22 12z"/>
            </svg>
          </button>

          <button
            type="button"
            onClick={() => onLoginSuccess('Sandeep Sah')}
            aria-label="Continue with Apple"
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              border: '1px solid #E5ECF5',
              background: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#111827">
              <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z"/>
            </svg>
          </button>
        </div>

        <p style={{ textAlign: 'center', fontSize: '0.88rem', color: '#475569' }}>
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button
            type="button"
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
            style={{ color: '#0B63F6', fontWeight: 700 }}
          >
            {mode === 'login' ? 'Sign Up' : 'Login'}
          </button>
        </p>

        {onOpenAdmin && (
          <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid #EEF2F8', textAlign: 'center' }}>
            <button
              type="button"
              onClick={onOpenAdmin}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: '#111B2E',
                color: '#FFFFFF',
                fontSize: '0.82rem',
                fontWeight: 700,
                padding: '8px 16px',
                borderRadius: '9999px',
              }}
            >
              <ShieldCheck size={15} color="#7ED321" /> Open Admin Panel Login
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
