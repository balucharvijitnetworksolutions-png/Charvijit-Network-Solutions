import { useState, type FormEvent } from 'react'
import { business, services, sheetUrl } from '../content'

// Service links open this page as /contact/?service=<id>.
const requestedService =
  services.find(
    (service) =>
      service.id === new URLSearchParams(window.location.search).get('service'),
  )?.title ?? ''

type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'email'

function openEmail(subject: string, body: string) {
  window.location.href =
    `mailto:${business.email}?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`
}

// Requests are saved to a Google Sheet through an Apps Script web app. If no
// sheetUrl is set, or saving fails, the visitor can send the request with
// their own email app or copy the text.
export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [subject, setSubject] = useState('')
  const [request, setRequest] = useState('')
  const [copyStatus, setCopyStatus] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const data = new FormData(form)
    const field = (name: string) => String(data.get(name) ?? '').trim()

    const newSubject = `Site visit request: ${field('service')}`
    const body = [
      `Name: ${field('name')}`,
      `Phone: ${field('phone')}`,
      `Service needed: ${field('service')}`,
      '',
      field('message'),
    ]
      .join('\n')
      .trim()

    setSubject(newSubject)
    setRequest(body)
    setCopyStatus('')

    if (!sheetUrl) {
      setStatus('email')
      openEmail(newSubject, body)
      return
    }

    setStatus('sending')
    try {
      // The script reads JSON. A string body is sent as text/plain, which avoids
      // a CORS preflight that Apps Script can't answer, so don't set a JSON
      // Content-Type header here.
      const response = await fetch(sheetUrl, {
        method: 'POST',
        body: JSON.stringify({
          name: field('name'),
          phone: field('phone'),
          service: field('service'),
          message: field('message'),
        }),
        signal: AbortSignal.timeout(30000),
      })
      const result: { success?: boolean } = await response.json()
      if (result.success !== true) throw new Error('The request was not saved')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(`To: ${business.email}\n\n${request}`)
      setCopyStatus('Copied')
    } catch {
      setCopyStatus('Copying is blocked in this browser. Please call us instead.')
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="wide">
        <h2>Request a site visit</h2>
        <p className="form-intro">
          Tell us what you need and we will call you back.
        </p>
      </div>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" autoComplete="name" required pattern=".*\S.*" />
      </div>
      <div className="field">
        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          pattern="[+]?([\s\-]*[0-9]){10,13}\s*"
          title="Enter a phone number with at least 10 digits"
          placeholder="10-digit number"
        />
      </div>
      <div className="field wide">
        <label htmlFor="service">Service needed</label>
        <select id="service" name="service" required defaultValue={requestedService}>
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((service) => (
            <option key={service.id}>{service.title}</option>
          ))}
          <option>Something else</option>
        </select>
      </div>
      <div className="field wide">
        <label htmlFor="message">Message (optional)</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={1000}
          placeholder="For example: Wi-Fi is weak on the first floor"
        />
      </div>
      <div className="wide form-end">
        <button type="submit" className="button primary" disabled={status === 'sending'}>
          {!sheetUrl
            ? 'Write email request'
            : status === 'sending'
              ? 'Sending...'
              : 'Send request'}
        </button>
        {!sheetUrl && (
          <p>This opens your email app with the request filled in, ready to send.</p>
        )}
      </div>
      <div className="wide" role="status">
        {status === 'sent' && (
          <p className="form-status">
            Thank you. We have your request and will call you back.
          </p>
        )}
        {(status === 'failed' || status === 'email') && (
          <div className="form-status">
            {status === 'failed' ? (
              <p>
                We couldn't confirm your request was sent. Please call{' '}
                {business.phone}, or{' '}
                <button
                  type="button"
                  className="text-button"
                  onClick={() => openEmail(subject, request)}
                >
                  send it by email
                </button>
                .
              </p>
            ) : (
              <p>
                Press send in your email app to finish. If it didn't open, copy the
                request or call {business.phone}.
              </p>
            )}
            <button type="button" className="text-button" onClick={copyRequest}>
              Copy request
            </button>{' '}
            {copyStatus}
          </div>
        )}
      </div>
    </form>
  )
}
