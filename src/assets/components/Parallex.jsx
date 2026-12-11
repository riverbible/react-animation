import React, { useEffect, useRef, useState } from 'react'
import './Parallex.css'

const Parallex = () => {
  const sectionRef = useRef(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const top = sectionRef.current.getBoundingClientRect().top
      setOffset(-top)
    }
    onScroll()
    window.addEventListener('scroll', onScroll)

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className='parallax' ref={sectionRef}>
      <div className="layer sun"
        style={{ transform: `translateY(${offset * 0.5}px)` }}></div>
      <div className="layer hill"
        style={{ transform: `translateY(${offset * 0.2}px)` }}></div>
      <div className="layer title"
        style={{ transform: `translateY(${offset * -0.3}px)` }}>Parallex</div>
    </section>
  )
}

export default Parallex
