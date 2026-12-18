import { useState, useRef } from 'react'
import {
  ArrowLeft,
  FileText,
  Camera,
  ChevronRight,
  MapPin,
  Edit3,
  Tag,
  X,
  CheckCircle2,
} from 'lucide-react'
import { CATEGORIES } from '../data/mockData'

const LOCATIONS = [
  'Bengaluru, India',
  'Mumbai, India',
  'Delhi NCR, India',
  'Hyderabad, India',
  'Pune, India',
  'Remote / Worldwide',
]

export default function PostAdView({ onBack, onPublishAd, userName }) {
  const selectableCategories = CATEGORIES.filter((c) => c.id !== 'more' && c.id !== 'jobs')
  const [categoryId, setCategoryId] = useState('fashion')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [location, setLocation] = useState('Bengaluru, India')
  const [photos, setPhotos] = useState([])
  const [published, setPublished] = useState(false)
  const fileInputRef = useRef(null)

  const selectedCat = selectableCategories.find((c) => c.id === categoryId) || selectableCategories[0]

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return
    const remaining = 10 - photos.length
    files.slice(0, remaining).forEach((file) => {
      const reader = new FileReader()
      reader.onload = (ev) => {
        setPhotos((prev) => [...prev, ev.target.result])
      }
      reader.readAsDataURL(file)
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !description.trim()) return

    const newAd = {
      id: `ad-${Date.now()}`,
      title: title.trim(),
      category: selectedCat.id,
      categoryLabel: selectedCat.name,
      price: price ? Number(price) : null,
      currency: '$',
      location,
      description: description.trim(),
      seller: userName || 'Sandeep Sah',
      sellerVerified: true,
      isFeatured: true,
      isOffer: Boolean(price),
      postedAt: 'Just now',
      views: 1,
      tag: 'New',
      gradient: `linear-gradient(135deg, ${selectedCat.bg} 0%, #FFFFFF 100%)`,
      emoji: selectedCat.emoji,
      image: photos[0] || null,
    }

    onPublishAd(newAd)
    setPublished(true)
    setTimeout(() => {
      setPublished(false)
      onBack()
    }, 1200)
  }

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto' }}>
      {/* Header matching mockup */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px',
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
            Post Free Ad
          </h1>
        </div>

        <button
          type="button"
          title="Ad Guidelines"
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
          <FileText size={18} color="#334155" />
        </button>
      </div>

      {published ? (
        <div className="card" style={{ padding: '48px 24px', textAlign: 'center' }}>
          <CheckCircle2 size={54} color="#10B981" style={{ margin: '0 auto 14px' }} />
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '6px' }}>
            Your Ad is Live on GLOBIX!
          </h2>
          <p style={{ color: '#5C6B82', fontSize: '0.92rem' }}>
            Redirecting you to the Global Marketplace...
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {/* Select Category */}
          <div>
            <label style={{ display: 'block', fontSize: '0.92rem', fontWeight: 700, marginBottom: '8px', color: '#121C2D' }}>
              Select Category
            </label>
            <div className="form-field" style={{ justifyContent: 'space-between' }}>
              <span style={{ fontSize: '1.3rem' }}>{selectedCat.emoji}</span>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                style={{ fontWeight: 600 }}
              >
                {selectableCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              <ChevronRight size={18} color="#64748B" />
            </div>
          </div>

          {/* Ad Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <label style={{ fontSize: '0.92rem', fontWeight: 700, color: '#121C2D' }}>
              Ad Details
            </label>

            {/* Photo Upload Box */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={handlePhotoUpload}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              style={{
                width: '100%',
                background: '#EEF4FF',
                border: '1.5px dashed #B9D2FF',
                borderRadius: '18px',
                padding: '28px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  background: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 10px rgba(11,99,246,0.1)',
                }}
              >
                <Camera size={24} color="#0B63F6" />
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#121C2D' }}>
                Add Photos
              </div>
              <div style={{ fontSize: '0.78rem', color: '#5C6B82' }}>
                (Up to 10) · {photos.length}/10 selected
              </div>
            </button>

            {photos.length > 0 && (
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {photos.map((src, idx) => (
                  <div
                    key={idx}
                    style={{
                      position: 'relative',
                      width: '72px',
                      height: '72px',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      border: '1px solid #E2E8F0',
                    }}
                  >
                    <img src={src} alt="Uploaded preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <button
                      type="button"
                      onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                      style={{
                        position: 'absolute',
                        top: '3px',
                        right: '3px',
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: 'rgba(0,0,0,0.65)',
                        color: '#FFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="form-field">
              <Edit3 size={18} color="#64748B" />
              <input
                type="text"
                placeholder="Ad Title *"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-field" style={{ alignItems: 'flex-start' }}>
              <Edit3 size={18} color="#64748B" style={{ marginTop: '3px' }} />
              <textarea
                rows={3}
                placeholder="Description *"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                style={{ resize: 'vertical' }}
              />
            </div>

            <div className="form-field">
              <Tag size={18} color="#64748B" />
              <input
                type="number"
                min="0"
                placeholder="Price (Optional, in USD)"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>

            <div className="form-field" style={{ justifyContent: 'space-between' }}>
              <MapPin size={18} color="#64748B" />
              <select value={location} onChange={(e) => setLocation(e.target.value)}>
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
              <ChevronRight size={18} color="#64748B" />
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{
              width: '100%',
              padding: '14px 20px',
              fontSize: '1rem',
              marginTop: '6px',
            }}
          >
            Post Ad
          </button>
        </form>
      )}
    </div>
  )
}
