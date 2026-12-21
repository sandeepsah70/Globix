import { useState, useEffect } from 'react'
import {
  Menu,
  Bell,
  Search,
  Home,
  MessageCircle,
  Plus,
  User,
  Briefcase,
  LayoutGrid,
  X,
  MapPin,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from 'lucide-react'
import GlobixLogo from './components/GlobixLogo'
import AdminApp from './admin/AdminApp'
import SplashView from './components/SplashView'
import AuthView from './components/AuthView'
import HomeView from './components/HomeView'
import CategoriesView from './components/CategoriesView'
import PostAdView from './components/PostAdView'
import JobsView from './components/JobsView'
import ChatView from './components/ChatView'
import ProfileView from './components/ProfileView'
import NotificationsView from './components/NotificationsView'
import {
  INITIAL_ADS,
  INITIAL_JOBS,
  INITIAL_CHATS,
  INITIAL_NOTIFICATIONS,
} from './data/mockData'

export default function App() {
  // 'splash' | 'auth' | 'app'
  const [stage, setStage] = useState('splash')
  const [activeTab, setActiveTab] = useState('home') // 'home' | 'categories' | 'jobs' | 'chat' | 'post-ad' | 'notifications' | 'profile'
  const [userName, setUserName] = useState('Sandeep Sah')

  const [ads, setAds] = useState(() => {
    try {
      const saved = localStorage.getItem('globix_ads_v1')
      return saved ? JSON.parse(saved) : INITIAL_ADS
    } catch {
      return INITIAL_ADS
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
  const [appliedJobIds, setAppliedJobIds] = useState([])
  const [savedAdIds, setSavedAdIds] = useState([])
  const [chats, setChats] = useState(INITIAL_CHATS)
  const [activeChatId, setActiveChatId] = useState('chat-1')
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [offersOnly, setOffersOnly] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedAd, setSelectedAd] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem('globix_ads_v1', JSON.stringify(ads))
    } catch {
      // ignore storage errors
    }
  }, [ads])

  useEffect(() => {
    try {
      localStorage.setItem('globix_jobs_v1', JSON.stringify(jobs))
    } catch {
      // ignore storage errors
    }
  }, [jobs])

  const totalUnreadChats = chats.reduce((sum, c) => sum + (c.unread || 0), 0)
  const unreadNotifs = notifications.filter((n) => n.unread).length

  const handleNavigate = (tab) => {
    setActiveTab(tab)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectCategoryFromGrid = (catId) => {
    if (catId === 'jobs') {
      handleNavigate('jobs')
      return
    }
    setSelectedCategory(catId === 'more' ? 'all' : catId)
    setOffersOnly(false)
    handleNavigate('home')
  }

  const handlePublishAd = (newAd) => {
    setAds((prev) => [newAd, ...prev])
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: 'Ad Published Successfully!',
        body: `"${newAd.title}" is now live in ${newAd.categoryLabel}.`,
        time: 'Just now',
        unread: true,
        type: 'boost',
      },
      ...prev,
    ])
  }

  const handleApplyJob = (jobId) => {
    if (!appliedJobIds.includes(jobId)) {
      setAppliedJobIds((prev) => [...prev, jobId])
      const job = jobs.find((j) => j.id === jobId)
      if (job) {
        setNotifications((prev) => [
          {
            id: `n-${Date.now()}`,
            title: `Application Sent to ${job.company}`,
            body: `You applied for ${job.title}. Recruiters usually respond within 2 days.`,
            time: 'Just now',
            unread: true,
            type: 'job',
          },
          ...prev,
        ])
      }
    }
  }

  const handleAddJob = (newJob) => {
    setJobs((prev) => [newJob, ...prev])
  }

  const handleToggleSaveAd = (adId) => {
    setSavedAdIds((prev) =>
      prev.includes(adId) ? prev.filter((id) => id !== adId) : [...prev, adId]
    )
  }

  const handleSelectChat = (chatId) => {
    setActiveChatId(chatId)
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, unread: 0 } : c))
    )
  }

  const handleSendMessage = (chatId, text) => {
    const nowTime = 'Just now'
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId
          ? {
              ...c,
              lastMessage: text,
              time: nowTime,
              unread: 0,
              messages: [
                ...c.messages,
                { id: `m-${Date.now()}`, sender: 'me', text, time: nowTime },
              ],
            }
          : c
      )
    )

    // Simulated reply for lively UX
    setTimeout(() => {
      setChats((prev) =>
        prev.map((c) =>
          c.id === chatId
            ? {
                ...c,
                lastMessage: 'Got it! Thanks for reaching out on GLOBIX 👍',
                time: 'Just now',
                messages: [
                  ...c.messages,
                  {
                    id: `m-reply-${Date.now()}`,
                    sender: 'them',
                    text: 'Got it! Thanks for reaching out on GLOBIX 👍',
                    time: 'Just now',
                  },
                ],
              }
            : c
        )
      )
    }, 900)
  }

  const handleOpenChatWithSeller = (sellerName, itemTitle) => {
    const existing = chats.find(
      (c) => c.name.toLowerCase() === sellerName.toLowerCase()
    )
    if (existing) {
      setActiveChatId(existing.id)
      handleSelectChat(existing.id)
    } else {
      const newChat = {
        id: `chat-${Date.now()}`,
        name: sellerName,
        avatarBg: '#E0E7FF',
        avatarText: sellerName.slice(0, 2).toUpperCase(),
        avatarEmoji: '🛍️',
        online: true,
        lastMessage: `Inquiry: ${itemTitle}`,
        time: 'Just now',
        unread: 0,
        role: 'Verified Seller',
        messages: [
          {
            id: `m-${Date.now()}`,
            sender: 'me',
            text: `Hi ${sellerName}, is "${itemTitle}" still available?`,
            time: 'Just now',
          },
        ],
      }
      setChats((prev) => [newChat, ...prev])
      setActiveChatId(newChat.id)
    }
    handleNavigate('chat')
  }

  if (activeTab === 'admin') {
    return <AdminApp onExitToSite={() => setActiveTab('home')} />
  }

  if (stage === 'splash') {
    return <SplashView onComplete={() => setStage('auth')} />
  }

  if (stage === 'auth') {
    return (
      <AuthView
        onLoginSuccess={(name) => {
          setUserName(name || 'Sandeep Sah')
          setStage('app')
          setActiveTab('home')
        }}
        onOpenAdmin={() => setActiveTab('admin')}
      />
    )
  }

  return (
    <div className="app-shell">
      {/* Top Sticky Navbar */}
      <header className="top-navbar">
        <div className="top-navbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
            <button onClick={() => handleNavigate('home')} aria-label="GLOBIX Home">
              <GlobixLogo size="sm" />
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="desktop-nav-links">
            <button
              className={`nav-pill-btn ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => handleNavigate('home')}
            >
              <Home size={16} /> Home
            </button>
            <button
              className={`nav-pill-btn ${activeTab === 'categories' ? 'active' : ''}`}
              onClick={() => handleNavigate('categories')}
            >
              <LayoutGrid size={16} /> Categories
            </button>
            <button
              className={`nav-pill-btn ${activeTab === 'jobs' ? 'active' : ''}`}
              onClick={() => handleNavigate('jobs')}
            >
              <Briefcase size={16} /> Jobs
            </button>
            <button
              className={`nav-pill-btn ${activeTab === 'chat' ? 'active' : ''}`}
              onClick={() => handleNavigate('chat')}
            >
              <MessageCircle size={16} /> Chat
              {totalUnreadChats > 0 && (
                <span
                  style={{
                    background: '#EF4444',
                    color: '#FFFFFF',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '1px 6px',
                    borderRadius: '9999px',
                  }}
                >
                  {totalUnreadChats}
                </span>
              )}
            </button>
            <button
              className={`nav-pill-btn ${activeTab === 'admin' ? 'active' : ''}`}
              onClick={() => handleNavigate('admin')}
            >
              <ShieldCheck size={16} /> Admin
            </button>
          </nav>

          {/* Desktop Search */}
          <div className="desktop-search-bar">
            <div className="search-input-box" style={{ padding: '8px 14px' }}>
              <Search size={17} color="#64748B" />
              <input
                type="text"
                placeholder="Search products, jobs, services..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  if (activeTab !== 'home') setActiveTab('home')
                }}
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="desktop-actions">
            <button
              className="mobile-admin-pill"
              onClick={() => handleNavigate('admin')}
            >
              <ShieldCheck size={14} color="#7ED321" /> Admin
            </button>
            <button
              className="btn-primary desktop-post-btn"
              style={{ padding: '9px 16px', fontSize: '0.86rem' }}
              onClick={() => handleNavigate('post-ad')}
            >
              <Plus size={16} /> Post Free Ad
            </button>

            <button
              onClick={() => handleNavigate('notifications')}
              aria-label="Notifications"
              style={{
                position: 'relative',
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: activeTab === 'notifications' ? '#EAF2FF' : '#F4F7FB',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: activeTab === 'notifications' ? '#0B63F6' : '#121C2D',
              }}
            >
              <Bell size={20} />
              {unreadNotifs > 0 && <span className="badge-dot">{unreadNotifs}</span>}
            </button>

            <button
              onClick={() => handleNavigate('profile')}
              aria-label="Profile"
              className="desktop-post-btn"
              style={{
                alignItems: 'center',
                gap: '8px',
                padding: '5px 12px 5px 6px',
                borderRadius: '9999px',
                border: '1px solid #E5ECF5',
                background: activeTab === 'profile' ? '#EAF2FF' : '#FFFFFF',
                fontWeight: 700,
                fontSize: '0.84rem',
              }}
            >
              <span
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: '#DBEAFE',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                👨🏽‍💼
              </span>
              <span>{userName.split(' ')[0]}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      {mobileMenuOpen && (
        <div className="modal-backdrop" style={{ justifyContent: 'flex-start', padding: 0 }} onClick={() => setMobileMenuOpen(false)}>
          <div
            style={{
              width: '280px',
              height: '100%',
              background: '#FFFFFF',
              padding: '22px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              boxShadow: '12px 0 32px rgba(0,0,0,0.12)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <GlobixLogo size="sm" />
              <button onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                <X size={20} color="#64748B" />
              </button>
            </div>

            {[
              { id: 'home', label: 'Global Marketplace', icon: Home },
              { id: 'categories', label: 'All Categories', icon: LayoutGrid },
              { id: 'jobs', label: 'Jobs & Talent', icon: Briefcase },
              { id: 'post-ad', label: 'Post Free Ad', icon: Plus },
              { id: 'chat', label: 'Messages', icon: MessageCircle },
              { id: 'notifications', label: 'Notifications', icon: Bell },
              { id: 'profile', label: 'Seller Profile', icon: User },
            ].map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    fontWeight: 700,
                    fontSize: '0.94rem',
                    background: activeTab === item.id ? '#EAF2FF' : 'transparent',
                    color: activeTab === item.id ? '#0B63F6' : '#121C2D',
                    textAlign: 'left',
                  }}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              )
            })}

            <div style={{ marginTop: 'auto', borderTop: '1px solid #EEF2F8', paddingTop: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button className="btn-primary" style={{ fontSize: '0.84rem' }} onClick={() => handleNavigate('admin')}>
                <ShieldCheck size={16} /> Admin Panel Login
              </button>
              <button className="btn-outline" style={{ fontSize: '0.84rem' }} onClick={() => setStage('auth')}>
                Login / Sign Up Screen
              </button>
              <button className="btn-outline" style={{ fontSize: '0.84rem' }} onClick={() => setStage('splash')}>
                View Splash Screen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="main-container">
        {activeTab === 'home' && (
          <HomeView
            ads={ads.filter((a) => a.status !== 'Rejected')}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            offersOnly={offersOnly}
            setOffersOnly={setOffersOnly}
            savedAdIds={savedAdIds}
            onToggleSaveAd={handleToggleSaveAd}
            onNavigate={handleNavigate}
            onOpenChatWithSeller={handleOpenChatWithSeller}
            onSelectAd={setSelectedAd}
          />
        )}

        {activeTab === 'categories' && (
          <CategoriesView
            onBack={() => handleNavigate('home')}
            onSelectCategory={handleSelectCategoryFromGrid}
          />
        )}

        {activeTab === 'post-ad' && (
          <PostAdView
            userName={userName}
            onBack={() => handleNavigate('home')}
            onPublishAd={handlePublishAd}
          />
        )}

        {activeTab === 'jobs' && (
          <JobsView
            jobs={jobs}
            appliedJobIds={appliedJobIds}
            onApplyJob={handleApplyJob}
            onAddJob={handleAddJob}
            onBack={() => handleNavigate('home')}
          />
        )}

        {activeTab === 'chat' && (
          <ChatView
            chats={chats}
            activeChatId={activeChatId}
            setActiveChatId={handleSelectChat}
            onSendMessage={handleSendMessage}
            onBack={() => handleNavigate('home')}
          />
        )}

        {activeTab === 'notifications' && (
          <NotificationsView
            notifications={notifications}
            onMarkAllRead={() =>
              setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
            }
            onSelectNotification={(n) => {
              setNotifications((prev) =>
                prev.map((item) => (item.id === n.id ? { ...item, unread: false } : item))
              )
              if (n.type === 'chat') handleNavigate('chat')
              else if (n.type === 'job') handleNavigate('jobs')
              else handleNavigate('home')
            }}
            onBack={() => handleNavigate('home')}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            userName={userName}
            ads={ads}
            appliedJobsCount={appliedJobIds.length}
            messagesCount={236 + chats.reduce((s, c) => s + c.messages.length, 0) - 10}
            onNavigate={handleNavigate}
            onOpenAuth={() => setStage('auth')}
            onShowSplash={() => setStage('splash')}
          />
        )}
      </main>

      {/* Desktop Footer */}
      <footer
        style={{
          borderTop: '1px solid #E5ECF5',
          background: '#FFFFFF',
          padding: '20px 24px',
          marginTop: 'auto',
        }}
      >
        <div
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '14px',
            fontSize: '0.84rem',
            color: '#5C6B82',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <GlobixLogo size="sm" />
            <span>· One Powerful Global Digital Platform</span>
          </div>
          <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap' }}>
            <button onClick={() => handleNavigate('home')} style={{ fontWeight: 600 }}>Marketplace</button>
            <button onClick={() => handleNavigate('categories')} style={{ fontWeight: 600 }}>Categories</button>
            <button onClick={() => handleNavigate('jobs')} style={{ fontWeight: 600 }}>Jobs</button>
            <button onClick={() => handleNavigate('post-ad')} style={{ fontWeight: 600 }}>Post Free Ad</button>
            <button onClick={() => setStage('auth')} style={{ fontWeight: 600, color: '#0B63F6' }}>Login / Sign Up</button>
            <button onClick={() => handleNavigate('admin')} style={{ fontWeight: 700, color: '#121C2D' }}>Admin Panel</button>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar (exact 5-slot layout from mockup) */}
      <nav className="bottom-nav" aria-label="Mobile Navigation">
        <button
          className={`bottom-nav-item ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => handleNavigate('home')}
        >
          <Home size={21} />
          <span>Home</span>
        </button>

        <button
          className={`bottom-nav-item ${activeTab === 'chat' ? 'active' : ''}`}
          onClick={() => handleNavigate('chat')}
        >
          <MessageCircle size={21} />
          <span>Chat</span>
          {totalUnreadChats > 0 && <span className="badge-dot" style={{ right: '14px', top: '-4px' }}>{totalUnreadChats}</span>}
        </button>

        <button
          aria-label="Post Free Ad"
          onClick={() => handleNavigate('post-ad')}
        >
          <div className="bottom-fab">
            <Plus size={26} strokeWidth={2.6} />
          </div>
        </button>

        <button
          className={`bottom-nav-item ${activeTab === 'notifications' ? 'active' : ''}`}
          onClick={() => handleNavigate('notifications')}
        >
          <Bell size={21} />
          <span>Notifications</span>
          {unreadNotifs > 0 && <span className="badge-dot" style={{ right: '14px', top: '-4px' }}>{unreadNotifs}</span>}
        </button>

        <button
          className={`bottom-nav-item ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => handleNavigate('profile')}
        >
          <User size={21} />
          <span>Profile</span>
        </button>
      </nav>

      {/* Listing Detail Modal */}
      {selectedAd && (
        <div className="modal-backdrop" onClick={() => setSelectedAd(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: '#0B63F6',
                  background: '#EAF2FF',
                  padding: '4px 10px',
                  borderRadius: '9999px',
                }}
              >
                {selectedAd.categoryLabel}
              </span>
              <button onClick={() => setSelectedAd(null)} aria-label="Close">
                <X size={20} color="#64748B" />
              </button>
            </div>

            <div
              style={{
                height: '190px',
                borderRadius: '16px',
                background: selectedAd.gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4.5rem',
                marginBottom: '16px',
                overflow: 'hidden',
              }}
            >
              {selectedAd.image ? (
                <img src={selectedAd.image} alt={selectedAd.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span>{selectedAd.emoji}</span>
              )}
            </div>

            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '6px' }}>{selectedAd.title}</h2>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0B63F6', marginBottom: '10px' }}>
              {selectedAd.price ? `${selectedAd.currency || '$'}${selectedAd.price}` : 'Contact Seller'}
            </div>

            <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.5, marginBottom: '14px' }}>
              {selectedAd.description}
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px',
                background: '#F8FAFC',
                borderRadius: '12px',
                marginBottom: '18px',
                fontSize: '0.84rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700 }}>
                <span>{selectedAd.seller}</span>
                {selectedAd.sellerVerified && <CheckCircle2 size={15} color="#0B63F6" />}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#5C6B82' }}>
                <MapPin size={14} /> {selectedAd.location}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                className="btn-outline"
                style={{ flex: 1 }}
                onClick={() => {
                  const ad = selectedAd
                  setSelectedAd(null)
                  handleOpenChatWithSeller(ad.seller, ad.title)
                }}
              >
                <MessageCircle size={17} /> Chat Seller
              </button>
              <button
                className="btn-primary"
                style={{ flex: 1 }}
                onClick={() => {
                  const ad = selectedAd
                  setSelectedAd(null)
                  handleOpenChatWithSeller(ad.seller, `Offer for ${ad.title}`)
                }}
              >
                <Sparkles size={17} /> Make Offer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
