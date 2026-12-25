import React from 'react'
import { Calendar, Clock, Compass, ExternalLink, Home, MapPin, Phone } from 'lucide-react'
import { weddingConfig } from '../data/weddingConfig'
import { useLanguage } from '../context/LanguageContext'
import { SectionHeading } from './RoyalOrnament'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function VenueSection() {
  const [sectionRef, isVisible] = useScrollReveal()
  const { venue } = weddingConfig
  const { t } = useLanguage()

  return (
    <section
      id="venue"
      ref={sectionRef}
      aria-labelledby="venue-heading"
      className={`py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <SectionHeading
        id="venue-heading"
        eyebrow={t.venue.eyebrow}
        title={t.venue.title}
        subtitle={t.venue.subtitle}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 royal-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#160b1b] border border-[#d8b66e]/45 text-[11px] uppercase tracking-[0.22em] text-[#f1d99b] mb-5">
              <Compass className="w-3.5 h-3.5 text-[#d8b66e]" />
              {t.venue.badge}
            </span>

            <h3 className="font-royal text-3xl sm:text-4xl font-semibold text-gold-gradient mb-1">
              {t.venue.venueName}
            </h3>
            <p className="text-sm sm:text-base text-[#f1d99b]/90 mb-6">{t.venue.cityState}</p>

            <div className="space-y-4 text-sm text-[#f8eddb]/90">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#d8b66e] mt-1 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#c4b2c4] mb-0.5">
                    {t.venue.marriageLocationLabel}
                  </p>
                  <p className="leading-relaxed">{t.venue.marriageAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Home className="w-4 h-4 text-[#d8b66e] mt-1 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#c4b2c4] mb-0.5">
                    {t.venue.groomHomeLabel}
                  </p>
                  <p className="leading-relaxed">{t.venue.groomHomeAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-[#d8b66e] mt-1 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#c4b2c4] mb-0.5">
                    {t.venue.dateLabel}
                  </p>
                  <p>{t.venue.dateValue}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#d8b66e] mt-1 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#c4b2c4] mb-0.5">
                    {t.venue.arrivalLabel}
                  </p>
                  <p className="leading-relaxed">{t.venue.arrivalValue}</p>
                </div>
              </div>

              {venue.contactPhone && (
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#d8b66e] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#c4b2c4] mb-0.5">
                      {t.venue.contactLabel}
                    </p>
                    <a
                      href={`tel:+91${venue.contactPhone}`}
                      className="text-[#f1d99b] hover:underline font-medium"
                    >
                      +91 {venue.contactPhone}
                    </a>
                  </div>
                </div>
              )}
            </div>

            <p className="mt-6 p-4 rounded-2xl bg-[#160b1b]/70 border border-[#d8b66e]/20 text-xs text-[#c4b2c4] leading-relaxed">
              {t.venue.note}
            </p>
          </div>

          <div className="mt-7">
            <a
              href={venue.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal-gold w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold uppercase tracking-wider"
            >
              {t.venue.getDirections}
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 royal-card rounded-3xl p-3 flex flex-col">
          <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] rounded-2xl overflow-hidden border border-[#d8b66e]/30 bg-[#1a0d20]">
            <iframe
              title={`Google Map for ${t.venue.pinLabel}`}
              src={venue.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0 filter contrast-105 saturate-90"
            />
            <div className="absolute bottom-3 left-3 right-3 sm:right-auto pointer-events-none">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#160b1b]/90 border border-[#d8b66e]/50 text-xs text-[#f1d99b] backdrop-blur-md shadow-lg">
                <MapPin className="w-3.5 h-3.5 text-[#d8b66e] shrink-0" />
                <span>{t.venue.pinLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
