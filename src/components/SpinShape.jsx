import { Canvas, useFrame } from "@react-three/fiber"
import { useRef, useEffect, useState } from "react"
import { MeshDistortMaterial } from "@react-three/drei"

const COLORS = ['#ff6b6b', '#4dabf7', '#51cf66', '#fcc419']

const SHAPES = [
  <torusKnotGeometry args={[1, 0.35, 128, 32]} />, // 꼬인 고리
  <sphereGeometry args={[1.5, 64, 64]} />, // 공: 반지름, 조각 수
  <boxGeometry args={[2, 2, 2, 32, 32, 32]} />, // 상자: 가로, 세로, 깊이, 조각 수 (조각이 있어야 말랑하게 휘어짐)
  <torusGeometry args={[1.2, 0.5, 32, 64]} />, // 도넛: 반지름, 두께, 조각 수
]

function Shape() {
  const meshRef = useRef(null)
  const materialRef = useRef(null)
  const jelly = useRef({ size: 1, speed: 0 })
  const bigRef = useRef(1)
  const [index, setIndex] = useState(0)
  const [hover, setHover] = useState(false)

  useFrame((state, delta) => {

    const mesh = meshRef.current
    mesh.rotation.x += delta * 0.4
    mesh.rotation.y += delta * 0.6

    const j = jelly.current
    const time = Math.min(delta, 0.03)
    j.speed += ((1 - j.size) * 150 - j.speed * 3) * time
    j.size = Math.max(j.size + j.speed * time, 0.2)

    const target = hover ? 1.2 : 1
    bigRef.current += (target - bigRef.current) * 0.1
    const big = bigRef.current

    const wide = 1 + (1 - j.size) * 0.5
    mesh.scale.set(big * wide, big * j.size, big * wide)
    materialRef.current.distort = Math.abs(1 - j.size)
  })

  const handleClick = () => {
    jelly.current.speed = -10
    setTimeout(() => setIndex((prev) => prev + 1), 130)
  }

  return (
    <mesh
      ref={meshRef}
      onClick={handleClick}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
    >
      {SHAPES[index % SHAPES.length]}
      <MeshDistortMaterial
        ref={materialRef}
        color={COLORS[index % COLORS.length]}
        roughness={0.3}
        speed={5}
      />
    </mesh>
  )
}

const SpinShape = () => {
  return (
    <section className="spin">
      <Canvas camera={{ position: [0, 0, 6] }}>
        <ambientLight intensity={1} />
        <directionalLight position={[3, 4, 5]} intensity={3} />
        <Shape />
      </Canvas>
    </section>
  )
}

export default SpinShape