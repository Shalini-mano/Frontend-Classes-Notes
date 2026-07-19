import { useState, type FormEvent } from 'react'
import './App.css'

type Message = {
  role: 'user' | 'assistant'
  text: string
}

function App() {
  const [prompt, setPrompt] = useState('Explain Groq integration in one short paragraph.')
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()

    const resolvedApiKey = import.meta.env.VITE_GROQ_API_KEY?.trim() || ''

    if (!resolvedApiKey) {
      setError('Groq API key is missing. Add VITE_GROQ_API_KEY to your .env file.')
      return
    }

    if (!prompt.trim()) {
      setError('Please enter a prompt.')
      return
    }

    const userMessage: Message = { role: 'user', text: prompt }
    setMessages((previous) => [...previous, userMessage])
    setLoading(true)
    setError('')

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resolvedApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [{ role: 'user', content: prompt }],
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error?.message || 'Groq request failed.')
      }

      const responseText = data?.choices?.[0]?.message?.content || 'No response received.'

      setMessages((previous) => [...previous, { role: 'assistant', text: responseText }])
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong.'

      if (message.toLowerCase().includes('insufficient credits')) {
        setError('Groq has no available credits for this account. Please add credits or use a different Groq account/key.')
      } else {
        setError(message)
      }
    } finally {
      setLoading(false)
      setPrompt('')
    }
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <p className="eyebrow">React + Groq</p>
        <h1>Simple Groq chat app</h1>
        <p className="subtitle">
          Your Groq API key is read from the environment file, so just type a prompt and send it.
        </p>
      </header>

      <form className="chat-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Prompt</span>
          <textarea
            rows={4}
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Ask Groq anything..."
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? 'Sending...' : 'Send to Groq'}
        </button>
      </form>

      {error ? <p className="error">{error}</p> : null}

      <section className="messages" aria-live="polite">
        {messages.length === 0 ? (
          <p className="empty">Your conversation will appear here.</p>
        ) : (
          messages.map((message, index) => (
            <article key={`${message.role}-${index}`} className={`message ${message.role}`}>
              <strong>{message.role === 'user' ? 'You' : 'Model'}</strong>
              <p>{message.text}</p>
            </article>
          ))
        )}
      </section>
    </div>
  )
}

export default App
