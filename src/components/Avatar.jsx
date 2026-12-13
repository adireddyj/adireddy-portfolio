import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Billboard, Float, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { orbitTech } from '../data.js'

const COLORS = {
  shell: '#e9eef7',
  shellShade: '#c9d3e6',
  visor: '#0a0f1f',
  mint: '#7cffcb',
  sky: '#38bdf8',
  coral: '#ff7a59',
}

const lerp = THREE.MathUtils.lerp

/** Draws a rounded "chip" label onto a canvas and returns it as a texture (no font files needed). */
function makeChipTexture(label, color) {
  const w = 512
  const h = 160
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  const r = 70
  ctx.beginPath()
  ctx.moveTo(r, 8)
  ctx.lineTo(w - r, 8)
  ctx.quadraticCurveTo(w - 8, 8, w - 8, h / 2)
  ctx.quadraticCurveTo(w - 8, h - 8, w - r, h - 8)
  ctx.lineTo(r, h - 8)
  ctx.quadraticCurveTo(8, h - 8, 8, h / 2)
  ctx.quadraticCurveTo(8, 8, r, 8)
  ctx.closePath()
  ctx.fillStyle = 'rgba(8, 12, 26, 0.88)'
  ctx.fill()
  ctx.lineWidth = 6
  ctx.strokeStyle = color
  ctx.stroke()
  // status dot
  ctx.beginPath()
  ctx.arc(70, h / 2, 14, 0, Math.PI * 2)
  ctx.fillStyle = color
  ctx.fill()
  ctx.font = '600 64px "Space Grotesk", "Segoe UI", system-ui, sans-serif'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#f4f7ff'
  ctx.fillText(label, 104, h / 2 + 3)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function OrbitChips({ reduced }) {
  const ring = useRef()
  const chips = useMemo(
    () => orbitTech.map((t) => ({ ...t, texture: makeChipTexture(t.label, t.color) })),
    [],
  )
  const radius = 1.38

  useFrame((_, dt) => {
    if (!reduced && ring.current) ring.current.rotation.y += dt * 0.25
  })

  return (
    <group ref={ring} position={[0, -0.35, 0]} rotation={[0.18, 0, 0.08]}>
      {chips.map((chip, i) => {
        const a = (i / chips.length) * Math.PI * 2
        const y = Math.sin(a * 2) * 0.18
        return (
          <Billboard key={chip.label} position={[Math.cos(a) * radius, y, Math.sin(a) * radius]}>
            <mesh>
              <planeGeometry args={[0.56, 0.175]} />
              <meshBasicMaterial map={chip.texture} transparent depthWrite={false} toneMapped={false} />
            </mesh>
          </Billboard>
        )
      })}
      {/* faint orbit path */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.004, 8, 160]} />
        <meshBasicMaterial color={COLORS.sky} transparent opacity={0.35} toneMapped={false} />
      </mesh>
    </group>
  )
}

function Arm({ side, armRef }) {
  return (
    <group ref={armRef} position={[side * 0.56, -0.66, 0]}>
      {/* shoulder joint */}
      <mesh>
        <sphereGeometry args={[0.13, 24, 24]} />
        <meshStandardMaterial color={COLORS.shellShade} roughness={0.35} metalness={0.25} />
      </mesh>
      <mesh position={[0, -0.3, 0]}>
        <capsuleGeometry args={[0.1, 0.38, 8, 16]} />
        <meshStandardMaterial color={COLORS.shell} roughness={0.3} metalness={0.15} />
      </mesh>
      {/* hand */}
      <mesh position={[0, -0.62, 0]}>
        <sphereGeometry args={[0.13, 24, 24]} />
        <meshStandardMaterial color={COLORS.sky} emissive={COLORS.sky} emissiveIntensity={0.35} roughness={0.25} metalness={0.4} />
      </mesh>
    </group>
  )
}

/**
 * "DevBot" — a procedural 3D avatar built only from primitives.
 * Follows the cursor, blinks, waves, glows on hover and does a flip when clicked.
 */
export default function Avatar({ reduced = false }) {
  const root = useRef()
  const head = useRef()
  const eyes = useRef()
  const armR = useRef()
  const armL = useRef()
  const antennaTip = useRef()
  const chestRing = useRef()
  const hoverRing = useRef()
  const eyeMat = useRef()
  const spin = useRef(0)
  const [hovered, setHovered] = useState(false)

  const mint = useMemo(() => new THREE.Color(COLORS.mint), [])
  const coral = useMemo(() => new THREE.Color(COLORS.coral), [])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const { x, y } = state.pointer

    // Head & eyes follow the cursor
    if (head.current) {
      head.current.rotation.y = lerp(head.current.rotation.y, x * 0.55, 0.08)
      head.current.rotation.x = lerp(head.current.rotation.x, -y * 0.28, 0.08)
    }
    if (eyes.current) {
      eyes.current.position.x = lerp(eyes.current.position.x, x * 0.05, 0.12)
      eyes.current.position.y = lerp(eyes.current.position.y, 0.02 + y * 0.035, 0.12)
      // blink roughly every 3.6s (double-blink every other time)
      const cycle = t % 7.2
      const closed = cycle < 0.12 || (cycle > 3.6 && cycle < 3.72) || (cycle > 3.86 && cycle < 3.98)
      eyes.current.scale.y = lerp(eyes.current.scale.y, closed ? 0.08 : 1, 0.55)
    }
    if (eyeMat.current) {
      eyeMat.current.color.lerp(hovered ? coral : mint, 0.12)
    }

    // Wave: raise the right arm for ~2.6s every 6s
    if (armR.current && armL.current) {
      const waving = !reduced && t % 6 < 2.6
      const targetZ = waving ? 2.55 + Math.sin(t * 9) * 0.32 : 0.12 + Math.sin(t * 1.4) * 0.04
      armR.current.rotation.z = lerp(armR.current.rotation.z, targetZ, 0.12)
      armL.current.rotation.z = lerp(armL.current.rotation.z, -0.12 - Math.sin(t * 1.4) * 0.04, 0.1)
    }

    // Antenna pulse & chest ring
    if (antennaTip.current) {
      const s = 1 + Math.sin(t * 4) * 0.18
      antennaTip.current.scale.setScalar(s)
    }
    if (chestRing.current) {
      chestRing.current.rotation.z += dt * 1.6
      chestRing.current.material.opacity = 0.65 + Math.sin(t * 3) * 0.3
    }
    if (hoverRing.current) {
      hoverRing.current.rotation.z -= dt * 0.9
      const s = 1 + Math.sin(t * 2.2) * 0.06
      hoverRing.current.scale.set(s, s, s)
    }

    // Click → backflip
    if (root.current) {
      if (spin.current > 0) {
        const step = Math.min(spin.current, dt * 9)
        root.current.rotation.x -= step
        spin.current -= step
      } else {
        root.current.rotation.x = lerp(root.current.rotation.x % (Math.PI * 2), 0, 0.1)
      }
    }
  })

  const onClick = (e) => {
    e.stopPropagation()
    if (spin.current <= 0) spin.current = Math.PI * 2
  }

  return (
    <group position={[0, 0.2, 0]}>
      <Float speed={reduced ? 0 : 2} rotationIntensity={0.15} floatIntensity={reduced ? 0 : 0.7}>
        <group
          ref={root}
          onClick={onClick}
          onPointerOver={(e) => {
            e.stopPropagation()
            setHovered(true)
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            setHovered(false)
            document.body.style.cursor = ''
          }}
        >
          {/* ---------- HEAD ---------- */}
          <group ref={head} position={[0, 0.18, 0]}>
            <mesh scale={[1, 0.9, 0.95]} castShadow>
              <sphereGeometry args={[0.56, 48, 48]} />
              <meshStandardMaterial color={COLORS.shell} roughness={0.28} metalness={0.12} />
            </mesh>
            {/* visor */}
            <RoundedBox args={[0.82, 0.44, 0.3]} radius={0.15} smoothness={6} position={[0, 0, 0.42]}>
              <meshPhysicalMaterial color={COLORS.visor} roughness={0.08} metalness={0.7} clearcoat={1} clearcoatRoughness={0.05} />
            </RoundedBox>
            {/* eyes + smile */}
            <group ref={eyes} position={[0, 0.02, 0.6]}>
              <mesh position={[-0.16, 0.02, 0]}>
                <capsuleGeometry args={[0.045, 0.07, 6, 16]} />
                <meshBasicMaterial ref={eyeMat} color={COLORS.mint} toneMapped={false} />
              </mesh>
              <mesh position={[0.16, 0.02, 0]}>
                <capsuleGeometry args={[0.045, 0.07, 6, 16]} />
                <meshBasicMaterial color={COLORS.mint} toneMapped={false} />
              </mesh>
            </group>
            <mesh position={[0, -0.11, 0.6]} rotation={[0, 0, Math.PI]}>
              <torusGeometry args={[0.07, 0.012, 8, 24, Math.PI]} />
              <meshBasicMaterial color={COLORS.mint} toneMapped={false} />
            </mesh>
            {/* ears */}
            {[-1, 1].map((s) => (
              <group key={s} position={[s * 0.55, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <mesh>
                  <cylinderGeometry args={[0.13, 0.13, 0.09, 32]} />
                  <meshStandardMaterial color={COLORS.sky} emissive={COLORS.sky} emissiveIntensity={0.3} metalness={0.5} roughness={0.25} />
                </mesh>
                <mesh position={[0, s * 0.05, 0]}>
                  <torusGeometry args={[0.1, 0.012, 8, 32]} />
                  <meshBasicMaterial color={COLORS.mint} toneMapped={false} />
                </mesh>
              </group>
            ))}
            {/* antenna */}
            <mesh position={[0, 0.58, 0]}>
              <cylinderGeometry args={[0.015, 0.02, 0.22, 12]} />
              <meshStandardMaterial color={COLORS.shellShade} metalness={0.6} roughness={0.3} />
            </mesh>
            <mesh ref={antennaTip} position={[0, 0.72, 0]}>
              <sphereGeometry args={[0.06, 24, 24]} />
              <meshBasicMaterial color={COLORS.coral} toneMapped={false} />
            </mesh>
          </group>

          {/* ---------- NECK & BODY ---------- */}
          <mesh position={[0, -0.38, 0]}>
            <cylinderGeometry args={[0.13, 0.16, 0.16, 24]} />
            <meshStandardMaterial color={COLORS.shellShade} metalness={0.5} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.92, 0]} castShadow>
            <capsuleGeometry args={[0.43, 0.42, 12, 32]} />
            <meshStandardMaterial color={COLORS.shell} roughness={0.3} metalness={0.12} />
          </mesh>
          {/* chest screen */}
          <RoundedBox args={[0.46, 0.32, 0.08]} radius={0.06} smoothness={4} position={[0, -0.82, 0.4]}>
            <meshPhysicalMaterial color={COLORS.visor} roughness={0.1} metalness={0.6} clearcoat={1} />
          </RoundedBox>
          <mesh ref={chestRing} position={[0, -0.82, 0.445]}>
            <torusGeometry args={[0.085, 0.014, 8, 40, Math.PI * 1.6]} />
            <meshBasicMaterial color={COLORS.mint} transparent opacity={0.9} toneMapped={false} />
          </mesh>
          <mesh position={[0, -0.82, 0.445]}>
            <circleGeometry args={[0.03, 24]} />
            <meshBasicMaterial color={COLORS.coral} toneMapped={false} />
          </mesh>
          {/* belt */}
          <mesh position={[0, -1.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.43, 0.035, 12, 48]} />
            <meshStandardMaterial color={COLORS.sky} emissive={COLORS.sky} emissiveIntensity={0.4} metalness={0.6} roughness={0.25} />
          </mesh>

          <Arm side={1} armRef={armR} />
          <Arm side={-1} armRef={armL} />

          {/* hover thruster */}
          <mesh position={[0, -1.52, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.18, 0.28, 24, 1, true]} />
            <meshBasicMaterial color={COLORS.mint} transparent opacity={0.35} side={THREE.DoubleSide} toneMapped={false} />
          </mesh>
          <mesh ref={hoverRing} position={[0, -1.62, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.32, 0.018, 8, 64, Math.PI * 1.7]} />
            <meshBasicMaterial color={COLORS.mint} toneMapped={false} />
          </mesh>
        </group>
      </Float>

      {/* ---------- PLATFORM ---------- */}
      <group position={[0, -1.98, 0]}>
        <mesh receiveShadow>
          <cylinderGeometry args={[1.15, 1.25, 0.08, 64]} />
          <meshStandardMaterial color="#0c1328" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.045, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.02, 1.08, 96]} />
          <meshBasicMaterial color={COLORS.sky} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0.045, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.55, 0.57, 96]} />
          <meshBasicMaterial color={COLORS.mint} transparent opacity={0.6} toneMapped={false} />
        </mesh>
      </group>

      <OrbitChips reduced={reduced} />
    </group>
  )
}
