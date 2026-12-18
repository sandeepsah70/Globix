import { useEffect } from 'react'
import GlobixLogo from './GlobixLogo'

export default function SplashView({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete()
    }, 2000)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '64px',
      }}
    >
      {/* Top branding */}
      <div
        style={{
          zIndex: 2,
          textAlign: 'center',
          padding: '0 24px',
          animation: 'modalFade 0.5s ease-out',
        }}
      >
        <GlobixLogo
          size="lg"
          subtitle="One Powerful Global Digital Platform"
        />
      </div>

      {/* Bottom Earth Globe & Loader */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '720px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginTop: 'auto',
        }}
      >
        <div
          style={{
            width: '100%',
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <img
            src={`${import.meta.env.BASE_URL}images/splash-globe.jpg`}
            alt="GLOBIX Global Network"
            style={{
              width: '100%',
              maxHeight: '56vh',
              objectFit: 'cover',
              objectPosition: 'center top',
              maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 24%)',
              WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 24%)',
            }}
          />
        </div>

        {/* Loading bar & Skip */}
        <div
          style={{
            position: 'absolute',
            bottom: '34px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
            width: '240px',
            zIndex: 3,
          }}
        >
          <div
            style={{
              width: '100%',
              height: '8px',
              background: 'rgba(255,255,255,0.75)',
              borderRadius: '9999px',
              overflow: 'hidden',
              boxShadow: '0 2px 12px rgba(0,0,0,0.18)',
            }}
          >
            <div className="splash-progress-fill" />
          </div>
          <button
            onClick={onComplete}
            style={{
              color: '#FFFFFF',
              fontSize: '0.82rem',
              fontWeight: 600,
              background: 'rgba(15, 23, 42, 0.45)',
              backdropFilter: 'blur(6px)',
              padding: '5px 14px',
              borderRadius: '9999px',
            }}
          >
            Enter Platform →
          </button>
        </div>
      </div>
    </div>
  )
}
