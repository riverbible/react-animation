import React, { useEffect, useRef } from 'react'

const DrawIcon = ({ id, d, viewBox, color }) => {
  const pathRef = useRef(null)

  useEffect(() => {
    const len = Math.ceil(pathRef.current.getTotalLength())
    pathRef.current.style.setProperty('--len', len)
  }, [])

  return (
    <svg key={id} className="draw-icon"
      viewBox={viewBox}
      style={{ '--color': color }}>
      <path d={d} ref={pathRef} />
    </svg>
  )
}

export default DrawIcon
