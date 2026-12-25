import React from 'react'
import { Heart, MapPin, Phone } from 'lucide-react'
import { weddingConfig } from '../data/weddingConfig'
import { useLanguage } from '../context/LanguageContext'
import { SectionHeading } from './RoyalOrnament'
import { useScrollReveal } from '../hooks/useScrollReveal'

function ProfileCard({ name, title, parents, address, phone, bio, image, alt }) {
  return (
    <article className="royal-card group rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(216,182,110,0.18)]">
      <div className="relative aspect-[3/4] overflow-hidden bg-[#1b0c21]">
        <img
          src={image}
          alt={alt}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, transparent 48%, rgba(22, 11, 27, 0.72) 82%, rgba(22, 11, 27, 0.96) 100%)',
          }}
        />
        <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#160b1b]/80 border border-[#d8b66e]/50 text-[11px] uppercase tracking-[0.18em] text-[#f1d99b] backdrop-blur-sm">
          {title}
        </span>
      </div>

      <div className="p-6 sm:p-8 text-center">
        <h3 className="font-royal text-3xl sm:text-4xl font-semibold text-gold-gradient mb-1.5">
          {name}
        </h3>
        <p className="text-xs sm:text-sm text-[#d8b66e]/95 tracking-wide mb-3 font-medium">
          {parents}
        </p>
        {address && (
          <p className="inline-flex items-start justify-center gap-1.5 text-xs text-[#f8eddb]/85 mb-2 max-w-sm mx-auto leading-relaxed">
            <MapPin className="w-3.5 h-3.5 text-[#d8b66e] shrink-0 mt-0.5" />
            <span>{address}</span>
          </p>
        )}
        {phone && (
          <div className="mb-3">
            <a
              href={`tel:+91${phone}`}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#160b1b]/80 border border-[#d8b66e]/35 text-xs text-[#f1d99b] hover:border-[#f1d99b] transition"
            >
              <Phone className="w-3 h-3 text-[#d8b66e]" />
              <span>+91 {phone}</span>
            </a>
          </div>
        )}
        <p className="text-sm text-[#c4b2c4] leading-relaxed max-w-sm mx-auto">
          {bio}
        </p>
      </div>
    </article>
  )
}

export default function CoupleSection() {
  const [sectionRef, isVisible] = useScrollReveal()
  const { couple } = weddingConfig
  const { t } = useLanguage()

  return (
    <section
      id="couple"
      ref={sectionRef}
      aria-labelledby="couple-heading"
      className={`py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <SectionHeading
        id="couple-heading"
        eyebrow={t.couple.eyebrow}
        title={t.couple.title}
        subtitle={t.couple.subtitle}
      />

      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
        <div
          aria-hidden="true"
          className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-[#24132a] border border-[#d8b66e]/70 items-center justify-center shadow-[0_0_25px_rgba(216,182,110,0.35)]"
        >
          <Heart className="w-6 h-6 text-[#f1d99b] fill-[#d8b66e]/30" />
        </div>

        <ProfileCard
          name={t.couple.groomFullName}
          title={t.couple.groomTitle}
          parents={t.couple.groomParents}
          address={t.couple.groomAddress}
          phone={couple.groomPhone}
          bio={t.couple.groomBio}
          image={couple.groomImage}
          alt={`${t.couple.groomFullName} — ${t.couple.groomTitle}`}
        />

        <ProfileCard
          name={t.couple.brideFullName}
          title={t.couple.brideTitle}
          parents={t.couple.brideParents}
          address={t.couple.brideAddress}
          bio={t.couple.brideBio}
          image={couple.brideImage}
          alt={`${t.couple.brideFullName} — ${t.couple.brideTitle}`}
        />
      </div>
    </section>
  )
}
