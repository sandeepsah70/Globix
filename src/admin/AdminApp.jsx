import { useState, useEffect } from 'react'
import {
  LayoutDashboard,
  Megaphone,
  Briefcase,
  Users,
  LayoutGrid,
  MessageCircle,
  CreditCard,
  Settings,
  LogOut,
  Search,
  Plus,
  Trash2,
  CheckCircle2,
  XCircle,
  Star,
  BadgeCheck,
  Crown,
  Menu,
  X,
  ExternalLink,
  TrendingUp,
  Eye,
  ShieldCheck,
  Send,
  DollarSign,
} from 'lucide-react'
import GlobixLogo from '../components/GlobixLogo'
import AdminAuth, { DEFAULT_ADMIN } from './AdminAuth'
import {
  INITIAL_ADS,
  INITIAL_JOBS,
  INITIAL_CHATS,
  CATEGORIES,
} from '../data/mockData'

const INITIAL_USERS = [
  { id: 'u-1', name: 'Sandeep Sah', email: 'sandeep.sah@globix.io', role: 'Seller', plan: 'Premium Plan', verified: true, status: 'Active', adsCount: 124, revenue: '$2,840', emoji: '👨🏽‍💼' },
  { id: 'u-2', name: 'Priya Sharma', email: 'priya.sharma@globix.io', role: 'Seller', plan: 'Premium Plan', verified: true, status: 'Active', adsCount: 48, revenue: '$1,420', emoji: '👩🏽' },
  { id: 'u-3', name: 'Rahul Kumar', email: 'rahul.k@globix.io', role: 'Auto Seller', plan: 'Starter Plan', verified: true, status: 'Active', adsCount: 12, revenue: '$640', emoji: '👨🏽' },
  { id: 'u-4', name: 'Global Seller', email: 'store@globalseller.com', role: 'Enterprise', plan: 'Global Enterprise', verified: true, status: 'Active', adsCount: 215, revenue: '$9,120', emoji: '🧑🏽‍💼' },
  { id: 'u-5', name: 'Anita Singh', email: 'anita.singh@globix.io', role: 'Buyer / Seller', plan: 'Starter Plan', verified: true, status: 'Active', adsCount: 6, revenue: '$180', emoji: '👩🏻' },
  { id: 'u-6', name: 'Tech World', email: 'hello@techworld.io', role: 'Partner Store', plan: 'Global Enterprise', verified: true, status: 'Active', adsCount: 89, revenue: '$5,450', emoji: '🌐' },
  { id: 'u-7', name: 'Rohit Mehta', email: 'rohit.mehta@globix.io', role: 'Buyer', plan: 'Starter Plan', verified: false, status: 'Pending', adsCount: 2, revenue: '$0', emoji: '🧑🏽' },
]

const INITIAL_PAYOUTS = [
  { id: 'PAY-9041', user: 'Sandeep Sah', method: 'HDFC Bank ••4821', amount: '$640.00', date: '18 Dec 2026', status: 'Completed' },
  { id: 'PAY-9042', user: 'Global Seller', method: 'Stripe Connect', amount: '$2,150.00', date: '19 Dec 2026', status: 'Pending' },
  { id: 'PAY-9043', user: 'Priya Sharma', method: 'UPI ••9912', amount: '$390.00', date: '20 Dec 2026', status: 'Pending' },
  { id: 'PAY-9044', user: 'Tech World', method: 'Wise Transfer', amount: '$1,480.00', date: '21 Dec 2026', status: 'Completed' },
]

export default function AdminApp({ onExitToSite } = {}) {
  const [admins, setAdmins] = useState(() => {
    try {
      const saved = localStorage.getItem('globix_admin_accounts_v1')
      return saved ? JSON.parse(saved) : [DEFAULT_ADMIN]
    } catch {
      return [DEFAULT_ADMIN]
    }
  })

  const [currentAdmin, setCurrentAdmin] = useState(() => {
    try {
      const saved = localStorage.getItem('globix_admin_session_v1')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  const [activeNav, setActiveNav] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [search, setSearch] = useState('')

  // Shared platform data synced via localStorage
  const [ads, setAds] = useState(() => {
    try {
      const saved = localStorage.getItem('globix_ads_v1')
      const list = saved ? JSON.parse(saved) : INITIAL_ADS
      return list.map((a) => ({ status: 'Approved', ...a }))
    } catch {
      return INITIAL_ADS.map((a) => ({ status: 'Approved', ...a }))
    }
  })

  const [jobs, setJobs] = useState(() => {
    try {
      const saved = localStorage.getItem('globix_jobs_v1')
      return saved ? JSON.parse(saved) : INITIAL_JOBS
    } catch {
      return INITIAL_JOBS
    }
  })

  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('globix_users_v1')
      return saved ? JSON.parse(saved) : INITIAL_USERS
    } catch {
      return INITIAL_USERS
    }
  })

  const [categories, setCategories] = useState(() => {
    try {
      const saved = localStorage.getItem('globix_categories_v1')
      return saved ? JSON.parse(saved) : CATEGORIES.map((c) => ({ enabled: true, ...c }))
    } catch {
      return CATEGORIES.map((c) => ({ enabled: true, ...c }))
    }
  })

  const [chats, setChats] = useState(INITIAL_CHATS)
  const [selectedChatId, setSelectedChatId] = useState('chat-1')
  const [adminReply, setAdminReply] = useState('')
  const [payouts, setPayouts] = useState(INITIAL_PAYOUTS)

  // Settings state
  const [platformSettings, setPlatformSettings] = useState({
    siteName: 'GLOBIX',
    autoApproveAds: true,
    maintenanceMode: false,
    allowNewSignups: true,
  })

  // Modals
  const [showAddAd, setShowAddAd] = useState(false)
  const [newAdForm, setNewAdForm] = useState({
    title: '',
    category: 'electronics',
    price: '',
    location: 'Bengaluru, India',
    description: '',
  })

  const [showAddJob, setShowAddJob] = useState(false)
  const [newJobForm, setNewJobForm] = useState({
    title: '',
    company: '',
    location: 'Remote',
    type: 'Full Time',
    salary: '$40k – $65k / yr',
  })

  const [showAddCat, setShowAddCat] = useState(false)
  const [newCatForm, setNewCatForm] = useState({ name: '', emoji: '🛍️' })

  const [newPasswordInput, setNewPasswordInput] = useState('')
  const [toast, setToast] = useState('')

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2600)
  }

  useEffect(() => {
    try {
      localStorage.setItem('globix_admin_accounts_v1', JSON.stringify(admins))
    } catch {
      // ignore
    }
  }, [admins])

  useEffect(() => {
    try {
      localStorage.setItem('globix_ads_v1', JSON.stringify(ads))
    } catch {
      // ignore
    }
  }, [ads])

  useEffect(() => {
    try {
      localStorage.setItem('globix_jobs_v1', JSON.stringify(jobs))
    } catch {
      // ignore
    }
  }, [jobs])

  useEffect(() => {
    try {
      localStorage.setItem('globix_users_v1', JSON.stringify(users))
    } catch {
      // ignore
    }
  }, [users])

  useEffect(() => {
    try {
      localStorage.setItem('globix_categories_v1', JSON.stringify(categories))
    } catch {
      // ignore
    }
  }, [categories])

  const handleLoginSuccess = (admin, remember) => {
    setCurrentAdmin(admin)
    if (remember) {
      try {
        localStorage.setItem('globix_admin_session_v1', JSON.stringify(admin))
      } catch {
        // ignore
      }
    }
  }

  const handleLogout = () => {
    setCurrentAdmin(null)
    try {
      localStorage.removeItem('globix_admin_session_v1')
    } catch {
      // ignore
    }
  }

  if (!currentAdmin) {
    return (
      <AdminAuth
        admins={admins}
        onRegisterAdmin={(newAdmin) => setAdmins((prev) => [...prev, newAdmin])}
        onLoginSuccess={handleLoginSuccess}
        onExitToSite={onExitToSite}
      />
    )
  }

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'ads', label: 'Ads & Listings', icon: Megaphone, badge: ads.length },
    { id: 'jobs', label: 'Jobs Portal', icon: Briefcase, badge: jobs.length },
    { id: 'users', label: 'Users & Sellers', icon: Users, badge: users.length },
    { id: 'categories', label: 'Categories', icon: LayoutGrid },
    { id: 'chats', label: 'Chats & Support', icon: MessageCircle },
    { id: 'revenue', label: 'Revenue & Payouts', icon: CreditCard },
    { id: 'settings', label: 'Admin Settings', icon: Settings },
  ]

  const filteredAds = ads.filter((a) => {
    const q = search.trim().toLowerCase()
    return !q || a.title.toLowerCase().includes(q) || a.seller.toLowerCase().includes(q) || a.categoryLabel.toLowerCase().includes(q)
  })

  const filteredJobs = jobs.filter((j) => {
    const q = search.trim().toLowerCase()
    return !q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q)
  })

  const filteredUsers = users.filter((u) => {
    const q = search.trim().toLowerCase()
    return !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
  })

  const handleCreateAd = (e) => {
    e.preventDefault()
    const cat = categories.find((c) => c.id === newAdForm.category) || categories[0]
    const created = {
      id: `ad-${Date.now()}`,
      title: newAdForm.title.trim(),
      category: cat.id,
      categoryLabel: cat.name,
      price: newAdForm.price ? Number(newAdForm.price) : 99,
      currency: '$',
      location: newAdForm.location,
      description: newAdForm.description.trim() || 'Added by GLOBIX Admin Console.',
      seller: currentAdmin.name,
      sellerVerified: true,
      isFeatured: true,
      isOffer: true,
      discount: '10% OFF',
      postedAt: 'Just now',
      views: 1,
      tag: 'Admin Pick',
      status: 'Approved',
      gradient: `linear-gradient(135deg, ${cat.bg || '#EAF2FF'} 0%, #FFFFFF 100%)`,
      emoji: cat.emoji || '🛍️',
    }
    setAds((prev) => [created, ...prev])
    setShowAddAd(false)
    setNewAdForm({ title: '', category: 'electronics', price: '', location: 'Bengaluru, India', description: '' })
    showToast('New ad published & synced to GLOBIX Marketplace!')
  }

  const handleCreateJob = (e) => {
    e.preventDefault()
    const created = {
      id: `job-${Date.now()}`,
      title: newJobForm.title.trim(),
      company: newJobForm.company.trim(),
      location: newJobForm.location.trim() || 'Remote',
      type: newJobForm.type,
      isNew: true,
      salary: newJobForm.salary || '$40k – $65k / yr',
      logoType: 'globix',
      logoBg: '#EBF3FF',
      description: 'Published via GLOBIX Admin Console.',
      skills: ['Verified Role', 'Fast Track'],
    }
    setJobs((prev) => [created, ...prev])
    setShowAddJob(false)
    setNewJobForm({ title: '', company: '', location: 'Remote', type: 'Full Time', salary: '$40k – $65k / yr' })
    showToast('Job created & synced to GLOBIX Jobs!')
  }

  const handleCreateCategory = (e) => {
    e.preventDefault()
    if (!newCatForm.name.trim()) return
    const id = newCatForm.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')
    setCategories((prev) => [
      ...prev,
      {
        id,
        name: newCatForm.name.trim(),
        shortName: newCatForm.name.trim(),
        emoji: newCatForm.emoji || '🛍️',
        bg: '#EAF2FF',
        accent: '#0B63F6',
        count: '0',
        enabled: true,
      },
    ])
    setShowAddCat(false)
    setNewCatForm({ name: '', emoji: '🛍️' })
    showToast('Category added!')
  }

  const handleSendAdminChatReply = (e) => {
    e.preventDefault()
    if (!adminReply.trim()) return
    setChats((prev) =>
      prev.map((c) =>
        c.id === selectedChatId
          ? {
              ...c,
              lastMessage: `[Admin]: ${adminReply.trim()}`,
              time: 'Just now',
              unread: 0,
              messages: [
                ...c.messages,
                { id: `adm-${Date.now()}`, sender: 'me', text: `[Admin Support]: ${adminReply.trim()}`, time: 'Just now' },
              ],
            }
          : c
      )
    )
    setAdminReply('')
    showToast('Reply sent to user thread.')
  }

  const handleUpdatePassword = (e) => {
    e.preventDefault()
    if (newPasswordInput.length < 6) {
      showToast('Password must be at least 6 characters.')
      return
    }
    const updatedAdmin = { ...currentAdmin, password: newPasswordInput }
    setAdmins((prev) => prev.map((a) => (a.id === currentAdmin.id ? updatedAdmin : a)))
    setCurrentAdmin(updatedAdmin)
    try {
      localStorage.setItem('globix_admin_session_v1', JSON.stringify(updatedAdmin))
    } catch {
      // ignore
    }
    setNewPasswordInput('')
    showToast('Admin password updated successfully!')
  }

  const currentChat = chats.find((c) => c.id === selectedChatId) || chats[0]

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#F3F6FB' }}>
      {/* Desktop Sidebar */}
      <aside
        style={{
          width: '260px',
          background: '#111B2E',
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          padding: '20px 14px',
          flexShrink: 0,
          position: 'sticky',
          top: 0,
          height: '100vh',
        }}
        className="admin-sidebar-desktop"
      >
        <div style={{ padding: '4px 10px 18px', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ background: '#FFFFFF', padding: '5px 10px', borderRadius: '10px', display: 'inline-flex' }}>
              <GlobixLogo size="sm" />
            </div>
            <span
              style={{
                fontSize: '0.68rem',
                fontWeight: 800,
                background: '#0B63F6',
                color: '#FFFFFF',
                padding: '3px 8px',
                borderRadius: '9999px',
                letterSpacing: '0.04em',
              }}
            >
              ADMIN
            </span>
          </div>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1, overflowY: 'auto' }}>
          {navItems.map((item) => {
            const Icon = item.icon
            const active = activeNav === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '11px 12px',
                  borderRadius: '12px',
                  color: active ? '#FFFFFF' : '#94A3B8',
                  background: active ? '#0B63F6' : 'transparent',
                  fontWeight: active ? 700 : 500,
                  fontSize: '0.88rem',
                  textAlign: 'left',
                  transition: 'all 0.15s ease',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Icon size={18} />
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: '9999px',
                      background: active ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.08)',
                      color: '#FFFFFF',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {onExitToSite ? (
            <button
              type="button"
              onClick={onExitToSite}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '7px',
                padding: '9px 12px',
                borderRadius: '10px',
                background: 'rgba(255,255,255,0.08)',
                color: '#E2E8F0',
                fontSize: '0.82rem',
                fontWeight: 600,
              }}
            >
              <ExternalLink size={15} /> Back to Marketplace
            </button>
          ) : (
            <a
              href={import.meta.env.BASE_URL}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '7px',
                padding: '9px 12px',
                borderRadius: '10px',
                background: 'rgba(255,255,255,0.08)',
                color: '#E2E8F0',
                fontSize: '0.82rem',
                fontWeight: 600,
              }}
            >
              <ExternalLink size={15} /> View Live Website
            </a>
          )}
          <button
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '7px',
              padding: '9px 12px',
              borderRadius: '10px',
              background: 'rgba(239,68,68,0.14)',
              color: '#FCA5A5',
              fontSize: '0.82rem',
              fontWeight: 700,
            }}
          >
            <LogOut size={15} /> Logout ({currentAdmin.name.split(' ')[0]})
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="modal-backdrop" style={{ justifyContent: 'flex-start', padding: 0 }} onClick={() => setSidebarOpen(false)}>
          <div
            style={{
              width: '260px',
              height: '100%',
              background: '#111B2E',
              color: '#FFFFFF',
              padding: '20px 14px',
              display: 'flex',
              flexDirection: 'column',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <span style={{ fontWeight: 800, fontSize: '1.05rem' }}>GLOBIX Admin</span>
              <button onClick={() => setSidebarOpen(false)} style={{ color: '#94A3B8' }}>
                <X size={20} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveNav(item.id)
                      setSidebarOpen(false)
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: activeNav === item.id ? '#0B63F6' : 'transparent',
                      color: activeNav === item.id ? '#FFFFFF' : '#CBD5E1',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                    }}
                  >
                    <Icon size={17} /> {item.label}
                  </button>
                )
              })}
            </div>
            <button
              onClick={handleLogout}
              style={{
                padding: '10px',
                borderRadius: '10px',
                background: 'rgba(239,68,68,0.18)',
                color: '#FCA5A5',
                fontWeight: 700,
              }}
            >
              Logout
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        {/* Topbar */}
        <header
          style={{
            background: '#FFFFFF',
            borderBottom: '1px solid #E5ECF5',
            padding: '12px 22px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
            position: 'sticky',
            top: 0,
            zIndex: 30,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={() => setSidebarOpen(true)}
              className="admin-mobile-toggle"
              aria-label="Open admin menu"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: '#F1F5FA',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.15rem', fontWeight: 800, color: '#121C2D' }}>
                {navItems.find((n) => n.id === activeNav)?.label}
              </h1>
              <div style={{ fontSize: '0.75rem', color: '#5C6B82' }}>
                Signed in as <strong>{currentAdmin.name}</strong> ({currentAdmin.role})
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="search-input-box" style={{ width: '240px', padding: '7px 14px', display: 'none' }} id="admin-top-search">
              <Search size={16} color="#64748B" />
              <input
                type="text"
                placeholder="Search records..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: '#EAF2FF',
                color: '#0B63F6',
                padding: '6px 12px',
                borderRadius: '9999px',
                fontSize: '0.8rem',
                fontWeight: 700,
              }}
            >
              <ShieldCheck size={15} /> Live Sync ON
            </div>
          </div>
        </header>

        {/* Responsive sidebar helper CSS */}
        <style>{`
          @media (max-width: 900px) {
            .admin-sidebar-desktop { display: none !important; }
          }
          @media (min-width: 901px) {
            .admin-mobile-toggle { display: none !important; }
            #admin-top-search { display: flex !important; }
          }
        `}</style>

        {toast && (
          <div
            style={{
              position: 'fixed',
              bottom: '22px',
              right: '22px',
              zIndex: 120,
              background: '#121C2D',
              color: '#FFFFFF',
              padding: '12px 18px',
              borderRadius: '14px',
              fontWeight: 600,
              fontSize: '0.88rem',
              boxShadow: '0 12px 30px rgba(0,0,0,0.22)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <CheckCircle2 size={17} color="#69C91A" /> {toast}
          </div>
        )}

        <main style={{ padding: '22px', maxWidth: '1280px', width: '100%', margin: '0 auto' }}>
          {/* OVERVIEW */}
          {activeNav === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px' }}>
                {[
                  { label: 'Total Platform Revenue', value: '$48,920', delta: '+18.4%', icon: DollarSign, bg: '#ECFDF5', color: '#059669' },
                  { label: 'Registered Users', value: `${14273 + users.length}`, delta: '+12.1%', icon: Users, bg: '#EAF2FF', color: '#0B63F6' },
                  { label: 'Live Marketplace Ads', value: `${ads.length}`, delta: 'Synced Live', icon: Megaphone, bg: '#FFF3E8', color: '#EA580C' },
                  { label: 'Open Global Jobs', value: `${jobs.length}`, delta: '3 Featured', icon: Briefcase, bg: '#F3EEFF', color: '#7C3AED' },
                ].map((stat) => {
                  const Icon = stat.icon
                  return (
                    <div key={stat.label} className="card" style={{ padding: '18px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: stat.bg, color: stat.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Icon size={20} />
                        </div>
                        <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#059669', background: '#ECFDF5', padding: '3px 8px', borderRadius: '9999px' }}>
                          {stat.delta}
                        </span>
                      </div>
                      <div style={{ fontSize: '1.55rem', fontWeight: 800, color: '#121C2D' }}>{stat.value}</div>
                      <div style={{ fontSize: '0.82rem', color: '#5C6B82', fontWeight: 500 }}>{stat.label}</div>
                    </div>
                  )
                })}
              </div>

              {/* Analytics + Quick Actions */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                <div className="card" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <div>
                      <h3 style={{ fontWeight: 800, fontSize: '1.02rem' }}>Weekly Marketplace Growth</h3>
                      <p style={{ fontSize: '0.8rem', color: '#5C6B82' }}>Ad views &amp; premium conversions</p>
                    </div>
                    <TrendingUp size={20} color="#0B63F6" />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '140px', paddingTop: '16px' }}>
                    {[
                      { day: 'Mon', h: 52 },
                      { day: 'Tue', h: 68 },
                      { day: 'Wed', h: 61 },
                      { day: 'Thu', h: 84 },
                      { day: 'Fri', h: 95 },
                      { day: 'Sat', h: 88 },
                      { day: 'Sun', h: 100 },
                    ].map((bar) => (
                      <div key={bar.day} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', height: '100%', justifyContent: 'flex-end' }}>
                        <div
                          style={{
                            width: '100%',
                            height: `${bar.h}%`,
                            borderRadius: '8px 8px 4px 4px',
                            background: bar.h >= 90 ? '#0B63F6' : '#BFD8FF',
                          }}
                        />
                        <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600 }}>{bar.day}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <h3 style={{ fontWeight: 800, fontSize: '1.02rem' }}>Quick Admin Actions</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <button className="btn-primary" style={{ justifyContent: 'flex-start' }} onClick={() => { setActiveNav('ads'); setShowAddAd(true) }}>
                      <Plus size={16} /> Add Listing
                    </button>
                    <button className="btn-outline" style={{ justifyContent: 'flex-start' }} onClick={() => { setActiveNav('jobs'); setShowAddJob(true) }}>
                      <Briefcase size={16} /> Post Job
                    </button>
                    <button className="btn-outline" style={{ justifyContent: 'flex-start' }} onClick={() => setActiveNav('users')}>
                      <Users size={16} /> Verify Sellers
                    </button>
                    <button className="btn-outline" style={{ justifyContent: 'flex-start' }} onClick={() => setActiveNav('revenue')}>
                      <CreditCard size={16} /> Approve Payouts
                    </button>
                  </div>
                  <div style={{ marginTop: 'auto', padding: '12px', borderRadius: '12px', background: '#F8FAFC', fontSize: '0.82rem', color: '#475569' }}>
                    <strong>Admin Tip:</strong> Any Ad, Job, or Category updated here syncs directly with the main GLOBIX marketplace via browser storage.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ADS & LISTINGS */}
          {activeNav === 'ads' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <div className="search-input-box" style={{ maxWidth: '320px', background: '#FFFFFF', border: '1px solid #E5ECF5' }}>
                  <Search size={16} color="#64748B" />
                  <input type="text" placeholder="Filter ads by title, seller..." value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <button className="btn-primary" onClick={() => setShowAddAd(true)}>
                  <Plus size={16} /> Create New Ad
                </button>
              </div>

              <div className="card" style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                  <thead>
                    <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E5ECF5', textAlign: 'left', color: '#5C6B82' }}>
                      <th style={{ padding: '13px 16px' }}>Listing</th>
                      <th style={{ padding: '13px 16px' }}>Category</th>
                      <th style={{ padding: '13px 16px' }}>Seller</th>
                      <th style={{ padding: '13px 16px' }}>Price</th>
                      <th style={{ padding: '13px 16px' }}>Status</th>
                      <th style={{ padding: '13px 16px', textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAds.map((ad) => (
                      <tr key={ad.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                        <td style={{ padding: '13px 16px', fontWeight: 700, color: '#121C2D' }}>
                          <span style={{ marginRight: '8px' }}>{ad.emoji}</span>
                          {ad.title}
                        </td>
                        <td style={{ padding: '13px 16px', color: '#475569' }}>{ad.categoryLabel}</td>
                        <td style={{ padding: '13px 16px', color: '#475569' }}>{ad.seller}</td>
                        <td style={{ padding: '13px 16px', fontWeight: 700, color: '#0B63F6' }}>
                          {ad.price ? `$${ad.price}` : 'Free'}
                        </td>
                        <td style={{ padding: '13px 16px' }}>
                          <span
                            style={{
                              padding: '4px 10px',
                              borderRadius: '9999px',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              background: ad.status === 'Rejected' ? '#FEF2F2' : '#ECFDF5',
                              color: ad.status === 'Rejected' ? '#DC2626' : '#059669',
                            }}
                          >
                            {ad.status || 'Approved'}
                          </span>
                        </td>
                        <td style={{ padding: '13px 16px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                          <button
                            title="Toggle Featured"
                            onClick={() => {
                              setAds((prev) => prev.map((x) => (x.id === ad.id ? { ...x, isFeatured: !x.isFeatured } : x)))
                              showToast('Updated featured status')
                            }}
                            style={{ padding: '6px', color: ad.isFeatured ? '#EAB308' : '#94A3B8' }}
                          >
                            <Star size={17} fill={ad.isFeatured ? '#EAB308' : 'none'} />
                          </button>
                          <button
                            title="Approve"
                            onClick={() => {
                              setAds((prev) => prev.map((x) => (x.id === ad.id ? { ...x, status: 'Approved' } : x)))
                              showToast('Ad approved')
                            }}
                            style={{ padding: '6px', color: '#10B981' }}
                          >
                            <CheckCircle2 size={17} />
                          </button>
                          <button
                            title="Reject"
                            onClick={() => {
                              setAds((prev) => prev.map((x) => (x.id === ad.id ? { ...x, status: 'Rejected' } : x)))
                              showToast('Ad marked rejected')
                            }}
                            style={{ padding: '6px', color: '#F59E0B' }}
                          >
                            <XCircle size={17} />
                          </button>
                          <button
                            title="Delete"
                            onClick={() => {
                              setAds((prev) => prev.filter((x) => x.id !== ad.id))
                              showToast('Ad deleted')
                            }}
                            style={{ padding: '6px', color: '#EF4444' }}
                          >
                            <Trash2 size={17} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* JOBS */}
          {activeNav === 'jobs' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ fontWeight: 700, color: '#475569' }}>Showing {filteredJobs.length} global job listings</div>
                <button className="btn-primary" onClick={() => setShowAddJob(true)}>
                  <Plus size={16} /> Post New Job
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '14px' }}>
                {filteredJobs.map((job) => (
                  <div key={job.id} className="card" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ fontWeight: 800, fontSize: '1.02rem' }}>{job.title}</h3>
                        <div style={{ fontSize: '0.84rem', color: '#5C6B82' }}>{job.company} · {job.type}</div>
                      </div>
                      <button
                        onClick={() => {
                          setJobs((prev) => prev.filter((x) => x.id !== job.id))
                          showToast('Job removed')
                        }}
                        style={{ color: '#EF4444', padding: '4px' }}
                        title="Delete Job"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#475569' }}>{job.location} · <strong>{job.salary}</strong></div>
                    <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                      <button
                        className="btn-outline"
                        style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                        onClick={() => {
                          setJobs((prev) => prev.map((x) => (x.id === job.id ? { ...x, isNew: !x.isNew } : x)))
                          showToast('Job badge updated')
                        }}
                      >
                        {job.isNew ? 'Remove "New" Tag' : 'Mark as "New"'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* USERS & SELLERS */}
          {activeNav === 'users' && (
            <div className="card" style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                <thead>
                  <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E5ECF5', textAlign: 'left', color: '#5C6B82' }}>
                    <th style={{ padding: '13px 16px' }}>User</th>
                    <th style={{ padding: '13px 16px' }}>Role / Plan</th>
                    <th style={{ padding: '13px 16px' }}>Ads</th>
                    <th style={{ padding: '13px 16px' }}>Revenue</th>
                    <th style={{ padding: '13px 16px' }}>Status</th>
                    <th style={{ padding: '13px 16px', textAlign: 'right' }}>Admin Controls</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => (
                    <tr key={u.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                      <td style={{ padding: '13px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span style={{ fontSize: '1.4rem' }}>{u.emoji}</span>
                          <div>
                            <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '5px' }}>
                              {u.name}
                              {u.verified && <BadgeCheck size={15} color="#0B63F6" />}
                            </div>
                            <div style={{ fontSize: '0.76rem', color: '#64748B' }}>{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '13px 16px' }}>
                        <div style={{ fontWeight: 600 }}>{u.role}</div>
                        <span style={{ fontSize: '0.74rem', color: u.plan.includes('Starter') ? '#64748B' : '#B45309', fontWeight: 700 }}>
                          {u.plan}
                        </span>
                      </td>
                      <td style={{ padding: '13px 16px', fontWeight: 700 }}>{u.adsCount}</td>
                      <td style={{ padding: '13px 16px', fontWeight: 700, color: '#059669' }}>{u.revenue}</td>
                      <td style={{ padding: '13px 16px' }}>
                        <span
                          style={{
                            padding: '4px 10px',
                            borderRadius: '9999px',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            background: u.status === 'Active' ? '#ECFDF5' : u.status === 'Suspended' ? '#FEF2F2' : '#FEF9C3',
                            color: u.status === 'Active' ? '#059669' : u.status === 'Suspended' ? '#DC2626' : '#A16207',
                          }}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td style={{ padding: '13px 16px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                        <button
                          className="btn-outline"
                          style={{ padding: '5px 10px', fontSize: '0.76rem', marginRight: '6px' }}
                          onClick={() => {
                            setUsers((prev) => prev.map((x) => (x.id === u.id ? { ...x, verified: !x.verified } : x)))
                            showToast(`Updated verification for ${u.name}`)
                          }}
                        >
                          {u.verified ? 'Unverify' : 'Verify'}
                        </button>
                        <button
                          className="btn-outline"
                          style={{ padding: '5px 10px', fontSize: '0.76rem', marginRight: '6px' }}
                          onClick={() => {
                            setUsers((prev) =>
                              prev.map((x) =>
                                x.id === u.id
                                  ? { ...x, plan: x.plan === 'Premium Plan' ? 'Starter Plan' : 'Premium Plan' }
                                  : x
                              )
                            )
                            showToast(`Updated plan for ${u.name}`)
                          }}
                        >
                          <Crown size={13} color="#CA8A04" /> Plan
                        </button>
                        <button
                          className="btn-outline"
                          style={{ padding: '5px 10px', fontSize: '0.76rem', color: u.status === 'Suspended' ? '#059669' : '#EF4444' }}
                          onClick={() => {
                            setUsers((prev) =>
                              prev.map((x) =>
                                x.id === u.id
                                  ? { ...x, status: x.status === 'Suspended' ? 'Active' : 'Suspended' }
                                  : x
                              )
                            )
                            showToast(`Updated status for ${u.name}`)
                          }}
                        >
                          {u.status === 'Suspended' ? 'Activate' : 'Suspend'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* CATEGORIES */}
          {activeNav === 'categories' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, color: '#475569' }}>{categories.length} Categories configured</span>
                <button className="btn-primary" onClick={() => setShowAddCat(true)}>
                  <Plus size={16} /> Add Category
                </button>
              </div>
              <div className="categories-full-grid">
                {categories.map((cat) => (
                  <div key={cat.id} className="category-tile" style={{ opacity: cat.enabled ? 1 : 0.55 }}>
                    <div className="category-tile-icon" style={{ background: cat.bg || '#EAF2FF' }}>
                      <span>{cat.emoji}</span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{cat.name}</div>
                    <button
                      className="btn-outline"
                      style={{ padding: '4px 10px', fontSize: '0.74rem' }}
                      onClick={() => {
                        setCategories((prev) =>
                          prev.map((c) => (c.id === cat.id ? { ...c, enabled: !c.enabled } : c))
                        )
                        showToast(`${cat.name} ${cat.enabled ? 'disabled' : 'enabled'}`)
                      }}
                    >
                      {cat.enabled ? 'Active' : 'Disabled'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CHATS & SUPPORT */}
          {activeNav === 'chats' && (
            <div className="chat-layout">
              <div className="card" style={{ overflow: 'hidden' }}>
                {chats.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedChatId(c.id)}
                    style={{
                      width: '100%',
                      padding: '13px 15px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      background: selectedChatId === c.id ? '#EFF6FF' : '#FFFFFF',
                      borderBottom: '1px solid #F1F5F9',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ fontSize: '1.5rem' }}>{c.avatarEmoji}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{c.name}</div>
                      <div style={{ fontSize: '0.78rem', color: '#5C6B82', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {c.lastMessage}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {currentChat && (
                <div className="card" style={{ display: 'flex', flexDirection: 'column', minHeight: '420px' }}>
                  <div style={{ padding: '14px 18px', borderBottom: '1px solid #EEF2F8', fontWeight: 800 }}>
                    Support Monitor: {currentChat.name} ({currentChat.role})
                  </div>
                  <div style={{ flex: 1, padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', background: '#F8FAFC' }}>
                    {currentChat.messages.map((m) => (
                      <div
                        key={m.id}
                        style={{
                          alignSelf: m.sender === 'me' ? 'flex-end' : 'flex-start',
                          background: m.sender === 'me' ? '#0B63F6' : '#FFFFFF',
                          color: m.sender === 'me' ? '#FFFFFF' : '#121C2D',
                          padding: '9px 13px',
                          borderRadius: '14px',
                          maxWidth: '78%',
                          fontSize: '0.88rem',
                          border: m.sender === 'me' ? 'none' : '1px solid #E5ECF5',
                        }}
                      >
                        {m.text}
                      </div>
                    ))}
                  </div>
                  <form onSubmit={handleSendAdminChatReply} style={{ padding: '12px', display: 'flex', gap: '8px', borderTop: '1px solid #EEF2F8' }}>
                    <input
                      type="text"
                      placeholder="Send official Admin Support reply..."
                      value={adminReply}
                      onChange={(e) => setAdminReply(e.target.value)}
                      style={{ flex: 1, border: '1px solid #E2E8F0', borderRadius: '9999px', padding: '9px 14px', outline: 'none' }}
                    />
                    <button type="submit" className="btn-primary" style={{ padding: '9px 16px' }}>
                      <Send size={15} />
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* REVENUE & PAYOUTS */}
          {activeNav === 'revenue' && (
            <div className="card" style={{ overflowX: 'auto' }}>
              <div style={{ padding: '16px 18px', borderBottom: '1px solid #EEF2F8', fontWeight: 800 }}>
                Seller Payout Requests &amp; Subscription Revenue
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                <thead>
                  <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E5ECF5', textAlign: 'left', color: '#5C6B82' }}>
                    <th style={{ padding: '13px 16px' }}>Payout ID</th>
                    <th style={{ padding: '13px 16px' }}>Seller</th>
                    <th style={{ padding: '13px 16px' }}>Method</th>
                    <th style={{ padding: '13px 16px' }}>Amount</th>
                    <th style={{ padding: '13px 16px' }}>Status</th>
                    <th style={{ padding: '13px 16px', textAlign: 'right' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {payouts.map((p) => (
                    <tr key={p.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                      <td style={{ padding: '13px 16px', fontWeight: 700 }}>{p.id}</td>
                      <td style={{ padding: '13px 16px' }}>{p.user}</td>
                      <td style={{ padding: '13px 16px', color: '#5C6B82' }}>{p.method}</td>
                      <td style={{ padding: '13px 16px', fontWeight: 800, color: '#059669' }}>{p.amount}</td>
                      <td style={{ padding: '13px 16px' }}>
                        <span
                          style={{
                            padding: '4px 10px',
                            borderRadius: '9999px',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            background: p.status === 'Completed' ? '#ECFDF5' : '#FEF9C3',
                            color: p.status === 'Completed' ? '#059669' : '#A16207',
                          }}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td style={{ padding: '13px 16px', textAlign: 'right' }}>
                        {p.status === 'Pending' ? (
                          <button
                            className="btn-primary"
                            style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                            onClick={() => {
                              setPayouts((prev) => prev.map((x) => (x.id === p.id ? { ...x, status: 'Completed' } : x)))
                              showToast(`Payout ${p.id} approved!`)
                            }}
                          >
                            Approve Payout
                          </button>
                        ) : (
                          <span style={{ fontSize: '0.8rem', color: '#94A3B8', fontWeight: 600 }}>Settled</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ADMIN SETTINGS */}
          {activeNav === 'settings' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '18px' }}>
              <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <h3 style={{ fontWeight: 800, fontSize: '1.05rem' }}>Platform Controls</h3>
                <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 600 }}>
                  <span>Auto-Approve New Ads</span>
                  <input
                    type="checkbox"
                    checked={platformSettings.autoApproveAds}
                    onChange={(e) => setPlatformSettings((s) => ({ ...s, autoApproveAds: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: '#0B63F6' }}
                  />
                </label>
                <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 600 }}>
                  <span>Allow Public Sign Ups</span>
                  <input
                    type="checkbox"
                    checked={platformSettings.allowNewSignups}
                    onChange={(e) => setPlatformSettings((s) => ({ ...s, allowNewSignups: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: '#0B63F6' }}
                  />
                </label>
                <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 600 }}>
                  <span>Maintenance Mode</span>
                  <input
                    type="checkbox"
                    checked={platformSettings.maintenanceMode}
                    onChange={(e) => setPlatformSettings((s) => ({ ...s, maintenanceMode: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: '#0B63F6' }}
                  />
                </label>
              </div>

              <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <h3 style={{ fontWeight: 800, fontSize: '1.05rem' }}>Admin Security &amp; Accounts</h3>
                <div style={{ fontSize: '0.84rem', color: '#475569' }}>
                  Current Admin: <strong>{currentAdmin.email}</strong> ({currentAdmin.role})
                </div>
                <form onSubmit={handleUpdatePassword} style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="password"
                    placeholder="New Password (min 6 chars)"
                    value={newPasswordInput}
                    onChange={(e) => setNewPasswordInput(e.target.value)}
                    style={{ flex: 1, border: '1px solid #E2E8F0', borderRadius: '10px', padding: '9px 12px' }}
                  />
                  <button type="submit" className="btn-primary" style={{ padding: '9px 14px' }}>
                    Update
                  </button>
                </form>

                <div style={{ marginTop: '6px' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748B', marginBottom: '6px' }}>
                    Registered Admins ({admins.length})
                  </div>
                  {admins.map((a) => (
                    <div key={a.id} style={{ fontSize: '0.82rem', padding: '6px 0', borderBottom: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between' }}>
                      <span><strong>{a.name}</strong> ({a.email})</span>
                      <span style={{ color: '#0B63F6', fontWeight: 700 }}>{a.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add Ad Modal */}
      {showAddAd && (
        <div className="modal-backdrop" onClick={() => setShowAddAd(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontWeight: 800, fontSize: '1.15rem', marginBottom: '14px' }}>Create Marketplace Listing</h3>
            <form onSubmit={handleCreateAd} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="form-field">
                <input type="text" placeholder="Ad Title *" value={newAdForm.title} onChange={(e) => setNewAdForm({ ...newAdForm, title: e.target.value })} required />
              </div>
              <div className="form-field">
                <select value={newAdForm.category} onChange={(e) => setNewAdForm({ ...newAdForm, category: e.target.value })}>
                  {categories.filter((c) => c.id !== 'more').map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <input type="number" placeholder="Price in USD" value={newAdForm.price} onChange={(e) => setNewAdForm({ ...newAdForm, price: e.target.value })} />
              </div>
              <div className="form-field">
                <input type="text" placeholder="Location" value={newAdForm.location} onChange={(e) => setNewAdForm({ ...newAdForm, location: e.target.value })} />
              </div>
              <div className="form-field">
                <textarea rows={3} placeholder="Description" value={newAdForm.description} onChange={(e) => setNewAdForm({ ...newAdForm, description: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-outline" onClick={() => setShowAddAd(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Publish Ad</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Job Modal */}
      {showAddJob && (
        <div className="modal-backdrop" onClick={() => setShowAddJob(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontWeight: 800, fontSize: '1.15rem', marginBottom: '14px' }}>Post New Job</h3>
            <form onSubmit={handleCreateJob} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="form-field">
                <input type="text" placeholder="Job Title *" value={newJobForm.title} onChange={(e) => setNewJobForm({ ...newJobForm, title: e.target.value })} required />
              </div>
              <div className="form-field">
                <input type="text" placeholder="Company *" value={newJobForm.company} onChange={(e) => setNewJobForm({ ...newJobForm, company: e.target.value })} required />
              </div>
              <div className="form-field">
                <input type="text" placeholder="Location" value={newJobForm.location} onChange={(e) => setNewJobForm({ ...newJobForm, location: e.target.value })} />
              </div>
              <div className="form-field">
                <select value={newJobForm.type} onChange={(e) => setNewJobForm({ ...newJobForm, type: e.target.value })}>
                  <option value="Full Time">Full Time</option>
                  <option value="Part Time">Part Time</option>
                  <option value="Remote">Remote</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-outline" onClick={() => setShowAddJob(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Publish Job</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Category Modal */}
      {showAddCat && (
        <div className="modal-backdrop" onClick={() => setShowAddCat(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontWeight: 800, fontSize: '1.15rem', marginBottom: '14px' }}>Add New Category</h3>
            <form onSubmit={handleCreateCategory} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="form-field">
                <input type="text" placeholder="Category Name *" value={newCatForm.name} onChange={(e) => setNewCatForm({ ...newCatForm, name: e.target.value })} required />
              </div>
              <div className="form-field">
                <input type="text" placeholder="Emoji Icon (e.g., 🎮)" value={newCatForm.emoji} onChange={(e) => setNewCatForm({ ...newCatForm, emoji: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-outline" onClick={() => setShowAddCat(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Add Category</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
