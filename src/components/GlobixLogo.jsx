export default function GlobixLogo({ size = 'md', showWordmark = true, subtitle = '' }) {
  const sizes = {
    sm: { icon: 28, text: '1.1rem', gap: '6px' },
    md: { icon: 36, text: '1.45rem', gap: '8px' },
    lg: { icon: 64, text: '2.25rem', gap: '10px' },
  }
  const s = sizes[size] || sizes.md

  return (
    <div className="globix-logo-wrap" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: s.gap,
        }}
      >
        <svg
          width={s.icon}
          height={s.icon}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="globixGreen" x1="8" y1="54" x2="72" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#84E026" />
              <stop offset="50%" stopColor="#58C314" />
              <stop offset="100%" stopColor="#2EA410" />
            </linearGradient>
            <linearGradient id="globixDark" x1="20" y1="12" x2="60" y2="68" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#243147" />
              <stop offset="100%" stopColor="#121B2B" />
            </linearGradient>
          </defs>
          {/* Back arc of green orbit */}
          <path
            d="M14 48 C18 32, 39 20, 62 23"
            stroke="url(#globixGreen)"
            strokeWidth="5.5"
            strokeLinecap="round"
            opacity="0.35"
          />
          {/* Bold G */}
          <path
            d="M55.5 24.5C50.8 19.6 44.3 17 37.5 17C23.9 17 14 26.8 14 40C14 53.2 23.9 63 37.5 63C49.8 63 59.4 54.8 60.8 43.2H39.5V34.6H69.5C70 36.7 70.2 38.7 70.2 40.8C70.2 58.6 56.6 72 37.5 72C19.2 72 5 57.9 5 40C5 22.1 19.2 8 37.5 8C46.7 8 55 11.4 61.3 17.5L55.5 24.5Z"
            fill="url(#globixDark)"
            transform="translate(3, 0) scale(0.92)"
          />
          {/* Front green swoosh */}
          <path
            d="M6 53 C18 65, 58 46, 73 24 C67 39, 44 63, 14 58 C9 57, 7 55, 6 53Z"
            fill="url(#globixGreen)"
          />
          <circle cx="72" cy="24" r="3.2" fill="#84E026" />
        </svg>

        {showWordmark && (
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontWeight: 800,
              fontSize: s.text,
              letterSpacing: '-0.03em',
              color: '#172133',
              lineHeight: 1,
            }}
          >
            GLOBIX
          </span>
        )}
      </div>

      {subtitle && (
        <p
          style={{
            marginTop: '6px',
            fontSize: size === 'lg' ? '0.95rem' : '0.8rem',
            fontWeight: 600,
            color: '#2E3B52',
            letterSpacing: '-0.01em',
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
