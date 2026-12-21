import { useState } from 'react'
import {
  BadgeCheck,
  Crown,
  ArrowRight,
  ChevronRight,
  FileText,
  Briefcase,
  CreditCard,
  Settings,
  Megaphone,
  TrendingUp,
  LogOut,
  X,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react'

export default function ProfileView({
  userName,
  ads,
  appliedJobsCount,
  messagesCount,
  onNavigate,
  onOpenAuth,
  onShowSplash,
}) {
  const [activeModal, setActiveModal] = useState(null) // 'ads' | 'jobs' | 'subscription' | 'earnings' | 'settings'
  const [selectedPlan, setSelectedPlan] = useState('Premium Plan')
  const [emailAlerts, setEmailAlerts] = useState(true)
  const [instantChat, setInstantChat] = useState(true)

  const totalAdsStat = 124 + Math.max(0, ads.length - 8)
  const userAds = ads.filter((a) => a.seller === userName || a.seller === 'Sandeep Sah')

  const menuItems = [
    {
      id: 'ads',
      label: 'My Ads & Services',
      icon: Megaphone,
      iconBg: '#FFF3E8',
      iconColor: '#EA580C',
      badge: `${userAds.length} Active`,
    },
    {
      id: 'jobs',
      label: 'My Jobs',
      icon: Briefcase,
      iconBg: '#FFF3E8',
      iconColor: '#EA580C',
      badge: `${appliedJobsCount} Applied`,
    },
    {
      id: 'subscription',
      label: 'My Subscription',
      icon: Crown,
      iconBg: '#FEF9C3',
      iconColor: '#CA8A04',
      badge: selectedPlan,
    },
    {
      id: 'earnings',
      label: 'Earnings & Payments',
      icon: CreditCard,
      iconBg: '#E6F9FC',
      iconColor: '#0891B2',
      badge: '$2,840',
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      iconBg: '#F3EEFF',
      iconColor: '#7C3AED',
      badge: null,
    },
  ]

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto' }}>
      {/* Profile Header Card */}
      <div
        className="card"
        style={{
          padding: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ position: 'relative' }}>
            <div
              style={{
                width: '74px',
                height: '74px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #DBEAFE 0%, #EFF6FF 100%)',
                border: '3px solid #FFFFFF',
                boxShadow: '0 4px 14px rgba(11,99,246,0.16)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.2rem',
              }}
            >
              👨🏽‍💼
            </div>
            <span
              style={{
                position: 'absolute',
                bottom: '3px',
                right: '3px',
                width: '15px',
                height: '15px',
                borderRadius: '50%',
                background: '#22C55E',
                border: '2.5px solid #FFFFFF',
              }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.28rem', fontWeight: 800 }}>
                {userName}
              </h1>
              <BadgeCheck size={20} color="#0B63F6" fill="#0B63F6" stroke="#FFFFFF" />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px', flexWrap: 'wrap' }}>
              <span
                style={{
                  background: '#F1F5F9',
                  color: '#334155',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  padding: '4px 10px',
                  borderRadius: '9999px',
                }}
              >
                Seller
              </span>
              <span
                style={{
                  background: '#FFD200',
                  color: '#5C3400',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                <Crown size={13} /> {selectedPlan}
              </span>
            </div>
          </div>
        </div>

        <button
          className="btn-outline"
          style={{ padding: '8px 14px', fontSize: '0.82rem' }}
          onClick={() => onNavigate('post-ad')}
        >
          + Post New Ad
        </button>
      </div>

      {/* 3 Stat Cards matching mockup */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '12px',
          marginBottom: '16px',
        }}
      >
        <div className="card" style={{ padding: '16px 12px', textAlign: 'center' }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: '#F3EEFF',
              color: '#7C3AED',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 8px',
            }}
          >
            <FileText size={17} />
          </div>
          <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#121C2D' }}>{totalAdsStat}</div>
          <div style={{ fontSize: '0.78rem', color: '#5C6B82', fontWeight: 500 }}>Total Ads</div>
        </div>

        <div className="card" style={{ padding: '16px 12px', textAlign: 'center' }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: '#EAF2FF',
              color: '#0B63F6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 8px',
            }}
          >
            <TrendingUp size={17} />
          </div>
          <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#121C2D' }}>8.5K</div>
          <div style={{ fontSize: '0.78rem', color: '#5C6B82', fontWeight: 500 }}>Views</div>
        </div>

        <div className="card" style={{ padding: '16px 12px', textAlign: 'center' }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: '#EEF2FF',
              color: '#4F46E5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 8px',
            }}
          >
            <Megaphone size={17} />
          </div>
          <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#121C2D' }}>{messagesCount}</div>
          <div style={{ fontSize: '0.78rem', color: '#5C6B82', fontWeight: 500 }}>Messages</div>
        </div>
      </div>

      {/* Grow Your Business Purple Banner */}
      <div
        style={{
          background: 'var(--purple-grad)',
          borderRadius: '20px',
          padding: '20px 22px',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          marginBottom: '18px',
          boxShadow: '0 14px 30px rgba(78, 34, 232, 0.25)',
          overflow: 'hidden',
        }}
      >
        <div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.22rem', fontWeight: 800, marginBottom: '4px' }}>
            Grow Your Business
          </h2>
          <p style={{ fontSize: '0.84rem', opacity: 0.9, marginBottom: '14px' }}>
            Go Premium &amp; Get More Benefits
          </p>
          <button
            className="btn-yellow"
            style={{ padding: '9px 16px', fontSize: '0.85rem' }}
            onClick={() => setActiveModal('subscription')}
          >
            <span>Upgrade Now</span>
            <ArrowRight size={15} />
          </button>
        </div>

        {/* Ascending growth chart illustration matching mockup */}
        <svg width="92" height="72" viewBox="0 0 92 72" fill="none" style={{ flexShrink: 0 }}>
          <rect x="6" y="42" width="14" height="24" rx="4" fill="#F59E0B" />
          <rect x="26" y="32" width="14" height="34" rx="4" fill="#38BDF8" />
          <rect x="46" y="20" width="14" height="46" rx="4" fill="#FACC15" />
          <rect x="66" y="10" width="14" height="56" rx="4" fill="#A3E635" />
          <path d="M6 34 L34 22 L54 14 L82 4" stroke="#FFD200" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M73 3 L83 4 L80 14" stroke="#FFD200" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Menu List matching mockup */}
      <div className="card" style={{ overflow: 'hidden' }}>
        {menuItems.map((item, idx) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => setActiveModal(item.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '15px 18px',
                borderBottom: idx < menuItems.length - 1 ? '1px solid #F1F5F9' : 'none',
                background: '#FFFFFF',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '11px',
                    background: item.iconBg,
                    color: item.iconColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={19} />
                </div>
                <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#121C2D' }}>
                  {item.label}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {item.badge && (
                  <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#64748B' }}>
                    {item.badge}
                  </span>
                )}
                <ChevronRight size={18} color="#94A3B8" />
              </div>
            </button>
          )
        })}
      </div>

      {/* Admin Panel Card below Seller Profile Menu */}
      <div
        style={{
          marginTop: '18px',
          background: 'linear-gradient(125deg, #111B2E 0%, #172B52 65%, #0B4AC2 100%)',
          borderRadius: '18px',
          padding: '18px 20px',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '14px',
          boxShadow: '0 10px 26px rgba(17, 27, 46, 0.18)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <ShieldCheck size={22} color="#7ED321" />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1rem' }}>Admin Panel</div>
            <div style={{ fontSize: '0.8rem', color: '#CBD5E1' }}>
              Login / Sign Up to manage Marketplace, Users &amp; Payouts
            </div>
          </div>
        </div>

        <button
          className="btn-yellow"
          style={{ padding: '9px 16px', fontSize: '0.85rem' }}
          onClick={() => onNavigate('admin')}
        >
          <span>Admin Login</span>
          <ArrowRight size={15} />
        </button>
      </div>

      {/* Quick Demo Links (Switch Account / Replay Splash) */}
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '18px', flexWrap: 'wrap' }}>
        <button className="btn-outline" style={{ fontSize: '0.82rem', padding: '8px 14px' }} onClick={onShowSplash}>
          Replay Splash Screen
        </button>
        <button
          className="btn-outline"
          style={{ fontSize: '0.82rem', padding: '8px 14px', color: '#EF4444' }}
          onClick={onOpenAuth}
        >
          <LogOut size={15} /> Switch / Login Screen
        </button>
      </div>

      {/* Interactive Modal for Profile Menu Items */}
      {activeModal && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                {menuItems.find((m) => m.id === activeModal)?.label}
              </h3>
              <button onClick={() => setActiveModal(null)} aria-label="Close">
                <X size={20} color="#64748B" />
              </button>
            </div>

            {activeModal === 'ads' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {userAds.map((ad) => (
                  <div
                    key={ad.id}
                    style={{
                      padding: '12px',
                      borderRadius: '12px',
                      border: '1px solid #E5ECF5',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{ad.title}</div>
                      <div style={{ fontSize: '0.78rem', color: '#5C6B82' }}>
                        {ad.categoryLabel} · {ad.views} views
                      </div>
                    </div>
                    <span style={{ fontWeight: 800, color: '#0B63F6' }}>
                      {ad.price ? `$${ad.price}` : 'Free'}
                    </span>
                  </div>
                ))}
                <button
                  className="btn-primary"
                  style={{ marginTop: '8px' }}
                  onClick={() => {
                    setActiveModal(null)
                    onNavigate('post-ad')
                  }}
                >
                  + Post Another Ad
                </button>
              </div>
            )}

            {activeModal === 'jobs' && (
              <div>
                <p style={{ color: '#5C6B82', fontSize: '0.9rem', marginBottom: '14px' }}>
                  You have applied to <strong>{appliedJobsCount}</strong> job(s) on GLOBIX Jobs.
                </p>
                <button
                  className="btn-primary"
                  onClick={() => {
                    setActiveModal(null)
                    onNavigate('jobs')
                  }}
                >
                  Browse All Jobs
                </button>
              </div>
            )}

            {activeModal === 'subscription' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { name: 'Starter Plan', price: 'Free', desc: 'Up to 10 active ads / month' },
                  { name: 'Premium Plan', price: '$19 / mo', desc: 'Unlimited ads, verified badge & 5x boost' },
                  { name: 'Global Enterprise', price: '$49 / mo', desc: 'Multi-storefront & priority talent access' },
                ].map((plan) => (
                  <button
                    key={plan.name}
                    onClick={() => setSelectedPlan(plan.name)}
                    style={{
                      padding: '14px',
                      borderRadius: '14px',
                      border: selectedPlan === plan.name ? '2px solid #0B63F6' : '1px solid #E5ECF5',
                      background: selectedPlan === plan.name ? '#F2F7FF' : '#FFFFFF',
                      textAlign: 'left',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>{plan.name}</div>
                      <div style={{ fontSize: '0.8rem', color: '#5C6B82' }}>{plan.desc}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, color: '#0B63F6' }}>
                      {plan.price}
                      {selectedPlan === plan.name && <CheckCircle2 size={17} />}
                    </div>
                  </button>
                ))}
              </div>
            )}

            {activeModal === 'earnings' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ background: '#F0FDF4', padding: '16px', borderRadius: '14px' }}>
                  <div style={{ fontSize: '0.8rem', color: '#166534', fontWeight: 600 }}>Available Payout Balance</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#15803D' }}>$2,840.00</div>
                </div>
                <div style={{ fontSize: '0.85rem', color: '#5C6B82' }}>
                  Last payout: $640.00 transferred to HDFC Bank ••4821 on 14 Dec.
                </div>
              </div>
            )}

            {activeModal === 'settings' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 600 }}>
                  <span>Email &amp; Offer Alerts</span>
                  <input
                    type="checkbox"
                    checked={emailAlerts}
                    onChange={(e) => setEmailAlerts(e.target.checked)}
                    style={{ width: '18px', height: '18px', accentColor: '#0B63F6' }}
                  />
                </label>
                <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 600 }}>
                  <span>Instant Buyer Chat</span>
                  <input
                    type="checkbox"
                    checked={instantChat}
                    onChange={(e) => setInstantChat(e.target.checked)}
                    style={{ width: '18px', height: '18px', accentColor: '#0B63F6' }}
                  />
                </label>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
