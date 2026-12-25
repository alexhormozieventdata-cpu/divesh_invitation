import React, { useState } from 'react'
import { CheckCircle2, ExternalLink, MessageCircle } from 'lucide-react'
import { weddingConfig } from '../data/weddingConfig'
import { useLanguage } from '../context/LanguageContext'
import { triggerFireworksCelebration } from './FireworksOverlay'
import { SectionHeading } from './RoyalOrnament'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function RsvpSection() {
  const [sectionRef, isVisible] = useScrollReveal()
  const { t } = useLanguage()

  const [guestName, setGuestName] = useState('')
  const [guestCount, setGuestCount] = useState(2)
  const [attendance, setAttendance] = useState('accept')
  const [message, setMessage] = useState('')

  const [error, setError] = useState('')
  const [submittedRecord, setSubmittedRecord] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const cleanName = guestName.trim()
    if (!cleanName || cleanName.length < 2) {
      setError(t.rsvp.nameError)
      return
    }

    const count = attendance === 'decline' ? 0 : Number(guestCount)
    if (attendance === 'accept' && (count < 1 || count > 12)) {
      setError(t.rsvp.countError)
      return
    }

    const statusLine =
      attendance === 'accept'
        ? `${t.rsvp.acceptBtn} (${count} ${count === 1 ? t.rsvp.guestSingular : t.rsvp.guestPlural})`
        : t.rsvp.declineBtn

    const cleanMessage = message.trim()
    const whatsappLines = [
      `*${t.couple.groomFullName} & ${t.couple.brideFullName} — Wedding RSVP*`,
      `• ${t.rsvp.guestNameLabel}: ${cleanName}`,
      `• ${t.rsvp.attendanceLabel}: ${statusLine}`,
      ...(cleanMessage ? [`• ${t.rsvp.messageLabel}: ${cleanMessage}`] : []),
      `• ${t.venue.dateValue}`,
    ]

    const targetNumber = weddingConfig.couple.whatsappNumber || `91${weddingConfig.couple.groomPhone}`
    const whatsappUrl = `https://wa.me/${targetNumber}?text=${encodeURIComponent(
      whatsappLines.join('\n')
    )}`

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')

    setSubmittedRecord({
      guestName: cleanName,
      guestCount: count,
      attendance,
      whatsappUrl,
      submittedAt: new Date().toISOString(),
    })
    triggerFireworksCelebration()
  }

  const handleResetForAnother = () => {
    setSubmittedRecord(null)
    setGuestName('')
    setGuestCount(2)
    setAttendance('accept')
    setMessage('')
    setError('')
  }

  return (
    <section
      id="rsvp"
      ref={sectionRef}
      aria-labelledby="rsvp-heading"
      className={`py-20 sm:py-28 px-4 sm:px-6 max-w-3xl mx-auto reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <SectionHeading
        id="rsvp-heading"
        eyebrow={t.rsvp.eyebrow}
        title={t.rsvp.title}
        subtitle={t.rsvp.subtitle}
      />

      <div className="mb-6 flex justify-center">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-400/40 bg-emerald-950/40 text-xs sm:text-sm text-emerald-200">
          <MessageCircle className="w-4 h-4 text-emerald-300" />
          {t.rsvp.whatsappBadge}
        </span>
      </div>

      <div className="royal-card rounded-3xl p-6 sm:p-10">
        {submittedRecord ? (
          <div className="text-center py-6 space-y-5" role="status" aria-live="polite">
            <div className="w-16 h-16 rounded-full mx-auto bg-emerald-950/70 border border-emerald-400/60 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-300" />
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#d8b66e] mb-1">
                {t.rsvp.recordedTag}
              </p>
              <h3 className="font-royal text-3xl sm:text-4xl font-semibold text-gold-gradient">
                {t.rsvp.thankYou} {submittedRecord.guestName}!
              </h3>
            </div>

            <p className="text-sm sm:text-base text-[#f8eddb]/90 max-w-md mx-auto leading-relaxed">
              {submittedRecord.attendance === 'accept'
                ? `${t.rsvp.acceptConfirmPrefix} ${submittedRecord.guestCount} ${
                    submittedRecord.guestCount === 1
                      ? t.rsvp.guestSingular
                      : t.rsvp.guestPlural
                  } ${t.rsvp.acceptConfirmSuffix}`
                : t.rsvp.declineConfirm}
            </p>

            <p className="text-xs text-[#c4b2c4]">
              {t.rsvp.submittedOn} {new Date(submittedRecord.submittedAt).toLocaleString()}
            </p>

            <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
              <a
                href={submittedRecord.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-gold inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider"
              >
                <MessageCircle className="w-4 h-4" />
                {t.rsvp.openWhatsappAgain}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={handleResetForAnother}
                className="px-5 py-3 rounded-full border border-[#d8b66e]/45 text-xs uppercase tracking-wider text-[#f1d99b] hover:bg-[#311a3a] transition"
              >
                {t.rsvp.anotherBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div>
              <label
                htmlFor="rsvp-guest-name"
                className="block text-xs uppercase tracking-[0.2em] text-[#f1d99b] mb-2"
              >
                {t.rsvp.guestNameLabel} <span className="text-[#d8b66e]">*</span>
              </label>
              <input
                id="rsvp-guest-name"
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder={t.rsvp.guestNamePlaceholder}
                className="w-full rounded-xl bg-[#160b1b]/90 border border-[#d8b66e]/35 px-4 py-3 text-sm sm:text-base text-[#f8eddb] placeholder-[#c4b2c4]/45 focus:outline-none focus:border-[#f1d99b] focus:ring-1 focus:ring-[#f1d99b] transition"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <span className="block text-xs uppercase tracking-[0.2em] text-[#f1d99b] mb-2">
                  {t.rsvp.attendanceLabel}
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAttendance('accept')}
                    aria-pressed={attendance === 'accept'}
                    className={`px-3 py-3 rounded-xl border text-xs sm:text-sm font-medium transition ${
                      attendance === 'accept'
                        ? 'bg-[#d8b66e]/20 border-[#f1d99b] text-[#f1d99b] shadow-[0_0_20px_rgba(216,182,110,0.2)]'
                        : 'bg-[#160b1b]/75 border-[#d8b66e]/25 text-[#c4b2c4] hover:border-[#d8b66e]/50'
                    }`}
                  >
                    {t.rsvp.acceptBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttendance('decline')}
                    aria-pressed={attendance === 'decline'}
                    className={`px-3 py-3 rounded-xl border text-xs sm:text-sm font-medium transition ${
                      attendance === 'decline'
                        ? 'bg-[#d8b66e]/20 border-[#f1d99b] text-[#f1d99b]'
                        : 'bg-[#160b1b]/75 border-[#d8b66e]/25 text-[#c4b2c4] hover:border-[#d8b66e]/50'
                    }`}
                  >
                    {t.rsvp.declineBtn}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="rsvp-guest-count"
                  className="block text-xs uppercase tracking-[0.2em] text-[#f1d99b] mb-2"
                >
                  {t.rsvp.guestCountLabel}
                </label>
                <select
                  id="rsvp-guest-count"
                  value={attendance === 'decline' ? 0 : guestCount}
                  disabled={attendance === 'decline'}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full rounded-xl bg-[#160b1b]/90 border border-[#d8b66e]/35 px-4 py-3 text-sm sm:text-base text-[#f8eddb] disabled:opacity-50 focus:outline-none focus:border-[#f1d99b] focus:ring-1 focus:ring-[#f1d99b] transition"
                >
                  {attendance === 'decline' ? (
                    <option value={0}>{t.rsvp.decliningOpt}</option>
                  ) : (
                    Array.from({ length: 10 }, (_, idx) => idx + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? t.rsvp.guestSingular : t.rsvp.guestPlural}
                      </option>
                    ))
                  )}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="rsvp-message"
                className="block text-xs uppercase tracking-[0.2em] text-[#f1d99b] mb-2"
              >
                {t.rsvp.messageLabel}
              </label>
              <textarea
                id="rsvp-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.rsvp.messagePlaceholder}
                className="w-full rounded-xl bg-[#160b1b]/90 border border-[#d8b66e]/35 px-4 py-3 text-sm sm:text-base text-[#f8eddb] placeholder-[#c4b2c4]/45 focus:outline-none focus:border-[#f1d99b] focus:ring-1 focus:ring-[#f1d99b] transition resize-y"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-rose-950/60 border border-rose-400/50 px-4 py-3 text-xs sm:text-sm text-rose-200"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="btn-royal-gold w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm sm:text-base font-semibold uppercase tracking-wider"
            >
              <MessageCircle className="w-5 h-5" />
              {t.rsvp.sendBtn}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
