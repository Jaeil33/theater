import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'beyond-the-stage-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlist() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === null) return { emails: [], feedback: null }

    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed) || parsed.some((value) => typeof value !== 'string')) {
      throw new TypeError('Invalid waitlist data')
    }

    return {
      emails: [...new Set(parsed.map((value) => value.trim().toLowerCase()))],
      feedback: null,
    }
  } catch {
    return {
      emails: [],
      feedback: { type: 'error', text: content.waitlist.storageError },
    }
  }
}

function Waitlist() {
  const [initialWaitlist] = useState(readWaitlist)
  const [email, setEmail] = useState('')
  const [emails, setEmails] = useState(initialWaitlist.emails)
  const [feedback, setFeedback] = useState(initialWaitlist.feedback)
  const [emailInvalid, setEmailInvalid] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setEmailInvalid(true)
      setFeedback({ type: 'error', text: content.waitlist.error })
      return
    }

    setEmailInvalid(false)
    if (emails.includes(normalizedEmail)) {
      setFeedback({ type: 'success', text: content.waitlist.duplicate })
      return
    }

    const nextEmails = [...emails, normalizedEmail]
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEmails))
      setEmails(nextEmails)
      setEmail('')
      setFeedback({ type: 'success', text: content.waitlist.done })
    } catch {
      setFeedback({ type: 'error', text: content.waitlist.storageError })
    }
  }

  return (
    <section className="waitlist-section" id={content.waitlist.id}>
      <div className="waitlist-ornament waitlist-ornament-left" aria-hidden="true" />
      <div className="waitlist-ornament waitlist-ornament-right" aria-hidden="true" />
      <div className="waitlist-content">
        <p className="eyebrow">{content.waitlist.eyebrow}</p>
        <h2>{content.waitlist.title}</h2>
        <p className="waitlist-description">{content.waitlist.description}</p>
        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label className="visually-hidden" htmlFor="waitlist-email">
            {content.waitlist.inputLabel}
          </label>
          <input
            aria-invalid={emailInvalid}
            autoComplete="email"
            id="waitlist-email"
            name="email"
            onChange={(event) => {
              setEmail(event.target.value)
              setEmailInvalid(false)
            }}
            placeholder={content.waitlist.placeholder}
            type="email"
            value={email}
          />
          <button type="submit">{content.waitlist.submit}</button>
        </form>
        <p
          aria-live="polite"
          className={`waitlist-feedback${feedback ? ` waitlist-feedback-${feedback.type}` : ''}`}
          role={feedback?.type === 'error' ? 'alert' : 'status'}
        >
          {feedback?.text ?? ''}
        </p>
        <p className="waitlist-count">
          {content.waitlist.countLabel} {emails.length}
          {content.waitlist.countUnit}
        </p>
        <span className="waitlist-note">{content.waitlist.note}</span>
      </div>
    </section>
  )
}

export default Waitlist
