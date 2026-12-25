import React, { useEffect, useLayoutEffect, useState } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import FireworksOverlay from './components/FireworksOverlay'
import FallingPetals from './components/FallingPetals'
import EnvelopeIntro from './components/EnvelopeIntro'
import HeroSection from './components/HeroSection'
import StickyNav from './components/StickyNav'
import CoupleSection from './components/CoupleSection'
import EventsSection from './components/EventsSection'
import CountdownSection from './components/CountdownSection'
import GallerySection from './components/GallerySection'
import VideoSection from './components/VideoSection'
import VenueSection from './components/VenueSection'
import WatchLiveSection from './components/WatchLiveSection'
import RsvpSection from './components/RsvpSection'
import ShareSection from './components/ShareSection'
import MusicToggle from './components/MusicToggle'
import Footer from './components/Footer'

function forceScrollTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  document.documentElement.scrollTop = 0
  document.body.scrollTop = 0
}

export default function App() {
  const [introDone, setIntroDone] = useState(false)

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    forceScrollTop()
  }, [])

  useEffect(() => {
    forceScrollTop()

    const handlePageShow = () => forceScrollTop()
    const handleBeforeUnload = () => forceScrollTop()

    window.addEventListener('pageshow', handlePageShow)
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => {
      window.removeEventListener('pageshow', handlePageShow)
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [])

  const handleIntroComplete = () => {
    forceScrollTop()
    setIntroDone(true)
    window.requestAnimationFrame(() => forceScrollTop())
  }

  return (
    <LanguageProvider>
      <div
        className={`relative bg-[#160b1b] text-[#f8eddb] royal-lattice-bg ${
          introDone ? 'min-h-screen' : 'h-screen overflow-hidden'
        }`}
      >
        {/* Global interactive click/tap fireworks overlay (pointer-events: none) */}
        <FireworksOverlay />

        {/* Continuous falling flower petals (pointer-events: none) */}
        <FallingPetals />

        {/* Animated Royal Welcome Envelope */}
        {!introDone && <EnvelopeIntro onComplete={handleIntroComplete} />}

        {/* Main Invitation Experience */}
        <div
          className={`transition-opacity duration-700 ${
            introDone ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <HeroSection />
          <StickyNav />

          <main>
            <CoupleSection />
            <EventsSection />
            <CountdownSection />
            <GallerySection />
            <VideoSection />
            <VenueSection />
            <WatchLiveSection />
            <RsvpSection />
            <ShareSection />
          </main>

          <Footer />
        </div>

        {/* Floating Bottom-Right Music Toggle */}
        <MusicToggle />
      </div>
    </LanguageProvider>
  )
}
