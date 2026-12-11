import React, { useEffect, useRef, useState } from 'react'
import './FadeUp.css'

const SKILLS = ['html', 'javascript', 'react', 'css', 'springboot', 'typescript']

const FadeUpBox = ({ children, delay = 0 }) => {
  const boxRef = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true)
          observer.disconnect()
        }
      }, { threshold: 0.3 }
    )
    observer.observe(boxRef.current)

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={boxRef}
      className={show ? 'fade-box show' : 'fade-box'}
      style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  )
}

const FadeUp = () => {
  return (
    <section className='fade-up'>
      {SKILLS.map((skill, i) => (
        <FadeUpBox key={i} delay={i * 0.2}>
          {skill}
        </FadeUpBox>
      ))}
    </section>
  )
}

export default FadeUp
