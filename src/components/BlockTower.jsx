import './BlockTower.css'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { CuboidCollider, Physics, RigidBody } from '@react-three/rapier'
import { useEffect, useRef, useState } from 'react'
const FLOORS = 10
const TOTAL = FLOORS * 3
const COLORS = ['#ff6b6b', '#ff922b', '#fcc419', '#51cf66', '#22b8cf', '#4dabf7', '#845ef7'] // 층마다 다른 색

function Block({ i }) {
  const bodyRef = useRef(null)
  const floor = Math.floor(i / 3)
  const slot = (i % 3) - 1
  const turned = floor % 2 === 1

  const handleClick = (e) => {
    if (e.delta > 5) return
    e.stopPropagation()
    const { x, z } = e.ray.direction
    bodyRef.current.applyImpulse({ x: x * 70, y: 15, z: z * 70 }, true)
  }

  return (
    <RigidBody
      ref={bodyRef}
      position={[turned ? 0 : slot, floor * 0.6 + 3, turned ? slot : 0]}
      rotation={[0, turned ? Math.PI / 2 : 0, 0]}
      friction={0.9}
    >
      <mesh castShadow receiveShadow onClick={handleClick}>
        <boxGeometry args={[0.96, 0.58, 2.96]} />
        <meshStandardMaterial color={COLORS[floor % COLORS.length]} roughness={0.5} />
      </mesh>
    </RigidBody>
  )
}

const BlockTower = () => {
  const [count, setCount] = useState(0)
  const sectionRef = useRef(null)
  const [start, setStart] = useState(false)
  const [round, setRount] = useState(0)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStart(true)
      }, { threshold: 0.4 }
    )
    io.observe(sectionRef.current)
    return () => io.disconnect()
  })

  useEffect(() => {
    if (count >= TOTAL) return
    const timer = setTimeout(() => setCount(count + 1), 120)

    return () => clearInterval(timer)
  }, [count])


  const rebuild = () => {
    setCount(0)
    setRount(round + 1)
  }

  return (
    <section className="tower" ref={sectionRef}>
      <Canvas shadows="percentage" camera={{ position: [10.5, 7, 13], fov: 40 }}>
        <ambientLight intensity={1.2} />
        <directionalLight
          position={[6, 12, 4]}
          intensity={3}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
        />

        <Physics>
          {Array.from({ length: count }, (_, i) => (

            <Block key={`${round}-${i}`} i={i} />
          ))}
          <CuboidCollider args={[30, 0.5, 30]} position={[0, -0.5, 0]} />
        </Physics>
        <mesh rotation-x={-Math.PI / 2} receiveShadow>
          <planeGeometry args={[60, 60]} />
          <shadowMaterial opacity={0.25} />
        </mesh>

        <OrbitControls
          target={[0, 2.8, 0]}
          autoRotate
          autoRotateSpeed={0.8}
          enableZoom={false}
          enablePan={false}
          minPolarAngle={0.6}
          maxPolarAngle={1.45}
        />
      </Canvas>
      <h2>블록을 클릭해 보세요</h2>
      <button type='button' onClick={rebuild}>다시 쌓기</button>
    </section>
  )
}

export default BlockTower