import React from 'react'
import './DrawIcons.css'
import DrawIcon from './DrawIcon'
import { icons } from '../data/icons'

const DrawIcons = () => {
  return (
    <section className='draw-icons'>
      {icons.map((icon,i) => (
        <DrawIcon key={i}
          id={icon.id}
          d={icon.d}
          viewBox={icon.viewBox}
          color={icon.color} />
      ))}
    </section>
  )
}

export default DrawIcons
