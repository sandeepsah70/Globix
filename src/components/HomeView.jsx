import {
  Search,
  Briefcase,
  Wrench,
  ShoppingCart,
  Gift,
  MoreHorizontal,
  ArrowRight,
  MapPin,
  Heart,
  MessageCircle,
  CheckCircle2,
  Tag,
} from 'lucide-react'
import { CATEGORIES, QUICK_ACTIONS, SHOP_BY_CATEGORY_IDS } from '../data/mockData'

export default function HomeView({
  ads,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  offersOnly,
  setOffersOnly,
  savedAdIds,
  onToggleSaveAd,
  onNavigate,
  onOpenChatWithSeller,
  onSelectAd,
}) {
  const shopCategories = SHOP_BY_CATEGORY_IDS.map((id) =>
    CATEGORIES.find((c) => c.id === id)
  ).filter(Boolean)

  const filteredAds = ads.filter((ad) => {
    const matchesCat =
      selectedCategory === 'all' || ad.category === selectedCategory
    const matchesOffer = !offersOnly || ad.isOffer
    const q = searchQuery.trim().toLowerCase()
    const matchesQuery =
      !q ||
      ad.title.toLowerCase().includes(q) ||
      ad.description.toLowerCase().includes(q) ||
      ad.categoryLabel.toLowerCase().includes(q) ||
      ad.location.toLowerCase().includes(q)
    return matchesCat && matchesOffer && matchesQuery
  })

  const renderQuickIcon = (id, color) => {
    switch (id) {
      case 'jobs':
        return <Briefcase size={24} color={color} />
      case 'services':
        return <Wrench size={24} color={color} />
      case 'shop':
        return <ShoppingCart size={24} color={color} />
      case 'offers':
        return <Gift size={24} color={color} />
      default:
        return <MoreHorizontal size={24} color={color} />
    }
  }

  const handleQuickAction = (target) => {
    if (target === 'jobs') {
      onNavigate('jobs')
    } else if (target === 'services') {
      setSelectedCategory('services')
      setOffersOnly(false)
      document.getElementById('marketplace-feed')?.scrollIntoView({ behavior: 'smooth' })
    } else if (target === 'marketplace') {
      setSelectedCategory('all')
      setOffersOnly(false)
      document.getElementById('marketplace-feed')?.scrollIntoView({ behavior: 'smooth' })
    } else if (target === 'offers') {
      setSelectedCategory('all')
      setOffersOnly(true)
      document.getElementById('marketplace-feed')?.scrollIntoView({ behavior: 'smooth' })
    } else if (target === 'categories') {
      onNavigate('categories')
    }
  }

  return (
    <div>
      {/* Mobile-only Search Bar */}
      <div className="mobile-only-search">
        <div className="search-input-box">
          <Search size={18} color="#64748B" />
          <input
            type="text"
            placeholder="Search products, jobs, services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Hero Banner: Global Marketplace */}
      <section className="hero-banner">
        <div className="hero-content">
          <h1 className="hero-title">Global Marketplace</h1>
          <p className="hero-subtitle">Buy · Sell · Grow Worldwide</p>
          <button
            className="btn-yellow"
            onClick={() => {
              setSelectedCategory('all')
              setOffersOnly(false)
              document.getElementById('marketplace-feed')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <span>Explore Now</span>
            <ArrowRight size={17} />
          </button>
        </div>
        <img
          src={`${import.meta.env.BASE_URL}images/hero-shopper.jpg`}
          alt="Global Marketplace Shopper"
          className="hero-person-img"
        />
      </section>

      {/* Quick Actions Row (Jobs, Services, Shop, Offers, More) */}
      <section className="quick-actions-grid">
        {QUICK_ACTIONS.map((item) => (
          <button
            key={item.id}
            className="quick-action-btn"
            onClick={() => handleQuickAction(item.target)}
          >
            <div className="quick-action-icon" style={{ background: item.bg }}>
              {renderQuickIcon(item.id, item.color)}
            </div>
            <span className="quick-action-label">{item.label}</span>
          </button>
        ))}
      </section>

      {/* Shop by Category */}
      <section>
        <div className="section-header">
          <h2 className="section-title">Shop by Category</h2>
          <button
            className="section-link"
            onClick={() => onNavigate('categories')}
          >
            <span>See All</span>
            <ArrowRight size={15} />
          </button>
        </div>

        <div className="shop-cat-grid">
          {shopCategories.map((cat) => {
            const active = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                className="shop-cat-card"
                onClick={() => {
                  setSelectedCategory(active ? 'all' : cat.id)
                  setOffersOnly(false)
                  document.getElementById('marketplace-feed')?.scrollIntoView({ behavior: 'smooth' })
                }}
                style={{
                  borderColor: active ? '#0B63F6' : undefined,
                  background: active ? '#F5F9FF' : undefined,
                }}
              >
                <div className="shop-cat-emoji-box" style={{ background: cat.bg }}>
                  <span>{cat.emoji}</span>
                </div>
                <span className="shop-cat-name">{cat.shortName}</span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Post Your Job Banner */}
      <section className="job-banner">
        <div className="hero-content">
          <h2 className="hero-title" style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.9rem)' }}>
            Post Your Job
          </h2>
          <p className="hero-subtitle" style={{ marginBottom: '14px' }}>
            Find the Best Talent
          </p>
          <button
            className="btn-primary"
            onClick={() => onNavigate('jobs')}
          >
            <span>Post Job</span>
            <ArrowRight size={16} />
          </button>
        </div>
        <img
          src={`${import.meta.env.BASE_URL}images/job-talent.jpg`}
          alt="Post Your Job"
          className="hero-person-img"
        />
      </section>

      {/* Live Marketplace Feed */}
      <section id="marketplace-feed">
        <div className="section-header" style={{ flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <h2 className="section-title">
              {offersOnly
                ? 'Hot Global Offers'
                : selectedCategory === 'all'
                ? 'Featured Global Listings'
                : `${CATEGORIES.find((c) => c.id === selectedCategory)?.name || 'Category'} Listings`}
            </h2>
            {(selectedCategory !== 'all' || offersOnly || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory('all')
                  setOffersOnly(false)
                  setSearchQuery('')
                }}
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: '#0B63F6',
                  background: '#EAF2FF',
                  padding: '4px 10px',
                  borderRadius: '9999px',
                }}
              >
                Reset Filter ✕
              </button>
            )}
          </div>
          <button
            className="btn-primary"
            style={{ padding: '8px 16px', fontSize: '0.84rem' }}
            onClick={() => onNavigate('post-ad')}
          >
            + Post Free Ad
          </button>
        </div>

        {filteredAds.length === 0 ? (
          <div
            className="card"
            style={{ padding: '44px 20px', textAlign: 'center', color: '#64748B' }}
          >
            <p style={{ fontSize: '1.05rem', fontWeight: 700, color: '#172133', marginBottom: '6px' }}>
              No matching listings found
            </p>
            <p style={{ fontSize: '0.9rem', marginBottom: '16px' }}>
              Try clearing your filter or be the first to post an ad in this category!
            </p>
            <button
              className="btn-primary"
              onClick={() => {
                setSelectedCategory('all')
                setOffersOnly(false)
                setSearchQuery('')
              }}
            >
              Show All Listings
            </button>
          </div>
        ) : (
          <div className="listings-grid">
            {filteredAds.map((ad) => {
              const isSaved = savedAdIds.includes(ad.id)
              return (
                <div
                  key={ad.id}
                  className="listing-card"
                  style={{ cursor: 'pointer' }}
                  onClick={() => onSelectAd(ad)}
                >
                  <div className="listing-thumb" style={{ background: ad.gradient }}>
                    {ad.image ? (
                      <img src={ad.image} alt={ad.title} />
                    ) : (
                      <span>{ad.emoji}</span>
                    )}

                    {/* Top badges */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '10px',
                        left: '10px',
                        display: 'flex',
                        gap: '6px',
                      }}
                    >
                      {ad.isOffer && ad.discount && (
                        <span
                          style={{
                            background: '#EF4444',
                            color: '#FFFFFF',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            padding: '3px 8px',
                            borderRadius: '9999px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '3px',
                          }}
                        >
                          <Tag size={11} /> {ad.discount}
                        </span>
                      )}
                      {ad.tag && (
                        <span
                          style={{
                            background: 'rgba(255,255,255,0.92)',
                            color: '#172133',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            padding: '3px 8px',
                            borderRadius: '9999px',
                          }}
                        >
                          {ad.tag}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onToggleSaveAd(ad.id)
                      }}
                      aria-label="Save ad"
                      style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        width: '34px',
                        height: '34px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.94)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                      }}
                    >
                      <Heart
                        size={17}
                        color={isSaved ? '#EF4444' : '#64748B'}
                        fill={isSaved ? '#EF4444' : 'none'}
                      />
                    </button>
                  </div>

                  <div style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          color: '#0B63F6',
                          background: '#EAF2FF',
                          padding: '2px 8px',
                          borderRadius: '6px',
                        }}
                      >
                        {ad.categoryLabel}
                      </span>
                      <span style={{ fontSize: '0.74rem', color: '#8B98AD' }}>{ad.postedAt}</span>
                    </div>

                    <h3
                      style={{
                        fontSize: '0.96rem',
                        fontWeight: 700,
                        color: '#121C2D',
                        lineHeight: 1.3,
                      }}
                    >
                      {ad.title}
                    </h3>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: '#5C6B82' }}>
                      <MapPin size={14} color="#64748B" />
                      <span>{ad.location}</span>
                    </div>

                    <div
                      style={{
                        marginTop: 'auto',
                        paddingTop: '10px',
                        borderTop: '1px solid #F1F5F9',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0B63F6' }}>
                          {ad.price ? `${ad.currency || '$'}${ad.price}` : 'Contact for Price'}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#5C6B82' }}>
                          <span>{ad.seller}</span>
                          {ad.sellerVerified && <CheckCircle2 size={13} color="#0B63F6" />}
                        </div>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          onOpenChatWithSeller(ad.seller, ad.title)
                        }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          background: '#EAF2FF',
                          color: '#0B63F6',
                          fontWeight: 700,
                          fontSize: '0.8rem',
                          padding: '7px 12px',
                          borderRadius: '9999px',
                        }}
                      >
                        <MessageCircle size={14} />
                        Chat
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
