import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [dotPos, setDotPos] = useState({ x: -100, y: -100 })
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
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
      <div className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border transition-all duration-75" style={{ left: `${pos.x - (isHovering ? 20 : 14)}px`, top: `${pos.y - (isHovering ? 20 : 14)}px`, width: isHovering ? 40 : 28, height: isHovering ? 40 : 28, opacity: isVisible ? 1 : 0, borderColor: isHovering ? 'rgba(79,131,255,0.5)' : 'rgba(255,255,255,0.25)' }} />
      <div className="fixed top-0 left-0 w-1 h-1 rounded-full bg-white pointer-events-none z-[9999] transition-all duration-75" style={{ left: `${dotPos.x - 2}px`, top: `${dotPos.y - 2}px`, opacity: isVisible ? 1 : 0, scale: isHovering ? 0 : 1 }} />
    </>
  )
}
