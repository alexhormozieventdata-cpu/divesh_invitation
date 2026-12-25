/**
 * Bihari Shaadi & Lagan Wedding Music Synthesizer
 * ---------------------------------------------------------------------------
 * Royalty-free Web Audio API synthesis creating an authentic North Indian /
 * Bihari wedding atmosphere:
 *   1. Expressive Shehnai lead in festive Raag Bhupali (with meend pitch slides
 *      and natural reed vibrato).
 *   2. Lively Dholak folk groove (Bayan bass + Dayan treble + soft Manjira).
 *   3. Warm Harmonium / Tanpura drone pad.
 *
 * Uses precise Web Audio lookahead scheduling so rhythm stays rock-steady and
 * respects browser autoplay rules with smooth fade-in / fade-out.
 */

// Raag Bhupali / Bihari Vivah Geet scale centered on D4 (Sa = 293.66 Hz)
const SCALE_HZ = {
  P0: 220.00, // Mandra Pa
  D0: 246.94, // Mandra Dha
  S:  293.66, // Sa
  R:  329.63, // Re
  G:  369.99, // Ga
  P:  440.00, // Pa
  D:  493.88, // Dha
  S1: 587.33, // Taar Sa
  R1: 659.25, // Taar Re
  G1: 739.99, // Taar Ga
}

// Traditional Bihari Lagan / Shehnai celebratory phrase (each step = 1/8th beat)
// 32 steps = 4 bars of lively 8-beat Keherwa/Lagan rhythm
const SHEHNAI_MELODY = [
  // Phrase 1: Joyful rising call ("Aaj Shubh Lagan...")
  { step: 0,  note: 'S',  dur: 0.55 },
  { step: 2,  note: 'R',  dur: 0.30 },
  { step: 3,  note: 'G',  dur: 0.50 },
  { step: 5,  note: 'P',  dur: 0.70 },
  { step: 8,  note: 'G',  dur: 0.30 },
  { step: 9,  note: 'P',  dur: 0.45 },
  { step: 11, note: 'D',  dur: 0.55 },
  { step: 13, note: 'S1', dur: 0.85 },

  // Phrase 2: Ornamental folk turn around Dha - Pa - Ga
  { step: 16, note: 'R1', dur: 0.35 },
  { step: 17, note: 'S1', dur: 0.45 },
  { step: 19, note: 'D',  dur: 0.45 },
  { step: 21, note: 'P',  dur: 0.60 },
  { step: 24, note: 'D',  dur: 0.35 },
  { step: 25, note: 'P',  dur: 0.40 },
  { step: 27, note: 'G',  dur: 0.45 },
  { step: 29, note: 'R',  dur: 0.65 },

  // Phrase 3: Bright festive high refrain
  { step: 32, note: 'G',  dur: 0.45 },
  { step: 34, note: 'P',  dur: 0.45 },
  { step: 36, note: 'D',  dur: 0.50 },
  { step: 38, note: 'S1', dur: 0.75 },
  { step: 41, note: 'R1', dur: 0.35 },
  { step: 42, note: 'G1', dur: 0.55 },
  { step: 44, note: 'R1', dur: 0.40 },
  { step: 46, note: 'S1', dur: 0.65 },

  // Phrase 4: Warm resolution back to Sa
  { step: 48, note: 'D',  dur: 0.45 },
  { step: 50, note: 'S1', dur: 0.40 },
  { step: 52, note: 'P',  dur: 0.50 },
  { step: 54, note: 'G',  dur: 0.45 },
  { step: 56, note: 'R',  dur: 0.40 },
  { step: 58, note: 'D0', dur: 0.40 },
  { step: 60, note: 'S',  dur: 1.05 },
]

const CYCLE_STEPS = 64
const STEP_SECONDS = 0.255 // ~118 BPM joyful Lagan groove

class BihariWeddingMusicEngine {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.droneOscs = []
    this.lookaheadTimer = null
    this.nextStepTime = 0
    this.currentStep = 0
    this.lastFreq = SCALE_HZ.S
    this.isPlaying = false
    this.targetVolume = 0.32
  }

  _ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return null
      this.ctx = new AudioCtx()

      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime)

      // Courtyard / Mandap slapback echo for natural live ambience
      this.delayNode = this.ctx.createDelay(1.0)
      this.delayNode.delayTime.setValueAtTime(0.28, this.ctx.currentTime)

      this.delayFeedback = this.ctx.createGain()
      this.delayFeedback.gain.setValueAtTime(0.22, this.ctx.currentTime)

      this.delayFilter = this.ctx.createBiquadFilter()
      this.delayFilter.type = 'lowpass'
      this.delayFilter.frequency.setValueAtTime(1750, this.ctx.currentTime)

      this.masterGain.connect(this.ctx.destination)
      this.masterGain.connect(this.delayNode)
      this.delayNode.connect(this.delayFilter)
      this.delayFilter.connect(this.delayFeedback)
      this.delayFeedback.connect(this.delayNode)
      this.delayFilter.connect(this.ctx.destination)

      // Pre-generate short white-noise buffer for Dholak snap & Manjira shimmer
      const sampleRate = this.ctx.sampleRate
      const length = Math.floor(sampleRate * 0.25)
      this.noiseBuffer = this.ctx.createBuffer(1, length, sampleRate)
      const data = this.noiseBuffer.getChannelData(0)
      for (let i = 0; i < length; i += 1) {
        data[i] = Math.random() * 2 - 1
      }
    }
    return this.ctx
  }

  _startDrone() {
    if (this.droneOscs.length > 0 || !this.ctx) return

    // Harmonium / Tanpura Sa (D3) + Pa (A3) + Sa (D4) drone
    const droneFreqs = [
      { freq: 146.83, type: 'sine', vol: 0.13 },
      { freq: 220.00, type: 'triangle', vol: 0.04 },
      { freq: 293.66, type: 'sine', vol: 0.045 },
    ]

    const filter = this.ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(620, this.ctx.currentTime)
    filter.connect(this.masterGain)

    droneFreqs.forEach(({ freq, type, vol }) => {
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = type
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime)
      gain.gain.setValueAtTime(vol, this.ctx.currentTime)
      osc.connect(gain)
      gain.connect(filter)
      osc.start()
      this.droneOscs.push({ osc, gain })
    })
  }

  _stopDrone() {
    this.droneOscs.forEach(({ osc }) => {
      try {
        osc.stop()
        osc.disconnect()
      } catch {
        // Ignore already stopped oscillators
      }
    })
    this.droneOscs = []
  }

  _playShehnaiNote(freq, time, dur) {
    if (!this.ctx || !this.isPlaying) return

    const osc1 = this.ctx.createOscillator()
    const osc2 = this.ctx.createOscillator()
    const lfo = this.ctx.createOscillator()
    const lfoGain = this.ctx.createGain()

    // Nasal reed formant + warm top roll-off for authentic Shehnai character
    const formant = this.ctx.createBiquadFilter()
    formant.type = 'bandpass'
    formant.frequency.setValueAtTime(1180, time)
    formant.Q.setValueAtTime(1.4, time)

    const warmth = this.ctx.createBiquadFilter()
    warmth.type = 'lowpass'
    warmth.frequency.setValueAtTime(2400, time)

    const env = this.ctx.createGain()
    env.gain.setValueAtTime(0.0001, time)
    env.gain.linearRampToValueAtTime(0.145, time + 0.055)
    env.gain.setValueAtTime(0.13, time + Math.max(0.08, dur - 0.1))
    env.gain.exponentialRampToValueAtTime(0.0008, time + dur + 0.06)

    // Meend (authentic Indian pitch glide from previous note)
    const startFreq = this.lastFreq || freq
    osc1.type = 'sawtooth'
    osc1.frequency.setValueAtTime(startFreq, time)
    osc1.frequency.exponentialRampToValueAtTime(freq, time + 0.065)

    osc2.type = 'triangle'
    osc2.frequency.setValueAtTime(startFreq * 2, time)
    osc2.frequency.exponentialRampToValueAtTime(freq * 2, time + 0.065)

    // Expressive vibrato
    lfo.type = 'sine'
    lfo.frequency.setValueAtTime(5.4, time)
    lfoGain.gain.setValueAtTime(4.2, time)
    lfo.connect(lfoGain)
    lfoGain.connect(osc1.frequency)

    const subMix = this.ctx.createGain()
    subMix.gain.setValueAtTime(0.22, time)

    osc1.connect(formant)
    osc2.connect(subMix)
    subMix.connect(formant)

    formant.connect(warmth)
    warmth.connect(env)
    env.connect(this.masterGain)

    osc1.start(time)
    osc2.start(time)
    lfo.start(time)
    osc1.stop(time + dur + 0.08)
    osc2.stop(time + dur + 0.08)
    lfo.stop(time + dur + 0.08)

    this.lastFreq = freq
  }

  _playDholakBayan(time, accent = 1) {
    // Deep warm Dholak bass ("Ghe / Dha")
    const osc = this.ctx.createOscillator()
    const env = this.ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(145, time)
    osc.frequency.exponentialRampToValueAtTime(62, time + 0.11)

    env.gain.setValueAtTime(0.0001, time)
    env.gain.linearRampToValueAtTime(0.24 * accent, time + 0.008)
    env.gain.exponentialRampToValueAtTime(0.001, time + 0.24)

    osc.connect(env)
    env.connect(this.masterGain)
    osc.start(time)
    osc.stop(time + 0.25)
  }

  _playDholakDayan(time, accent = 1, open = true) {
    // Crisp Dholak treble skin ("Na / Ta / Tin")
    const osc = this.ctx.createOscillator()
    const env = this.ctx.createGain()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(open ? 345 : 415, time)
    osc.frequency.exponentialRampToValueAtTime(open ? 285 : 330, time + 0.07)

    env.gain.setValueAtTime(0.0001, time)
    env.gain.linearRampToValueAtTime(0.11 * accent, time + 0.005)
    env.gain.exponentialRampToValueAtTime(0.001, time + (open ? 0.14 : 0.07))

    osc.connect(env)
    env.connect(this.masterGain)
    osc.start(time)
    osc.stop(time + 0.16)

    // Subtle palm/rim snap
    if (this.noiseBuffer) {
      const noise = this.ctx.createBufferSource()
      noise.buffer = this.noiseBuffer
      const hp = this.ctx.createBiquadFilter()
      hp.type = 'bandpass'
      hp.frequency.setValueAtTime(1850, time)
      hp.Q.setValueAtTime(1.8, time)

      const nEnv = this.ctx.createGain()
      nEnv.gain.setValueAtTime(0.045 * accent, time)
      nEnv.gain.exponentialRampToValueAtTime(0.001, time + 0.045)

      noise.connect(hp)
      hp.connect(nEnv)
      nEnv.connect(this.masterGain)
      noise.start(time)
      noise.stop(time + 0.05)
    }
  }

  _playManjira(time) {
    // Soft metallic brass Manjira / Ghungroo shimmer on downbeats
    const osc = this.ctx.createOscillator()
    const env = this.ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(2980, time)

    env.gain.setValueAtTime(0.0001, time)
    env.gain.linearRampToValueAtTime(0.025, time + 0.004)
    env.gain.exponentialRampToValueAtTime(0.0005, time + 0.18)

    osc.connect(env)
    env.connect(this.masterGain)
    osc.start(time)
    osc.stop(time + 0.2)
  }

  _scheduleStep(step, time) {
    // 8-step Bihari Lagan / Kaharwa Dholak Groove:
    // 0: Dha (Bayan + Dayan + Manjira)
    // 2: Ge (Bayan bounce)
    // 3: Na (Dayan pickup)
    // 4: Ta (Crisp Dayan + Manjira)
    // 6: Dhin (Bayan + soft closed Dayan)
    // 7: Na (Folk syncopated pickup)
    const barStep = step % 8
    if (barStep === 0) {
      this._playDholakBayan(time, 1.0)
      this._playDholakDayan(time, 0.85, true)
      this._playManjira(time)
    } else if (barStep === 2) {
      this._playDholakBayan(time, 0.72)
    } else if (barStep === 3) {
      this._playDholakDayan(time, 0.75, false)
    } else if (barStep === 4) {
      this._playDholakDayan(time, 0.95, true)
      this._playManjira(time)
    } else if (barStep === 6) {
      this._playDholakBayan(time, 0.85)
      this._playDholakDayan(time, 0.55, false)
    } else if (barStep === 7) {
      this._playDholakDayan(time, 0.65, false)
    }

    // Check if Shehnai melody note triggers on this cycle step
    const cycleStep = step % CYCLE_STEPS
    const melodyHit = SHEHNAI_MELODY.find((m) => m.step === cycleStep)
    if (melodyHit) {
      const freq = SCALE_HZ[melodyHit.note]
      if (freq) {
        this._playShehnaiNote(freq, time, melodyHit.dur)
      }
    }
  }

  _scheduler() {
    if (!this.isPlaying || !this.ctx) return
    const lookaheadHorizon = 0.14
    while (this.nextStepTime < this.ctx.currentTime + lookaheadHorizon) {
      this._scheduleStep(this.currentStep, this.nextStepTime)
      this.nextStepTime += STEP_SECONDS
      this.currentStep += 1
    }
  }

  async play() {
    const ctx = this._ensureContext()
    if (!ctx) return false

    if (ctx.state === 'suspended') {
      await ctx.resume()
    }

    if (this.isPlaying) return true
    this.isPlaying = true

    this._startDrone()
    this.currentStep = 0
    this.nextStepTime = ctx.currentTime + 0.06
    this.lastFreq = SCALE_HZ.S

    const now = ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(now)
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now)
    this.masterGain.gain.linearRampToValueAtTime(this.targetVolume, now + 1.2)

    this._scheduler()
    this.lookaheadTimer = window.setInterval(() => this._scheduler(), 45)
    return true
  }

  pause() {
    if (!this.ctx || !this.isPlaying) return
    this.isPlaying = false

    if (this.lookaheadTimer) {
      window.clearInterval(this.lookaheadTimer)
      this.lookaheadTimer = null
    }

    const now = this.ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(now)
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now)
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.75)

    window.setTimeout(() => {
      if (!this.isPlaying) {
        this._stopDrone()
      }
    }, 800)
  }
}

export const royalMusic = new BihariWeddingMusicEngine()
