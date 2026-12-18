import { ArrowLeft, Bell, MessageCircle, Briefcase, Sparkles, Tag, CheckCheck } from 'lucide-react'

export default function NotificationsView({ notifications, onMarkAllRead, onSelectNotification, onBack }) {
  const renderIcon = (type) => {
    switch (type) {
      case 'chat':
        return <MessageCircle size={19} color="#0B63F6" />
      case 'job':
        return <Briefcase size={19} color="#059669" />
      case 'offer':
        return <Tag size={19} color="#EA580C" />
      default:
        return <Sparkles size={19} color="#7C3AED" />
    }
  }

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={onBack}
            aria-label="Go back"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '12px',
              background: '#FFFFFF',
              border: '1px solid #E5ECF5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowLeft size={20} color="#121C2D" />
          </button>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.35rem', fontWeight: 800 }}>
            Notifications
          </h1>
        </div>

        <button
          onClick={onMarkAllRead}
          className="btn-outline"
          style={{ padding: '7px 14px', fontSize: '0.82rem' }}
        >
          <CheckCheck size={15} /> Mark all read
        </button>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        {notifications.length === 0 ? (
          <div style={{ padding: '44px 20px', textAlign: 'center', color: '#64748B' }}>
            <Bell size={36} style={{ margin: '0 auto 10px', opacity: 0.45 }} />
            <p>You&apos;re all caught up!</p>
          </div>
        ) : (
          notifications.map((n, idx) => (
            <button
              key={n.id}
              onClick={() => onSelectNotification(n)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '14px',
                padding: '16px 18px',
                background: n.unread ? '#F4F8FF' : '#FFFFFF',
                borderBottom: idx < notifications.length - 1 ? '1px solid #F1F5F9' : 'none',
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: '#FFFFFF',
                  border: '1px solid #E5ECF5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {renderIcon(n.type)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.94rem', color: '#121C2D' }}>
                    {n.title}
                  </span>
                  <span style={{ fontSize: '0.74rem', color: '#8B98AD', flexShrink: 0 }}>
                    {n.time}
                  </span>
                </div>
                <p style={{ fontSize: '0.84rem', color: '#5C6B82', marginTop: '4px', lineHeight: 1.4 }}>
                  {n.body}
                </p>
              </div>
              {n.unread && (
                <span
                  style={{
                    width: '9px',
                    height: '9px',
                    borderRadius: '50%',
                    background: '#0B63F6',
                    marginTop: '6px',
                    flexShrink: 0,
                  }}
                />
              )}
            </button>
          ))
        )}
      </div>
    </div>
  )
}
