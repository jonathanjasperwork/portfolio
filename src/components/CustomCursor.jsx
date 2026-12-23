
import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setVisible(true)
    }

    const hideCursor = () => setVisible(false)
    const showCursor = () => setVisible(true)

    window.addEventListener('mousemove', moveCursor)
    document.addEventListener('mouseleave', hideCursor)
    document.addEventListener('mouseenter', showCursor)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseleave', hideCursor)
      document.removeEventListener('mouseenter', showCursor)
    }
  }, [])

  return (
    <div
      className={`custom-cursor ${visible ? 'is-visible' : ''}`}
      style={{
        left: position.x,
        top: position.y,
      }}
    >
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
