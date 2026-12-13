import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import Avatar from './Avatar.jsx'
import { useIsMobile, useReducedMotion } from '../hooks.js'

export default function AvatarCanvas() {
  const reduced = useReducedMotion()
  const mobile = useIsMobile()

  return (
    <Canvas
      className="avatar-canvas"
      dpr={[1, 2]}
      camera={{ position: [0, 0.05, mobile ? 4.3 : 3.9], fov: 32 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <Avatar reduced={reduced} />

        <Sparkles count={reduced ? 0 : 40} scale={[3.6, 3, 2]} position={[0, 0.2, -0.6]} size={2} speed={0.3} color="#7cffcb" opacity={0.6} />
      </Suspense>
    </Canvas>
  )
}
