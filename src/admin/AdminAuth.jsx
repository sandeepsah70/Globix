import { useState } from 'react'
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  User,
  ShieldCheck,
  KeyRound,
  ArrowLeft,
  Sparkles,
} from 'lucide-react'
import GlobixLogo from '../components/GlobixLogo'

export const DEFAULT_ADMIN = {
  id: 'admin-1',
  name: 'Sandeep Sah',
  email: 'admin@globix.io',
  password: 'Globix@2026',
  role: 'Super Admin',
  createdAt: '2026-01-01',
}

export default function AdminAuth({ admins, onRegisterAdmin, onLoginSuccess, onExitToSite }) {
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('admin@globix.io')
  const [password, setPassword] = useState('Globix@2026')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState('Super Admin')
  const [inviteCode, setInviteCode] = useState('GLOBIX-ADMIN')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setInfo('')

    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail) {
      setError('Please enter your admin email or mobile.')
      return
    }

    if (mode === 'login') {
      const matched = admins.find(
        (a) => a.email.toLowerCase() === cleanEmail && a.password === password
      )
      if (!matched) {
        setError('Invalid admin email or password. Try admin@globix.io / Globix@2026 or sign up.')
        return
      }
      onLoginSuccess(matched, rememberMe)
      return
    }

    // Sign Up validation
    if (!fullName.trim()) {
      setError('Please enter your full name.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (admins.some((a) => a.email.toLowerCase() === cleanEmail)) {
      setError('An admin account with this email already exists. Please login.')
      return
    }

    const newAdmin = {
      id: `admin-${Date.now()}`,
      name: fullName.trim(),
      email: cleanEmail,
      password,
      role,
      inviteCode: inviteCode.trim() || 'GLOBIX-ADMIN',
      createdAt: new Date().toISOString().slice(0, 10),
    }

    onRegisterAdmin(newAdmin)
    onLoginSuccess(newAdmin, rememberMe)
  }

  const handleFillDefault = () => {
    setMode('login')
    setEmail(DEFAULT_ADMIN.email)
    setPassword(DEFAULT_ADMIN.password)
    setError('')
    setInfo('Default admin credentials filled. Click Login to enter the Admin Console.')
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(145deg, #0E172A 0%, #152647 50%, #0B3E9E 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
      }}
    >
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: '460px',
          padding: '30px 26px',
          borderRadius: '26px',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
          border: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          {onExitToSite ? (
            <button
              type="button"
              onClick={onExitToSite}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '0.82rem',
                fontWeight: 700,
                color: '#5C6B82',
              }}
            >
              <ArrowLeft size={15} /> Back to Marketplace
            </button>
          ) : (
            <a
              href={import.meta.env.BASE_URL}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '0.82rem',
                fontWeight: 700,
                color: '#5C6B82',
              }}
            >
              <ArrowLeft size={15} /> Main Site
            </a>
          )}
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              background: '#EAF2FF',
              color: '#0B63F6',
              fontSize: '0.75rem',
              fontWeight: 800,
              padding: '4px 10px',
              borderRadius: '9999px',
            }}
          >
            <ShieldCheck size={14} /> ADMIN CONSOLE
          </span>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '18px' }}>
          <GlobixLogo size="md" />
          <p style={{ marginTop: '10px', fontSize: '1.08rem', fontWeight: 800, color: '#121C2D' }}>
            {mode === 'login' ? 'Admin Portal Login' : 'Create Admin Account'}
          </p>
          <p style={{ fontSize: '0.82rem', color: '#5C6B82', marginTop: '2px' }}>
            Manage Marketplace Ads, Jobs, Users, Categories &amp; Revenue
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
            marginBottom: '18px',
          }}
        >
          <button
            type="button"
            onClick={() => {
              setMode('login')
              setError('')
              setInfo('')
            }}
            style={{
              padding: '10px 14px',
              borderRadius: '9999px',
              fontWeight: 700,
              fontSize: '0.9rem',
              background: mode === 'login' ? '#0B63F6' : 'transparent',
              color: mode === 'login' ? '#FFFFFF' : '#475569',
              boxShadow: mode === 'login' ? '0 4px 12px rgba(11, 99, 246, 0.25)' : 'none',
            }}
          >
            Admin Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup')
              setEmail('')
              setPassword('')
              setConfirmPassword('')
              setError('')
              setInfo('')
            }}
            style={{
              padding: '10px 14px',
              borderRadius: '9999px',
              fontWeight: 700,
              fontSize: '0.9rem',
              background: mode === 'signup' ? '#0B63F6' : 'transparent',
              color: mode === 'signup' ? '#FFFFFF' : '#475569',
              boxShadow: mode === 'signup' ? '0 4px 12px rgba(11, 99, 246, 0.25)' : 'none',
            }}
          >
            Admin Sign Up
          </button>
        </div>

        {error && (
          <div
            style={{
              background: '#FEF2F2',
              color: '#DC2626',
              padding: '10px 12px',
              borderRadius: '12px',
              fontSize: '0.82rem',
              fontWeight: 600,
              marginBottom: '12px',
              border: '1px solid #FECACA',
            }}
          >
            {error}
          </div>
        )}

        {info && (
          <div
            style={{
              background: '#EFF6FF',
              color: '#0B63F6',
              padding: '10px 12px',
              borderRadius: '12px',
              fontSize: '0.82rem',
              fontWeight: 600,
              marginBottom: '12px',
              border: '1px solid #BFDBFE',
            }}
          >
            {info}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {mode === 'signup' && (
            <div className="form-field">
              <User size={18} color="#64748B" />
              <input
                type="text"
                placeholder="Full Name (e.g., Sandeep Sah)"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-field">
            <Mail size={18} color="#64748B" />
            <input
              type="text"
              placeholder="Admin Email (e.g., admin@globix.io)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {mode === 'signup' && (
            <div className="form-field">
              <ShieldCheck size={18} color="#64748B" />
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="Super Admin">Super Admin</option>
                <option value="Marketplace Moderator">Marketplace Moderator</option>
                <option value="Jobs & Talent Manager">Jobs &amp; Talent Manager</option>
                <option value="Support Admin">Support Admin</option>
              </select>
            </div>
          )}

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
              onClick={() => setShowPassword((p) => !p)}
              aria-label="Toggle password"
              style={{ color: '#64748B', display: 'flex' }}
            >
              {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
          </div>

          {mode === 'signup' && (
            <>
              <div className="form-field">
                <Lock size={18} color="#64748B" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <KeyRound size={18} color="#64748B" />
                <input
                  type="text"
                  placeholder="Admin Access Code (GLOBIX-ADMIN)"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                />
              </div>
            </>
          )}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.82rem',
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
              Keep me signed in
            </label>

            {mode === 'login' && (
              <button
                type="button"
                onClick={() => setInfo('Default Admin: admin@globix.io / Password: Globix@2026')}
                style={{ color: '#0B63F6', fontWeight: 700 }}
              >
                Forgot Password?
              </button>
            )}
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: '100%', padding: '13px 20px', fontSize: '0.96rem', marginTop: '4px' }}
          >
            <span>{mode === 'login' ? 'Login to Admin Panel' : 'Create Admin Account'}</span>
            <ArrowRight size={18} />
          </button>
        </form>

        {/* Demo Credentials Box */}
        <div
          style={{
            marginTop: '18px',
            padding: '12px 14px',
            borderRadius: '14px',
            background: '#F5F8FF',
            border: '1px solid #DCE8FF',
            fontSize: '0.8rem',
            color: '#1E293B',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontWeight: 800, color: '#0B63F6', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <Sparkles size={14} /> Default Admin Credentials
            </span>
            <button
              type="button"
              onClick={handleFillDefault}
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                background: '#0B63F6',
                color: '#FFFFFF',
                padding: '3px 10px',
                borderRadius: '9999px',
              }}
            >
              Auto-Fill
            </button>
          </div>
          <div><strong>Login ID:</strong> <code>admin@globix.io</code></div>
          <div><strong>Password:</strong> <code>Globix@2026</code></div>
        </div>
      </div>
    </div>
  )
}
