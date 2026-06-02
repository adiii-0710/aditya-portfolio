import { useEffect, useState } from 'react'

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
    }, 40)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-[100]">
      <div className="absolute inset-0 pointer-events-none opacity-30" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '72px 72px' }} />
      <div className="relative z-10 flex flex-col items-center gap-10">
        <div className="relative">
          <div className="absolute -inset-3 rounded-2xl border border-white/8" />
          <div className="w-20 h-20 border border-white/15 rounded-xl flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
            <span className="font-syne font-bold text-2xl text-white relative z-10 tracking-tight">AK</span>
          </div>
        </div>
        <div className="text-center">
          <p className="font-syne font-bold text-white text-base tracking-wide">Aditya Khare</p>
          <p className="font-mono text-white/20 text-xs tracking-widest uppercase mt-1">Portfolio</p>
        </div>
        <div className="flex flex-col items-center gap-3">
          <div className="w-40 h-px bg-white/8 overflow-hidden rounded-full">
            <div className="h-full bg-white/60 rounded-full transition-all duration-100" style={{ width: `${progress}%` }} />
          </div>
          <span className="font-mono text-white/20 text-xs">{progress}%</span>
        </div>
      </div>
    </div>
  )
}
