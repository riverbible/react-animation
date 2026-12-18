import React, { useRef } from 'react'
import './SlideText.css'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const SlideText = () => {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      gsap.to('.slide-text', {
        ease: "noen",
        xPercent: -70,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: "+=150%",
          scrub: true,
          pin: true
        }
      })
    },
    { scope: sectionRef }
  )

  return (
    <section className='slide' ref={sectionRef}>
      <h2 className='slide-text'>
        SMOOTH / SCROLL / WITH / LENIS / GSAP
      </h2>
    </section>
  )
}

export default SlideText
