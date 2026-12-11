import React, { useEffect, useRef } from 'react'
import './TagRain.css'
import Matter from 'matter-js';

const { Engine, Render, Runner, Bodies, Composite, Mouse, MouseConstraint } = Matter
const WIDTH = 600;
const HEIGHT = 400;
const colors = ['#ff6b6b', '#4dabf7', '#51cf66', '#fcc419', '#845ef7'];
const TAGS = ['html','javascript','react','css','springboot','typescript','Gsap','Git','Figma']

const TagRain = () => {
  const sceneRef = useRef(null);

  useEffect(() => {
    const engine = Engine.create()
    const render = Render.create({
      element: sceneRef.current,
      engine,
      options: {
        width: WIDTH,
        height: HEIGHT,
        wireframes: false,
        background: '#f8f9fa'
      }
    })
    const runner = Runner.create()

    const ground = Bodies.rectangle(WIDTH / 2, HEIGHT + 25, WIDTH, 50, { isStatic: true })
    const left = Bodies.rectangle(-25, HEIGHT / 2, 50, HEIGHT, { isStatic: true })
    const right = Bodies.rectangle(WIDTH + 2, HEIGHT / 2, 50, HEIGHT, { isStatic: true })

    const boxes = Array.from({ length: 50 }, (_, i) =>
      Bodies.rectangle(80 + Math.random() * (WIDTH - 160), -60 * i, 90, 36, {
        chamfer: { radius: 10 },
        restitution: 0.4,
        render: { fillStyle: colors[i % colors.length] }
      })
    )

    const mouse = Mouse.create(render.canvas)
    mouse.element.removeEventListener('wheel', mouse.mousewheel)

    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    })

    Composite.add(engine.world, [ground, left, right, ...boxes, mouseConstraint])

    Render.run(render)
    Runner.run(runner, engine)
    return () => {
      Render.stop(render)
      Runner.stop(runner)
      render.canvas.remove()
    }
  }, [])

  return (
    <section className='tag-rain'>
      <h2>Matter js 떨어져서 쌓이기</h2>
      <div ref={sceneRef} className='scene'></div>
    </section>
  )
}

export default TagRain
