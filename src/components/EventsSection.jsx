import React from 'react'
import { Sun, Music, Flame, Sparkles, Heart, Calendar, Clock, MapPin } from 'lucide-react'
import { weddingConfig } from '../data/weddingConfig'
import { useLanguage } from '../context/LanguageContext'
import { SectionHeading } from './RoyalOrnament'
import { useScrollReveal } from '../hooks/useScrollReveal'

const ICON_MAP = {
  sun: Sun,
  music: Music,
  flame: Flame,
  sparkles: Sparkles,
  heart: Heart,
}

export default function EventsSection() {
  const [sectionRef, isVisible] = useScrollReveal()
  const { t } = useLanguage()

  return (
    <section
      id="events"
      ref={sectionRef}
      aria-labelledby="events-heading"
      className={`py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <SectionHeading
        id="events-heading"
        eyebrow={t.events.eyebrow}
        title={t.events.title}
        subtitle={t.events.subtitle}
      />

      <div className="flex flex-wrap justify-center gap-6">
        {t.events.items.map((event, idx) => {
          const configEvent = weddingConfig.events[idx] || {}
          const IconComponent = ICON_MAP[configEvent.icon] || Sparkles
          return (
            <article
              key={event.id}
              style={{ transitionDelay: `${idx * 90}ms` }}
              className="royal-card group rounded-2xl p-6 sm:p-7 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_55px_rgba(216,182,110,0.18)]"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#160b1b] border border-[#d8b66e]/45 flex items-center justify-center group-hover:border-[#f1d99b] group-hover:scale-105 transition-all">
                    <IconComponent className="w-5 h-5 text-[#f1d99b]" />
                  </div>
                  <span className="text-xs tracking-wider text-[#d8b66e]/90 font-medium">
                    {t.events.dayPrefix} {idx + 1}
                  </span>
                </div>

                <h3 className="font-royal text-2xl sm:text-3xl font-semibold text-[#f1d99b] mb-3 leading-snug">
                  {event.name}
                </h3>

                <ul className="space-y-2 text-sm text-[#f8eddb]/90 mb-4">
                  <li className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-[#d8b66e] shrink-0" />
                    <span>{event.date}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#d8b66e] shrink-0" />
                    <span>{event.time}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#d8b66e] shrink-0 mt-0.5" />
                    <span>{event.venue}</span>
                  </li>
                </ul>

                <p className="text-xs sm:text-sm text-[#c4b2c4] leading-relaxed">
                  {event.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#d8b66e]/20">
                <p className="text-xs tracking-wide text-[#d8b66e]">
                  {t.events.attireLabel} <span className="text-[#f8eddb]/85">{event.attire}</span>
                </p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
