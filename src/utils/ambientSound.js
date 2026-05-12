class AmbientSound {
  constructor() {
    this.audioContext = null
    this.masterGain = null
    this.isPlaying = false
    this.nodes = []
    this.baseVolume = 0.2
  }

  async init() {
    if (this.audioContext) {
      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume()
      }
      return true
    }

    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)()

      this.masterGain = this.audioContext.createGain()
      this.masterGain.gain.value = this.baseVolume
      this.masterGain.connect(this.audioContext.destination)

      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume()
      }

      console.log('Audio context created, state:', this.audioContext.state)
      return true
    } catch (e) {
      console.error('Failed to initialize audio:', e)
      return false
    }
  }

  createNoise(type = 'pink') {
    const bufferSize = 2 * this.audioContext.sampleRate
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate)
    const output = buffer.getChannelData(0)

    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1

      if (type === 'pink') {
        b0 = 0.99886 * b0 + white * 0.0555179
        b1 = 0.99332 * b1 + white * 0.0750759
        b2 = 0.96900 * b2 + white * 0.1538520
        b3 = 0.86650 * b3 + white * 0.3104856
        b4 = 0.55000 * b4 + white * 0.5329522
        b5 = -0.7616 * b5 - white * 0.0168980
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11
        b6 = white * 0.115926
      } else {
        output[i] = white * 0.5
      }
    }

    return buffer
  }

  createDrone(frequency = 60) {
    const osc = this.audioContext.createOscillator()
    const gain = this.audioContext.createGain()
    const filter = this.audioContext.createBiquadFilter()

    osc.type = 'sine'
    osc.frequency.value = frequency

    filter.type = 'lowpass'
    filter.frequency.value = 100
    filter.Q.value = 1

    gain.gain.value = 0.08

    osc.connect(filter)
    filter.connect(gain)
    gain.connect(this.masterGain)

    osc.start()

    return { osc, gain, filter }
  }

  createAirTexture() {
    const buffer = this.createNoise('pink')
    const source = this.audioContext.createBufferSource()
    const filter = this.audioContext.createBiquadFilter()
    const gain = this.audioContext.createGain()

    source.buffer = buffer
    source.loop = true

    filter.type = 'bandpass'
    filter.frequency.value = 400
    filter.Q.value = 0.5

    gain.gain.value = 0.06

    source.connect(filter)
    filter.connect(gain)
    gain.connect(this.masterGain)

    source.start()

    return { source, filter, gain }
  }

  createSubtleHum() {
    const osc1 = this.audioContext.createOscillator()
    const osc2 = this.audioContext.createOscillator()
    const gain = this.audioContext.createGain()
    const filter = this.audioContext.createBiquadFilter()

    osc1.type = 'sine'
    osc1.frequency.value = 50

    osc2.type = 'sine'
    osc2.frequency.value = 75

    filter.type = 'lowpass'
    filter.frequency.value = 80
    filter.Q.value = 0.5

    gain.gain.value = 0.04

    osc1.connect(filter)
    osc2.connect(filter)
    filter.connect(gain)
    gain.connect(this.masterGain)

    osc1.start()
    osc2.start()

    return { osc1, osc2, gain, filter }
  }

  async start() {
    try {
      if (this.isPlaying) {
        if (this.audioContext?.state === 'suspended') {
          await this.audioContext.resume()
        }
        return
      }

      const success = await this.init()
      if (!success) return

      this.isPlaying = true
      console.log('Starting ambient sound...')

      this.nodes = [
        this.createDrone(50),
        this.createDrone(80),
        this.createAirTexture(),
        this.createSubtleHum()
      ]

      console.log('Ambient sound started, nodes:', this.nodes.length)
    } catch (e) {
      console.error('Error starting ambient sound:', e)
    }
  }

  stop() {
    if (!this.isPlaying) return

    this.nodes.forEach(node => {
      if (node.osc) {
        try {
          node.osc.stop()
          node.osc.disconnect()
        } catch (e) {}
      }
      if (node.source) {
        try {
          node.source.stop()
          node.source.disconnect()
        } catch (e) {}
      }
      if (node.gain) {
        node.gain.disconnect()
      }
      if (node.filter) {
        node.filter.disconnect()
      }
    })

    this.nodes = []
    this.isPlaying = false
  }

  setDeepMode(deep = true) {
    if (!this.masterGain) return

    const targetVolume = deep ? this.baseVolume * 0.7 : this.baseVolume
    this.masterGain.gain.setTargetAtTime(targetVolume, this.audioContext.currentTime, 1)

    if (this.nodes.length > 0) {
      this.nodes.forEach(node => {
        if (node.filter && node.filter.type === 'lowpass') {
          const freq = deep ? 60 : 100
          node.filter.frequency.setTargetAtTime(freq, this.audioContext.currentTime, 1)
        }
      })
    }
  }
}

export const ambientSound = new AmbientSound()
