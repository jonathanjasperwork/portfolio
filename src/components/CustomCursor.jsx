import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor || !window.matchMedia('(pointer: fine)').matches) return

    let frameId = 0
    let x = -100
    let y = -100

    const moveCursor = (event) => {
      x = event.clientX
      y = event.clientY

      // Coalesce high-frequency pointer events into one visual update per frame.
      if (frameId) return
      frameId = window.requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`
        cursor.classList.add('is-visible')
        frameId = 0
      })
    }

    const hideCursor = () => cursor.classList.remove('is-visible')

    window.addEventListener('pointermove', moveCursor, { passive: true })
    document.addEventListener('mouseleave', hideCursor)

    return () => {
      window.removeEventListener('pointermove', moveCursor)
      document.removeEventListener('mouseleave', hideCursor)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <div className="scope-ring">
        <span className="scope-top" />
        <span className="scope-bottom" />
        <span className="scope-left" />
        <span className="scope-right" />
        <span className="scope-center" />
      </div>
    </div>
  )
}
