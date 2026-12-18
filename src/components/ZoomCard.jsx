import React, { useRef } from 'react'
import './ZoomCard.css'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
const ZoomCard = () => {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      gsap.fromTo('.zoom-card', {
        scale: 0.35,
        borderRadius: 40
      }, {
        scale: 1,
        borderRadius: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=100%',
          scrub: true,
          pin: true
        }
      })
    }, {
    scope: sectionRef
  }
  )


  return (
    <section className='zoom' ref={sectionRef}>
      <div className="zoom-card">
        <h2>Hello , Lenis</h2>
      </div>
    </section>
  )
}

export default ZoomCard