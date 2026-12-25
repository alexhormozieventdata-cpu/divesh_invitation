import React from 'react'
import { Heart } from 'lucide-react'
import { weddingConfig } from '../data/weddingConfig'
import { useLanguage } from '../context/LanguageContext'
import { RoyalArchCrest, RoyalDivider } from './RoyalOrnament'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="relative border-t border-[#d8b66e]/25 bg-[#110715] pt-16 pb-20 px-4 sm:px-6 text-center overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <RoyalArchCrest className="w-40 mb-4 opacity-80" />

        <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#d8b66e] mb-3">
          {t.footer.blessing}
        </p>

        <h2 className="font-royal text-4xl sm:text-5xl font-semibold text-gold-gradient mb-3">
          {t.footer.coupleNames}
        </h2>

        <p className="text-sm text-[#f1d99b]/90">
          {t.footer.dateLocation}
        </p>

        {weddingConfig.couple.groomPhone && (
          <p className="text-xs text-[#c4b2c4] mt-2">
            {t.footer.contactPrefix}{' '}
            <a href={`tel:+91${weddingConfig.couple.groomPhone}`} className="text-[#f1d99b] hover:underline">
              +91 {weddingConfig.couple.groomPhone}
            </a>
          </p>
        )}

        <RoyalDivider className="my-7" />

        <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#c4b2c4]">
          <span>{t.footer.tagline}</span>
          <Heart className="w-3.5 h-3.5 text-[#d8b66e] fill-[#d8b66e]" />
          <span>{weddingConfig.couple.hashtag}</span>
        </p>
      </div>
    </footer>
  )
}
