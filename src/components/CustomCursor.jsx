import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [dotPos, setDotPos] = useState({ x: -100, y: -100 })
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    // Detect touch device
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true)
      return
    }

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      setTimeout(() => setDotPos({ x: e.clientX, y: e.clientY }), 0)
      if (!isVisible) setIsVisible(true)
    }

    const onEnter = () => setIsHovering(true)
    const onLeave = () => setIsHovering(false)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseleave', () => setIsVisible(false))
    window.addEventListener('mouseenter', () => setIsVisible(true))

    const addListeners = () => {
      document.querySelectorAll('a, button, [data-hover]').forEach((el) => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    }

    addListeners()
    const observer = new MutationObserver(addListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', onMove)
      observer.disconnect()
    }
  }, [isVisible])

  if (isTouch) return null

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border border-white/25"
        animate={{
          x: pos.x - (isHovering ? 20 : 14),
          y: pos.y - (isHovering ? 20 : 14),
          width: isHovering ? 40 : 28,
          height: isHovering ? 40 : 28,
          opacity: isVisible ? 1 : 0,
          borderColor: isHovering ? 'rgba(79,131,255,0.5)' : 'rgba(255,255,255,0.25)',
          scale: isHovering ? 1 : 1,
        }}
        transition={{
          x: { type: 'spring', stiffness: 180, damping: 24, mass: 0.4 },
          y: { type: 'spring', stiffness: 180, damping: 24, mass: 0.4 },
          width: { duration: 0.2 },
          height: { duration: 0.2 },
          borderColor: { duration: 0.2 },
          opacity: { duration: 0.2 },
        }}
      />

      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 w-1 h-1 rounded-full bg-white pointer-events-none z-[9999]"
        animate={{
          x: dotPos.x - 2,
          y: dotPos.y - 2,
          opacity: isVisible ? 1 : 0,
          scale: isHovering ? 0 : 1,
        }}
        transition={{
          x: { type: 'spring', stiffness: 800, damping: 35, mass: 0.1 },
          y: { type: 'spring', stiffness: 800, damping: 35, mass: 0.1 },
          scale: { duration: 0.15 },
          opacity: { duration: 0.2 },
        }}
      />
    </>
  )
}