import React, { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'

const QUICK_REPLIES = ['View my grades', 'Check attendance', 'I need help']

const BOT_REPLIES = {
  'view my grades':   'Head to the Grade Report section from the sidebar to see your full performance breakdown.',
  'check attendance': 'You can track daily attendance in the Attendance section. Students with < 75% are flagged.',
  'i need help':      "Sure! You can ask about grades, attendance, placements, or anything else about the portal.",
}

function getBotReply(msg) {
  const key = msg.toLowerCase().trim()
  return BOT_REPLIES[key] || "I'm here to help! Try asking about grades, attendance, or placements."
}

export default function ChatWidget() {
  const [open, setOpen]     = useState(false)
  const [msgs, setMsgs]     = useState([{ from: 'bot', text: 'Hi! 👋 How can I help you today?' }])
  const [input, setInput]   = useState('')
  const [badge, setBadge]   = useState(1)
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs, typing])

  function send(text) {
    const msg = text || input.trim()
    if (!msg) return
    setInput(''); setBadge(0)
    setMsgs(prev => [...prev, { from: 'user', text: msg }])
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMsgs(prev => [...prev, { from: 'bot', text: getBotReply(msg) }])
    }, 900)
  }

  function handleKey(e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }

  return (
    <>
      <button onClick={() => { setOpen(p => !p); setBadge(0) }}
        className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-primary-600 hover:bg-primary-500 text-white rounded-2xl shadow-lg flex items-center justify-center transition-all">
        {open ? <X size={20} /> : <MessageCircle size={20} />}
        {!open && badge > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[9px] font-bold">{badge}</span>}
      </button>

      {open && (
        <div className="fixed z-40 w-80 bg-white dark:bg-[#1a1a2e] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-slide-up" style={{ maxHeight: '420px', bottom: '88px', right: '24px' }}>
          <div className="flex items-center gap-3 px-4 py-3 bg-primary-50 dark:bg-primary-600/20 border-b border-primary-100 dark:border-white/[0.07]">
            <div className="w-8 h-8 rounded-xl bg-primary-600 flex items-center justify-center text-xs font-bold text-white">GH</div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">GUVI HCL Support</p>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" /> Online
              </p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 no-scrollbar">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-3 py-2 rounded-xl text-xs leading-relaxed ${m.from === 'user' ? 'bg-primary-600 text-white' : 'bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white/80'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 flex items-center gap-1">
                  {[0,1,2].map(i => <span key={i} className="w-1.5 h-1.5 bg-slate-400 dark:bg-white/40 rounded-full animate-bounce" style={{ animationDelay: `${i * 150}ms` }} />)}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="px-3 py-2 flex gap-1.5 overflow-x-auto no-scrollbar border-t border-slate-100 dark:border-white/[0.05]">
            {QUICK_REPLIES.map(q => (
              <button key={q} onClick={() => send(q)}
                className="shrink-0 text-[10px] px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-white/20 transition-all whitespace-nowrap">
                {q}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 px-3 py-3 border-t border-slate-100 dark:border-white/[0.07]">
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKey}
              placeholder="Type a message…"
              className="flex-1 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/25 focus:outline-none focus:border-primary-400 dark:focus:border-primary-500/50 transition-all" />
            <button onClick={() => send()} disabled={!input.trim()}
              className="p-2 bg-primary-600 hover:bg-primary-500 rounded-xl text-white transition-all disabled:opacity-40">
              <Send size={13} />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
