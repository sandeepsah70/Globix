import { useState } from 'react'
import { ArrowLeft, Search, Send, CheckCheck, Sparkles } from 'lucide-react'

export default function ChatView({
  chats,
  activeChatId,
  setActiveChatId,
  onSendMessage,
  onBack,
}) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState('')
  const [mobileOpenThread, setMobileOpenThread] = useState(
    () => (typeof window !== 'undefined' ? window.innerWidth >= 860 : false)
  )

  const filteredChats = chats.filter((c) =>
    c.name.toLowerCase().includes(query.trim().toLowerCase()) ||
    c.lastMessage.toLowerCase().includes(query.trim().toLowerCase())
  )

  const currentChat = chats.find((c) => c.id === activeChatId) || chats[0]

  const handleSelectChat = (chatId) => {
    setActiveChatId(chatId)
    setMobileOpenThread(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!draft.trim() || !currentChat) return
    onSendMessage(currentChat.id, draft.trim())
    setDraft('')
  }

  return (
    <div>
      {/* Header */}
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
            onClick={() => {
              if (mobileOpenThread && window.innerWidth < 860) {
                setMobileOpenThread(false)
              } else {
                onBack()
              }
            }}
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
            Chat
          </h1>
        </div>

        <button
          onClick={() => setSearchOpen((p) => !p)}
          aria-label="Search chats"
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
        <div style={{ marginBottom: '14px' }}>
          <div className="search-input-box" style={{ background: '#FFFFFF', border: '1.5px solid #E5ECF5' }}>
            <Search size={17} color="#64748B" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </div>
        </div>
      )}

      <div className="chat-layout">
        {/* Left List */}
        <div
          className="card"
          style={{
            overflow: 'hidden',
            display: mobileOpenThread && typeof window !== 'undefined' && window.innerWidth < 860 ? 'none' : 'block',
          }}
        >
          {filteredChats.map((chat, idx) => {
            const isSelected = currentChat?.id === chat.id
            return (
              <button
                key={chat.id}
                onClick={() => handleSelectChat(chat.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '14px 16px',
                  textAlign: 'left',
                  background: isSelected ? '#F2F7FF' : '#FFFFFF',
                  borderBottom: idx < filteredChats.length - 1 ? '1px solid #F1F5F9' : 'none',
                  transition: 'background 0.15s ease',
                }}
              >
                {/* Avatar + Green online dot */}
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      background: chat.avatarBg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.45rem',
                    }}
                  >
                    {chat.avatarEmoji}
                  </div>
                  {chat.online && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '1px',
                        right: '1px',
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        background: '#22C55E',
                        border: '2px solid #FFFFFF',
                      }}
                    />
                  )}
                </div>

                {/* Name + Last message */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '3px' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#121C2D' }}>
                      {chat.name}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: '#8B98AD', fontWeight: 500 }}>
                      {chat.time}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <span
                      style={{
                        fontSize: '0.84rem',
                        color: chat.unread > 0 ? '#121C2D' : '#5C6B82',
                        fontWeight: chat.unread > 0 ? 600 : 400,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {chat.lastMessage}
                    </span>

                    {chat.unread > 0 && (
                      <span
                        style={{
                          minWidth: '20px',
                          height: '20px',
                          borderRadius: '9999px',
                          background: '#EF4444',
                          color: '#FFFFFF',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '0 6px',
                          flexShrink: 0,
                        }}
                      >
                        {chat.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Right Conversation Panel */}
        {currentChat && (
          <div
            className="card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              minHeight: '480px',
              overflow: 'hidden',
            }}
          >
            {/* Thread Header */}
            <div
              style={{
                padding: '14px 18px',
                borderBottom: '1px solid #EEF2F8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: '#FAFBFD',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: currentChat.avatarBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem',
                  }}
                >
                  {currentChat.avatarEmoji}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.96rem', color: '#121C2D' }}>
                    {currentChat.name}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#22C55E', fontWeight: 600 }}>
                    ● Online · {currentChat.role}
                  </div>
                </div>
              </div>

              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  color: '#0B63F6',
                  background: '#EAF2FF',
                  padding: '4px 10px',
                  borderRadius: '9999px',
                }}
              >
                <Sparkles size={12} /> Safe Deal Chat
              </span>
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                overflowY: 'auto',
                maxHeight: '420px',
                background: '#F7F9FC',
              }}
            >
              {currentChat.messages.map((msg) => {
                const isMe = msg.sender === 'me'
                return (
                  <div
                    key={msg.id}
                    style={{
                      alignSelf: isMe ? 'flex-end' : 'flex-start',
                      maxWidth: '78%',
                      background: isMe ? '#0B63F6' : '#FFFFFF',
                      color: isMe ? '#FFFFFF' : '#121C2D',
                      padding: '10px 14px',
                      borderRadius: isMe ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                      boxShadow: '0 2px 8px rgba(17, 35, 71, 0.05)',
                      border: isMe ? 'none' : '1px solid #E5ECF5',
                    }}
                  >
                    <div style={{ fontSize: '0.9rem', lineHeight: 1.4 }}>{msg.text}</div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        gap: '4px',
                        fontSize: '0.68rem',
                        marginTop: '4px',
                        opacity: isMe ? 0.85 : 0.6,
                      }}
                    >
                      <span>{msg.time}</span>
                      {isMe && <CheckCheck size={13} />}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              style={{
                padding: '12px 14px',
                borderTop: '1px solid #EEF2F8',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: '#FFFFFF',
              }}
            >
              <input
                type="text"
                placeholder={`Message ${currentChat.name}...`}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                style={{
                  flex: 1,
                  minWidth: 0,
                  border: '1.5px solid #E5ECF5',
                  borderRadius: '9999px',
                  padding: '10px 16px',
                  outline: 'none',
                  fontSize: '16px',
                }}
              />
              <button
                type="submit"
                className="btn-primary"
                style={{ padding: '10px 16px' }}
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
