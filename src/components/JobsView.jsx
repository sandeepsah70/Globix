import { useState } from 'react'
import {
  ArrowLeft,
  Crown,
  Search,
  MapPin,
  ArrowRight,
  Megaphone,
  Laptop,
  Sparkles,
  CheckCircle2,
  Plus,
} from 'lucide-react'

const JOB_FILTERS = ['All Jobs', 'Full Time', 'Part Time', 'Remote']

export default function JobsView({ jobs, appliedJobIds, onApplyJob, onAddJob, onBack }) {
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState('All Jobs')
  const [selectedJob, setSelectedJob] = useState(null)
  const [applicantName, setApplicantName] = useState('Sandeep Sah')
  const [applicantNote, setApplicantNote] = useState('')
  const [showPostJob, setShowPostJob] = useState(false)
  const [newJobTitle, setNewJobTitle] = useState('')
  const [newJobCompany, setNewJobCompany] = useState('')
  const [newJobLocation, setNewJobLocation] = useState('Remote')
  const [newJobType, setNewJobType] = useState('Full Time')

  const filteredJobs = jobs.filter((job) => {
    const matchesFilter = activeFilter === 'All Jobs' || job.type === activeFilter
    const q = search.trim().toLowerCase()
    const matchesSearch =
      !q ||
      job.title.toLowerCase().includes(q) ||
      job.company.toLowerCase().includes(q) ||
      job.location.toLowerCase().includes(q)
    return matchesFilter && matchesSearch
  })

  const renderCompanyLogo = (job) => {
    if (job.logoType === 'google') {
      return (
        <svg width="28" height="28" viewBox="0 0 24 24">
          <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"/>
          <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"/>
          <path fill="#FBBC05" d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.1-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.9v-2.3z"/>
          <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 20.4 7.4 23 12 23z"/>
        </svg>
      )
    }
    if (job.logoType === 'megaphone') {
      return <Megaphone size={26} color="#EF4444" />
    }
    if (job.logoType === 'laptop') {
      return <Laptop size={26} color="#2563EB" />
    }
    if (job.logoType === 'sparkles') {
      return <Sparkles size={26} color="#D97706" />
    }
    return <span style={{ fontWeight: 800, color: '#0B63F6', fontSize: '1.15rem' }}>G</span>
  }

  const handleConfirmApply = (e) => {
    e.preventDefault()
    if (!selectedJob) return
    onApplyJob(selectedJob.id)
    setSelectedJob(null)
    setApplicantNote('')
  }

  const handleCreateJob = (e) => {
    e.preventDefault()
    if (!newJobTitle.trim() || !newJobCompany.trim()) return
    onAddJob({
      id: `job-${Date.now()}`,
      title: newJobTitle.trim(),
      company: newJobCompany.trim(),
      location: newJobLocation.trim() || 'Remote',
      type: newJobType,
      isNew: true,
      salary: '$35k – $60k / yr',
      logoType: 'globix',
      logoBg: '#EBF3FF',
      description: 'Newly posted opportunity on GLOBIX Global Jobs.',
      skills: ['Communication', 'Collaboration', 'Problem Solving'],
    })
    setNewJobTitle('')
    setNewJobCompany('')
    setShowPostJob(false)
  }

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto' }}>
      {/* Header matching mockup */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '16px',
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
            Jobs
          </h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            onClick={() => setShowPostJob(true)}
            className="btn-primary"
            style={{ padding: '8px 14px', fontSize: '0.84rem' }}
          >
            <Plus size={16} /> Post Job
          </button>
          <div
            title="Premium Job Access"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: '#FFD200',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(255, 210, 0, 0.35)',
            }}
          >
            <Crown size={18} color="#78350F" />
          </div>
        </div>
      </div>

      {/* Search Jobs bar */}
      <div
        className="search-input-box"
        style={{
          background: '#FFFFFF',
          border: '1px solid #E5ECF5',
          marginBottom: '14px',
        }}
      >
        <Search size={18} color="#64748B" />
        <input
          type="text"
          placeholder="Search Jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Filter Pills */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '18px' }}>
        {JOB_FILTERS.map((filter) => {
          const active = activeFilter === filter
          return (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              style={{
                padding: '8px 16px',
                borderRadius: '9999px',
                fontSize: '0.84rem',
                fontWeight: 700,
                background: active ? '#0B63F6' : '#FFFFFF',
                color: active ? '#FFFFFF' : '#334155',
                border: active ? '1px solid #0B63F6' : '1px solid #E5ECF5',
                transition: 'all 0.15s ease',
              }}
            >
              {filter}
            </button>
          )
        })}
      </div>

      {/* Job Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {filteredJobs.map((job) => {
          const isApplied = appliedJobIds.includes(job.id)
          return (
            <div
              key={job.id}
              className="card"
              style={{
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '14px',
                    background: job.logoBg,
                    border: '1px solid #EEF2F8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {renderCompanyLogo(job)}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                    }}
                  >
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#121C2D' }}>
                      {job.title}
                    </h3>
                    {job.isNew && (
                      <span
                        style={{
                          background: '#69C91A',
                          color: '#FFFFFF',
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          padding: '3px 10px',
                          borderRadius: '9999px',
                          flexShrink: 0,
                        }}
                      >
                        New
                      </span>
                    )}
                  </div>

                  <p style={{ fontSize: '0.9rem', fontWeight: 500, color: '#334155', marginTop: '2px' }}>
                    {job.company} · <span style={{ color: '#0B63F6', fontWeight: 600 }}>{job.type}</span>
                  </p>
                  <p style={{ fontSize: '0.82rem', color: '#5C6B82', marginTop: '4px' }}>
                    {job.description}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '10px',
                      marginTop: '12px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.84rem', color: '#5C6B82' }}>
                      <MapPin size={15} color="#475569" />
                      <span>{job.location}</span>
                      <span style={{ margin: '0 4px', color: '#CBD5E1' }}>•</span>
                      <span style={{ fontWeight: 700, color: '#121C2D' }}>{job.salary}</span>
                    </div>

                    {isApplied ? (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          background: '#ECFDF5',
                          color: '#059669',
                          fontWeight: 700,
                          fontSize: '0.85rem',
                          padding: '8px 16px',
                          borderRadius: '9999px',
                        }}
                      >
                        <CheckCircle2 size={16} /> Applied
                      </span>
                    ) : (
                      <button
                        className="btn-primary"
                        style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                        onClick={() => setSelectedJob(job)}
                      >
                        <span>Apply Now</span>
                        <ArrowRight size={15} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Apply Modal */}
      {selectedJob && (
        <div className="modal-backdrop" onClick={() => setSelectedJob(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.18rem', fontWeight: 800, marginBottom: '4px' }}>
              Apply for {selectedJob.title}
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#5C6B82', marginBottom: '16px' }}>
              {selectedJob.company} · {selectedJob.location}
            </p>
            <form onSubmit={handleConfirmApply} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="form-field">
                <input
                  type="text"
                  placeholder="Your Full Name"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <textarea
                  rows={3}
                  placeholder="Short pitch / experience summary..."
                  value={applicantNote}
                  onChange={(e) => setApplicantNote(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '6px' }}>
                <button type="button" className="btn-outline" onClick={() => setSelectedJob(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Post a Job Modal */}
      {showPostJob && (
        <div className="modal-backdrop" onClick={() => setShowPostJob(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.18rem', fontWeight: 800, marginBottom: '14px' }}>
              Post a New Job on GLOBIX
            </h3>
            <form onSubmit={handleCreateJob} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="form-field">
                <input
                  type="text"
                  placeholder="Job Title (e.g., React Developer)"
                  value={newJobTitle}
                  onChange={(e) => setNewJobTitle(e.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <input
                  type="text"
                  placeholder="Company Name"
                  value={newJobCompany}
                  onChange={(e) => setNewJobCompany(e.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <input
                  type="text"
                  placeholder="Location (e.g., Remote or Bengaluru)"
                  value={newJobLocation}
                  onChange={(e) => setNewJobLocation(e.target.value)}
                />
              </div>
              <div className="form-field">
                <select value={newJobType} onChange={(e) => setNewJobType(e.target.value)}>
                  <option value="Full Time">Full Time</option>
                  <option value="Part Time">Part Time</option>
                  <option value="Remote">Remote</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '6px' }}>
                <button type="button" className="btn-outline" onClick={() => setShowPostJob(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Publish Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
