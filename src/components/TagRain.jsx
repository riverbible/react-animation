import React, { useEffect, useRef } from 'react'
import './TagRain.css'
import Matter from 'matter-js'

const { Engine, Render, Runner, Bodies, Composite, Mouse, MouseConstraint, Events } = Matter
const WIDTH = 1000
const HEIGHT = 500
const colors = ['#ff6b6b', '#4dabf7', '#51cf66', '#fcc419', '#845ef7']
const TAGS = ['html', 'javascript', 'react', 'css', 'springboot', 'typescript', 'Gsap', 'Git', 'Figma']

const TagRain = () => {

  const sceneRef = useRef()

  useEffect(() => {

    const engine = Engine.create()
    const render = Render.create({
      element: sceneRef.current,
      engine,
      options: {
        width: WIDTH,
        height: HEIGHT,
        wireframes: false,
        background: '#e1e1e1'
      }
    })
    const runner = Runner.create()

    const ground = Bodies.rectangle(WIDTH / 2, HEIGHT + 25, WIDTH, 50, { isStatic: true })
    const left = Bodies.rectangle(-25, HEIGHT / 2, 50, HEIGHT, { isStatic: true })
    const right = Bodies.rectangle(WIDTH + 25, HEIGHT / 2, 50, HEIGHT, { isStatic: true })

    const boxes = Array.from({ length: 100 }, (_, i) =>
      // Bodies.rectangle(x, y, 너비, 높이, 옵션)
      Bodies.rectangle(
        100 + Math.random() * (WIDTH - 200),   // x: 100~900 무작위
        -60 * i,                               // y
        TAGS.length * 11 + 10,                  // 너비: 글자 길이에 맞춤
        36,                                    // 높이 
        {
          chamfer: { radius: 16 },
          label: TAGS[i % TAGS.length],
          restitution: .4,
          render: {
            fillStyle: '#ffffffb3',
            strokeStyle: colors[i % colors.length],
            lineWidth: 1

          }
          // render:{fillStyle:colors[i%colors.length]}
        })
    )


    const mouse = Mouse.create(render.canvas)
    mouse.element.removeEventListener('wheel', mouse.mousewheel)

    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.1,
        render: { visible: false }
      }
    })

    Composite.add(engine.world, [ground, left, right, ...boxes, mouseConstraint])

    Events.on(render, 'afterRender', () => {
      const ctx = render.context
      ctx.font = 'bold 16px Pretendard, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      boxes.forEach((box, i) => {
        ctx.save()
        ctx.fillStyle = colors[i % colors.length]
        ctx.translate(box.position.x, box.position.y)
        ctx.rotate(box.angle)
        ctx.fillText(box.label, 0, 0)
        ctx.restore()
      })

    })

    Render.run(render)
    Runner.run(runner, engine)



    return () => {
      Render.stop(render)
      Runner.stop(runner)
      Composite.clear(engine.world, false)
      Engine.clear(engine)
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