import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { useReducedMotion } from '../hooks.js'

function Orb({ reduced }) {
  const shell = useRef()
  const core = useRef()
  const rings = useRef()

  useFrame((state, dt) => {
    if (reduced) return
    const t = state.clock.elapsedTime
    shell.current.rotation.y += dt * 0.3
    shell.current.rotation.x += dt * 0.12
    rings.current.rotation.z += dt * 0.5
    rings.current.rotation.y = Math.sin(t * 0.4) * 0.6
    const s = 1 + Math.sin(t * 2.4) * 0.08
    core.current.scale.setScalar(s)
  })

  return (
    <Float speed={reduced ? 0 : 1.6} floatIntensity={reduced ? 0 : 0.8}>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.55} toneMapped={false} />
      </mesh>
      <mesh ref={core}>
        <sphereGeometry args={[0.55, 48, 48]} />
        <meshStandardMaterial color="#7cffcb" emissive="#7cffcb" emissiveIntensity={1.4} roughness={0.2} />
      </mesh>
      <group ref={rings}>
        <mesh rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[1.0, 0.012, 8, 96]} />
          <meshBasicMaterial color="#ff7a59" toneMapped={false} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2.6, 0]}>
          <torusGeometry args={[1.15, 0.01, 8, 96]} />
          <meshBasicMaterial color="#c4b5fd" toneMapped={false} />
        </mesh>
      </group>
    </Float>
  )
}

export default function SignalOrb() {
  const reduced = useReducedMotion()
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.4], fov: 45 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.6} />
      <pointLight position={[2, 2, 3]} intensity={10} color="#7cffcb" />
      <Orb reduced={reduced} />
    </Canvas>
  )
}
