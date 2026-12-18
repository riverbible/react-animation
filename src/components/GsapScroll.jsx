import React, { useRef } from 'react'
import './GsapScroll.css'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

gsap.registerPlugin(useGSAP, ScrollTrigger);

const GsapScroll = () => {
  const sectionRef = useRef(null)

  useGSAP(() => {
    gsap.from('.panel', {
      x: -200,
      stagger:0.3,
      opacity:0,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
        end: 'bottom 80%',
        scrub: true
      }
    })
  },{scope:sectionRef})

  return (
    <section className='gsap-scroll' ref={sectionRef}>
      <div className="panel">01 기획</div>
      <div className="panel">02 디자인</div>
      <div className="panel">03 개발</div>
    </section>
  )
}

export default GsapScroll
