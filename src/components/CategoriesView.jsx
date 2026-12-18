import { useState } from 'react'
import { ArrowLeft, Search, PlusCircle, Check } from 'lucide-react'
import { CATEGORIES } from '../data/mockData'

export default function CategoriesView({ onBack, onSelectCategory }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [showRequestModal, setShowRequestModal] = useState(false)
  const [requestedName, setRequestedName] = useState('')
  const [requestedDone, setRequestedDone] = useState(false)

  // Keep the 12 iconic categories in exact order from the design
  const twelveCategories = CATEGORIES.filter((c) =>
    [
      'cars',
      'mobiles',
      'electronics',
      'real-estate',
      'home',
      'jobs',
      'services',
      'fashion',
      'furniture',
      'education',
      'pets',
      'more',
    ].includes(c.id)
  )

  const filtered = twelveCategories.filter((cat) =>
    cat.name.toLowerCase().includes(query.trim().toLowerCase())
  )

  const handleRequestSubmit = (e) => {
    e.preventDefault()
    if (!requestedName.trim()) return
    setRequestedDone(true)
    setTimeout(() => {
      setShowRequestModal(false)
      setRequestedDone(false)
      setRequestedName('')
    }, 1300)
  }

  return (
    <div>
      {/* Header matching mockup */}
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
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '1.35rem',
              fontWeight: 800,
              color: '#121C2D',
            }}
          >
            Categories
          </h1>
        </div>

        <button
          onClick={() => setSearchOpen((p) => !p)}
          aria-label="Search categories"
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
          <Search size={19} color="#121C2D" />
        </button>
      </div>

      {searchOpen && (
        <div style={{ marginBottom: '18px' }}>
          <div className="search-input-box" style={{ background: '#FFFFFF', border: '1.5px solid #E5ECF5' }}>
            <Search size={17} color="#64748B" />
            <input
              type="text"
              placeholder="Filter categories..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </div>
        </div>
      )}

      {/* 3-col mobile / multi-col desktop Categories Grid */}
      <div className="categories-full-grid">
        {filtered.map((cat) => (
          <button
            key={cat.id}
            className="category-tile"
            onClick={() => onSelectCategory(cat.id)}
          >
            <div className="category-tile-icon" style={{ background: cat.bg }}>
              <span>{cat.emoji}</span>
            </div>
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#121C2D', lineHeight: 1.25 }}>
                {cat.name}
              </div>
              <div style={{ fontSize: '0.72rem', color: '#8B98AD', marginTop: '3px', fontWeight: 500 }}>
                {cat.count} ads
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Bottom Callout Card: Can't find your category? */}
      <button
        onClick={() => setShowRequestModal(true)}
        style={{
          width: '100%',
          marginTop: '22px',
          background: 'linear-gradient(90deg, #F0F4FF 0%, #ECEEFF 100%)',
          border: '1px solid #DDE6FF',
          borderRadius: '18px',
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          transition: 'transform 0.15s ease',
        }}
      >
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(11,99,246,0.08)',
          }}
        >
          <Search size={20} color="#4F46E5" />
        </div>
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#172133' }}>
            Can&apos;t find your category?
          </div>
          <div
            style={{
              fontSize: '0.86rem',
              fontWeight: 700,
              color: '#0B63F6',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            Click here <PlusCircle size={15} />
          </div>
        </div>
      </button>

      {/* Request Category Modal */}
      {showRequestModal && (
        <div className="modal-backdrop" onClick={() => setShowRequestModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '6px' }}>
              Request a New Category
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#5C6B82', marginBottom: '16px' }}>
              Tell us what product or service category you want to list on GLOBIX.
            </p>
            {requestedDone ? (
              <div style={{ textAlign: 'center', padding: '20px 0', color: '#059669', fontWeight: 700 }}>
                <Check size={36} style={{ margin: '0 auto 8px' }} />
                Request submitted! Our team will review it shortly.
              </div>
            ) : (
              <form onSubmit={handleRequestSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div className="form-field">
                  <input
                    type="text"
                    placeholder="e.g., Musical Instruments, Solar Panels..."
                    value={requestedName}
                    onChange={(e) => setRequestedName(e.target.value)}
                    required
                  />
                </div>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                  <button type="button" className="btn-outline" onClick={() => setShowRequestModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    Submit Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
