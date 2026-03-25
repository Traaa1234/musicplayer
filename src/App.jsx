import { useEffect, useRef, useState } from 'react'

const tracks = [
  {
    id: 1,
    title: 'Midnight Drive',
    artist: 'Nova Echo',
    duration: '3:14',
    cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=900&q=80',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: 2,
    title: 'Neon Skies',
    artist: 'Skyline Waves',
    duration: '4:01',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=900&q=80',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: 3,
    title: 'Ocean Pulse',
    artist: 'Lunar Coast',
    duration: '3:39',
    cover: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
]

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

function App() {
  const audioRef = useRef(null)
  const [currentTrack, setCurrentTrack] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)

  useEffect(() => {
    if (!audioRef.current) return
    audioRef.current.volume = volume
  }, [volume])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.load()
    setProgress(0)

    if (!isPlaying) return

    audio.play().catch(() => {
      setIsPlaying(false)
    })
  }, [currentTrack, isPlaying])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false))
    }
  }

  const playTrack = (index) => {
    setCurrentTrack(index)
    setIsPlaying(true)
  }

  const playNext = () => {
    setCurrentTrack((prev) => (prev + 1) % tracks.length)
    setIsPlaying(true)
  }

  const playPrev = () => {
    setCurrentTrack((prev) => (prev - 1 + tracks.length) % tracks.length)
    setIsPlaying(true)
  }

  const onTimeUpdate = () => {
    const audio = audioRef.current
    if (!audio) return
    setProgress(audio.currentTime)
  }

  const onLoadedMetadata = () => {
    const audio = audioRef.current
    if (!audio) return
    setDuration(audio.duration || 0)
  }

  const onSeek = (event) => {
    const newTime = Number(event.target.value)
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = newTime
    setProgress(newTime)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100 px-5 py-10">
      <div className="mx-auto grid max-w-6xl gap-7 lg:grid-cols-[1.2fr_1fr]">
        <section className="rounded-3xl border border-white/10 bg-slate-900/40 p-6 shadow-2xl backdrop-blur">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Now Playing</p>
          <img
            src={tracks[currentTrack].cover}
            alt={tracks[currentTrack].title}
            className="mt-4 h-72 w-full rounded-2xl object-cover md:h-96"
          />
          <h1 className="mt-5 text-3xl font-bold">{tracks[currentTrack].title}</h1>
          <p className="text-slate-300">{tracks[currentTrack].artist}</p>

          <div className="mt-6">
            <input
              type="range"
              min="0"
              max={duration || 0}
              step="0.1"
              value={progress}
              onChange={onSeek}
              className="w-full accent-cyan-400"
            />
            <div className="mt-1 flex justify-between text-sm text-slate-300">
              <span>{formatTime(progress)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={playPrev}
              className="rounded-xl border border-white/20 px-4 py-2 text-sm font-semibold hover:bg-white/10"
            >
              Prev
            </button>
            <button
              onClick={togglePlay}
              className="rounded-xl bg-cyan-400 px-6 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
            >
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button
              onClick={playNext}
              className="rounded-xl border border-white/20 px-4 py-2 text-sm font-semibold hover:bg-white/10"
            >
              Next
            </button>
            <div className="ml-auto flex items-center gap-2 text-sm text-slate-300">
              <span>Vol</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(event) => setVolume(Number(event.target.value))}
                className="w-28 accent-cyan-400"
              />
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/40 p-6 shadow-2xl backdrop-blur">
          <h2 className="text-xl font-bold">Playlist</h2>
          <p className="text-sm text-slate-300">Pick a song and enjoy the vibe.</p>

          <div className="mt-5 space-y-3">
            {tracks.map((track, index) => {
              const active = index === currentTrack
              return (
                <button
                  key={track.id}
                  onClick={() => playTrack(index)}
                  className={`w-full rounded-2xl border p-3 text-left transition ${
                    active
                      ? 'border-cyan-300 bg-cyan-300/10'
                      : 'border-white/10 bg-slate-800/60 hover:bg-slate-700/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img src={track.cover} alt={track.title} className="h-14 w-14 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{track.title}</p>
                      <p className="truncate text-sm text-slate-300">{track.artist}</p>
                    </div>
                    <span className="ml-auto text-sm text-slate-300">{track.duration}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      </div>

      <audio
        ref={audioRef}
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onEnded={playNext}
      >
        <source src={tracks[currentTrack].src} type="audio/mpeg" />
      </audio>
    </main>
  )
}

export default App
