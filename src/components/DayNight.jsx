import React, { useEffect, useRef, useState } from 'react'
import './DayNight.css'
import { animate } from 'animejs'

const FULL_MOON = 'M512 256C512 397.385 397.385 512 256 512C114.615 512 0 397.385 0 256C0 114.615 114.615 0 256 0C397.385 0 512 114.615 512 256Z'
const CRESCENT = 'M105.471 288.376C142.064 424.944 322.896 495.148 322.896 495.148C186.329 531.741 45.9543 450.696 9.36119 314.129C-27.2319 177.561 53.8132 37.1872 190.381 0.594131C183.643 2.49652 68.8777 151.809 105.471 288.376Z'

const DayNight = () => {
  const sectionRef = useRef(null)
  const pathRef = useRef(null)
  const [isNight, setIsNight] = useState(false)

  useEffect(() => {
    // 1. 달(해) 모양 및 색상 모핑
    const shapeAnim = animate(pathRef.current, {
      d: isNight ? CRESCENT : FULL_MOON,
      fill: isNight ? '#f8e71c' : '#ff6b35', // 밤: 노란 달, 낮: 주황빛 해
      duration: 1000,
      ease: 'inOutCirc'
    })

    // 2. 배경색 및 글자색 전환
    const bgAnim = animate(sectionRef.current, {
      backgroundColor: isNight ? '#0b1026' : '#87ceeb', // 밤하늘 vs 낮하늘
      color: isNight ? '#ffffff' : '#1a1a1a',
      duration: 1000,
      ease: 'inOutCirc'
    })

    return () => {
      shapeAnim.pause()
      bgAnim.pause()
    }
  }, [isNight])

  return (
    <section ref={sectionRef} className={`day-night ${isNight ? 'night' : ''}`}>
      <h1 onClick={() => setIsNight(!isNight)}>
        {isNight ? 'night' : 'day'}
      </h1>
      <svg className='space' viewBox='0 0 512 512'>
        <path ref={pathRef} d={FULL_MOON} fill='#ff6b35' />
      </svg>
    </section>
  )
}

export default DayNight