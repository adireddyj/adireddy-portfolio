import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, OrbitControls, Sparkles } from '@react-three/drei'
import Avatar from './Avatar.jsx'
import { useIsMobile, useReducedMotion } from '../hooks.js'

export default function AvatarCanvas() {
  const reduced = useReducedMotion()
  const mobile = useIsMobile()

  return (
    <Canvas
      className="avatar-canvas"
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.1, mobile ? 6.8 : 5.9], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.55} />
        <hemisphereLight args={['#bfe9ff', '#0b1020', 0.6]} />
        <directionalLight position={[3, 5, 4]} intensity={1.5} castShadow shadow-mapSize={[1024, 1024]} />
        <pointLight position={[-3, 1, 2]} intensity={14} color="#7cffcb" distance={10} />
        <pointLight position={[3, -1, 2]} intensity={10} color="#ff7a59" distance={10} />

        <Avatar reduced={reduced} />

        <Sparkles count={reduced ? 0 : 70} scale={[6, 4.5, 4]} size={2.4} speed={0.35} color="#7cffcb" opacity={0.7} />
        <ContactShadows position={[0, -1.73, 0]} opacity={0.45} scale={6} blur={2.6} far={3} color="#000" />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2.7}
          maxPolarAngle={Math.PI / 1.85}
          rotateSpeed={0.6}
        />
      </Suspense>
    </Canvas>
  )
}
