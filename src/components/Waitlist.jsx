import { useState } from 'react'
import content from '../content.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const STORAGE_KEY = 'dalbab.waitlist.emails'
const EXPECTATION_IDS = new Set(content.expectations.options.map((option) => option.id))

function readStoredRegistrations() {
  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY)
    if (storedValue === null) {
      return { registrations: [], hasError: false }
    }

    const parsedValue = JSON.parse(storedValue)
    if (!Array.isArray(parsedValue)) {
      return { registrations: [], hasError: true }
    }

    const registrationsByEmail = new Map()
    let hasError = false

    for (const value of parsedValue) {
      let rawEmail
      let expectationId = null

      if (typeof value === 'string') {
        rawEmail = value
      } else if (value && typeof value === 'object' && typeof value.email === 'string') {
        rawEmail = value.email
        if (value.expectationId !== null && value.expectationId !== undefined) {
          if (EXPECTATION_IDS.has(value.expectationId)) {
            expectationId = value.expectationId
          } else {
            hasError = true
          }
        }
      } else {
        hasError = true
        continue
      }

      const email = rawEmail.trim().toLowerCase()
      if (!EMAIL_PATTERN.test(email)) {
        hasError = true
        continue
      }

      const existing = registrationsByEmail.get(email)
      if (existing) {
        hasError = true
        if (!existing.expectationId && expectationId) {
          registrationsByEmail.set(email, { ...existing, expectationId })
        }
        continue
      }

      registrationsByEmail.set(email, { email, expectationId })
    }

    return { registrations: [...registrationsByEmail.values()], hasError }
  } catch {
    return { registrations: [], hasError: true }
  }
}

function Waitlist({ selectedExpectation }) {
  const [stored, setStored] = useState(readStoredRegistrations)
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState(() =>
    stored.hasError
      ? { type: 'error', text: content.waitlist.storageError }
      : null,
  )

  function handleSubmit(event) {
    event.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setFeedback({ type: 'error', text: content.waitlist.error })
      return
    }

    if (!selectedExpectation) {
      setFeedback({ type: 'error', text: content.waitlist.chooseExpectation })
      return
    }

    const latest = readStoredRegistrations()
    setStored(latest)
    const existing = latest.registrations.find(
      (registration) => registration.email === normalizedEmail,
    )

    if (existing?.expectationId) {
      setFeedback({ type: 'error', text: content.waitlist.alreadyRegistered })
      return
    }

    const updatedRegistrations = existing
      ? latest.registrations.map((registration) =>
        registration.email === normalizedEmail
          ? { ...registration, expectationId: selectedExpectation }
          : registration,
      )
      : [
        ...latest.registrations,
        { email: normalizedEmail, expectationId: selectedExpectation },
      ]

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRegistrations))
      setStored({ registrations: updatedRegistrations, hasError: false })
      setEmail('')
      setFeedback({
        type: 'success',
        text: existing ? content.waitlist.voteLinked : content.waitlist.done,
      })
    } catch {
      setFeedback({ type: 'error', text: content.waitlist.storageError })
    }
  }

  return (
    <section className="waitlist section-wrap" id="waitlist">
      <div className="waitlist-copy">
        <p className="eyebrow">{content.waitlist.eyebrow}</p>
        <h2>{content.waitlist.title}</h2>
        <p>{content.waitlist.description}</p>
      </div>
      <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="waitlist-email">{content.waitlist.emailLabel}</label>
        <div className="waitlist-fields">
          <input
            autoComplete="email"
            id="waitlist-email"
            inputMode="email"
            name="email"
            onChange={(event) => setEmail(event.target.value)}
            placeholder={content.waitlist.emailPlaceholder}
            required
            type="email"
            value={email}
            aria-describedby="waitlist-feedback"
            aria-invalid={feedback?.type === 'error'}
          />
          <button className="button button-primary" type="submit">
            {content.waitlist.submitButton}
          </button>
        </div>
        <p
          className={`waitlist-feedback${feedback ? ` is-${feedback.type}` : ''}`}
          id="waitlist-feedback"
          role={feedback?.type === 'error' ? 'alert' : 'status'}
        >
          {feedback?.text ?? ''}
        </p>
        <p className="waitlist-count" aria-live="polite">
          <span>{content.waitlist.countLabel}</span>{' '}
          <strong>{stored.registrations.length}</strong>
          <span>{content.waitlist.countUnit}</span>
        </p>
      </form>
    </section>
  )
}

export default Waitlist
