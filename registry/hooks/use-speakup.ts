import * as React from "react"

interface Recognition {
  lang: string
  onend: (() => void) | null
  onerror: ((event: { error: string }) => void) | null
  onresult: ((event: { results: SpeechRecognitionResultList }) => void) | null
  start(): void
  stop(): void
  abort(): void
}

type SpeechWindow = Window & {
  SpeechRecognition?: new () => Recognition
  webkitSpeechRecognition?: new () => Recognition
}

interface VoiceToTextOptions {
  lang?: string
  continuous?: boolean
}

export const useVoiceToText = ({
  lang = "en-US",
  continuous = true,
}: VoiceToTextOptions = {}) => {
  const [transcript, setTranscript] = React.useState<string>("")
  const recognitionRef = React.useRef<Recognition | null>(null)
  const [isListening, setIsListening] = React.useState(false)
  const [status, setStatus] = React.useState<{
    isSupported: boolean
    error?: "permission" | "device" | "api"
  }>({ isSupported: false })

  const startListening = React.useCallback(() => {
    const browser = window as SpeechWindow
    const Recognition =
      browser.SpeechRecognition ?? browser.webkitSpeechRecognition
    if (!Recognition || recognitionRef.current) return

    const recognition = new Recognition()
    recognition.lang = lang
    recognition.onresult = ({ results }) => {
      const text = results[0][0].transcript
      setTranscript((prev) => (prev ? `${prev} ${text}` : text))
    }
    recognition.onerror = ({ error }) => {
      recognitionRef.current = null
      setIsListening(false)
      if (error === "not-allowed" || error === "service-not-allowed") {
        setStatus({ isSupported: false, error: "permission" })
      }
    }
    recognition.onend = () => {
      if (recognitionRef.current !== recognition) return
      if (continuous) {
        recognition.start()
      } else {
        recognitionRef.current = null
        setIsListening(false)
      }
    }
    recognition.start()
    recognitionRef.current = recognition
    setIsListening(true)
  }, [lang, continuous])

  const stopListening = React.useCallback(() => {
    const recognition = recognitionRef.current
    recognitionRef.current = null
    recognition?.stop()
    setIsListening(false)
  }, [])

  React.useEffect(
    () => () => {
      const recognition = recognitionRef.current
      recognitionRef.current = null
      recognition?.abort()
    },
    []
  )

  const reset = React.useCallback(() => setTranscript(""), [])

  const retry = React.useCallback(async () => {
    const browser = window as SpeechWindow
    if (!browser.SpeechRecognition && !browser.webkitSpeechRecognition) {
      setStatus({ isSupported: false, error: "api" })
      return
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus({ isSupported: false, error: "device" })
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      stream.getTracks().forEach((track) => track.stop())
      setStatus({ isSupported: true })
    } catch (error) {
      const denied =
        error instanceof DOMException && error.name === "NotAllowedError"
      setStatus({ isSupported: false, error: denied ? "permission" : "device" })
    }
  }, [])

  return {
    startListening,
    stopListening,
    isListening,
    transcript,
    reset,
    ...status,
    retry,
  }
}

interface TextToVoiceOptions {
  text: string
  pitch?: number
  rate?: number
  volume?: number
}

export const useTextToVoice = ({
  text,
  pitch = 1,
  rate = 1,
  volume = 1,
}: TextToVoiceOptions) => {
  const [isSpeaking, setIsSpeaking] = React.useState(false)
  const [isPaused, setIsPaused] = React.useState(false)
  const [voices, setVoices] = React.useState<SpeechSynthesisVoice[]>([])
  const [selectedVoice, setSelectedVoice] =
    React.useState<SpeechSynthesisVoice | null>(null)
  const utteranceRef = React.useRef<SpeechSynthesisUtterance | null>(null)

  const pitchRef = React.useRef(pitch)
  const rateRef = React.useRef(rate)
  const volumeRef = React.useRef(volume)
  const selectedVoiceRef = React.useRef(selectedVoice)
  const chunksRef = React.useRef<string[]>([])
  const currentChunkIndexRef = React.useRef(0)

  const [synth, setSynth] = React.useState<SpeechSynthesis | null>(null)

  React.useEffect(() => {
    setSynth(window.speechSynthesis ?? null)
  }, [])

  React.useEffect(() => {
    pitchRef.current = pitch
  }, [pitch])

  React.useEffect(() => {
    rateRef.current = rate
  }, [rate])

  React.useEffect(() => {
    volumeRef.current = volume
  }, [volume])

  React.useEffect(() => {
    selectedVoiceRef.current = selectedVoice
  }, [selectedVoice])

  React.useEffect(() => {
    if (!synth) return

    const updateVoices = () => {
      const voices = synth.getVoices()
      setVoices(voices)
      setSelectedVoice((prev) => prev ?? voices[0] ?? null)
    }

    updateVoices()
    synth.addEventListener("voiceschanged", updateVoices)
    return () => synth.removeEventListener("voiceschanged", updateVoices)
  }, [synth])

  const createUtterance = React.useCallback(
    function createUtterance(
      chunkText: string
    ): SpeechSynthesisUtterance | null {
      if (!synth) return null

      const utterance = new SpeechSynthesisUtterance(chunkText)
      utterance.pitch = pitchRef.current
      utterance.rate = rateRef.current
      utterance.volume = volumeRef.current
      utterance.voice = selectedVoiceRef.current

      utterance.onstart = () => {
        setIsSpeaking(true)
        setIsPaused(false)
      }

      utterance.onend = () => {
        const nextIndex = currentChunkIndexRef.current + 1
        if (nextIndex < chunksRef.current.length) {
          currentChunkIndexRef.current = nextIndex
          const nextChunk = chunksRef.current[nextIndex]
          const nextUtterance = createUtterance(nextChunk)
          if (nextUtterance) {
            utteranceRef.current = nextUtterance
            synth.speak(nextUtterance)
          }
        } else {
          setIsSpeaking(false)
          setIsPaused(false)
        }
      }

      utterance.onerror = (event) => {
        console.error(`Speech error: ${event.error}`)
        setIsSpeaking(false)
        setIsPaused(false)
      }

      utterance.onpause = () => {
        setIsSpeaking(false)
        setIsPaused(true)
      }

      utterance.onresume = () => {
        setIsSpeaking(true)
        setIsPaused(false)
      }

      return utterance
    },
    [synth]
  )

  const speak = React.useCallback(() => {
    if (!synth || !text) return

    synth.cancel()
    const chunks = text.match(new RegExp(`.{1,${200}}`, "g")) || []
    chunksRef.current = chunks
    currentChunkIndexRef.current = 0

    if (chunks.length === 0) return

    const utterance = createUtterance(chunks[0] || "")
    if (!utterance) return

    utteranceRef.current = utterance
    synth.speak(utterance)
  }, [text, synth, createUtterance])

  const pause = React.useCallback(() => {
    if (synth?.speaking && utteranceRef.current) {
      synth.pause()
      setIsSpeaking(false)
      setIsPaused(true)
    }
  }, [synth])

  const resume = React.useCallback(() => {
    if (synth?.paused && utteranceRef.current) {
      synth.resume()
      setIsSpeaking(true)
      setIsPaused(false)
    }
  }, [synth])

  const cancel = React.useCallback(() => {
    synth?.cancel()
    setIsSpeaking(false)
    setIsPaused(false)
  }, [synth])

  const setVoice = React.useCallback(
    (name: string) => {
      const voice = voices.find((v) => v.name === name)
      setSelectedVoice(voice || null)
    },
    [voices]
  )

  return {
    speak,
    pause,
    resume,
    cancel,
    voice: selectedVoice?.name,
    setVoice,
    isSpeaking,
    isPaused,
    voices: voices.map((v) => v.name),
    isSupported: !!synth,
  }
}
