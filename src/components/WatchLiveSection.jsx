import React, { useState } from 'react'
import { ExternalLink, Radio, Tv } from 'lucide-react'
import { weddingConfig } from '../data/weddingConfig'
import { useLanguage } from '../context/LanguageContext'
import { SectionHeading } from './RoyalOrnament'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function WatchLiveSection() {
  const [sectionRef, isVisible] = useScrollReveal()
  const [showPendingNotice, setShowPendingNotice] = useState(false)
  const { liveStream } = weddingConfig
  const { t } = useLanguage()
  const hasStreamUrl = Boolean(liveStream.streamUrl && liveStream.streamUrl.trim())

  const handleWatchClick = () => {
    if (hasStreamUrl) {
      window.open(liveStream.streamUrl, '_blank', 'noopener,noreferrer')
    } else {
      setShowPendingNotice(true)
    }
  }

  return (
    <section
      id="watch-live"
      ref={sectionRef}
      aria-labelledby="watch-live-heading"
      className={`py-20 sm:py-28 px-4 sm:px-6 max-w-5xl mx-auto reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <SectionHeading
        id="watch-live-heading"
        eyebrow={t.live.eyebrow}
        title={t.live.title}
        subtitle={t.live.subtitle}
      />

      <div className="royal-card rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-6 relative min-h-[240px] sm:min-h-[300px] overflow-hidden bg-[#120717]">
          <img
            src={liveStream.posterImage}
            alt="Royal Mandap live broadcast preview"
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, rgba(22, 11, 27, 0.72) 0%, rgba(22, 11, 27, 0.32) 100%)',
            }}
          />
          <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#160b1b]/85 border border-[#d8b66e]/55 text-xs uppercase tracking-[0.18em] text-[#f1d99b] backdrop-blur-sm">
            <Radio className={`w-3.5 h-3.5 ${hasStreamUrl ? 'text-emerald-400 animate-pulse' : 'text-[#d8b66e]'}`} />
            {hasStreamUrl ? t.live.readyBadge : t.live.upcomingBadge}
          </div>
        </div>

        <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#d8b66e] mb-3">
            <Tv className="w-4 h-4" />
            <span>{t.live.hdLabel}</span>
          </div>

          <h3 className="font-royal text-2xl sm:text-3xl font-semibold text-[#f1d99b] mb-2">
            {t.live.schedule}
          </h3>

          <p className="text-sm text-[#c4b2c4] leading-relaxed mb-6">
            {t.live.description}
          </p>

          {hasStreamUrl ? (
            <button
              type="button"
              onClick={handleWatchClick}
              className="btn-royal-gold inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold uppercase tracking-wider w-full sm:w-auto"
            >
              {t.live.joinBtn}
              <ExternalLink className="w-4 h-4" />
            </button>
          ) : (
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleWatchClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-[#d8b66e]/55 bg-[#160b1b]/80 text-sm font-semibold uppercase tracking-wider text-[#f1d99b] hover:bg-[#311a3a] transition"
              >
                <Radio className="w-4 h-4 text-[#d8b66e]" />
                {t.live.watchBtn}
              </button>
              <p
                role="status"
                className={`text-xs sm:text-sm rounded-xl px-4 py-2.5 border transition-all ${
                  showPendingNotice
                    ? 'bg-[#d8b66e]/15 border-[#f1d99b]/60 text-[#f1d99b]'
                    : 'bg-[#160b1b]/65 border-[#d8b66e]/25 text-[#c4b2c4]'
                }`}
              >
                {t.live.pendingMsg}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
