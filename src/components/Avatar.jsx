import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import { MathUtils, SRGBColorSpace, Vector2 } from 'three'

const portraitUrl = import.meta.env.BASE_URL + 'avatar-stylized.png'

// Feature centers and radii in portrait UV coordinates (origin at bottom left).
const leftEye = 'vec2(0.399, 0.574)'
const rightEye = 'vec2(0.601, 0.574)'
const mouth = 'vec2(0.503, 0.450)'

function blinkAt(age, closeTime = 0.075, reopenTime = 0.155) {
  const holdUntil = closeTime + 0.025
  const close = MathUtils.smoothstep(age, 0, closeTime)
  const reopen = MathUtils.smoothstep(age, holdUntil, holdUntil + reopenTime)
  return close * (1 - reopen)
}

const vertexShader = `
  varying vec2 portraitUv;
  uniform float breath;

  void main() {
    portraitUv = uv;
    vec3 p = position;
    float chest = 1.0 - smoothstep(0.0, 0.45, uv.y);
    p.y += chest * breath;
    p.z += 0.28 * exp(-pow(p.x * 1.4, 2.0));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`

const fragmentShader = `
  varying vec2 portraitUv;
  uniform sampler2D portrait;
  uniform vec2 gaze;
  uniform vec2 lids;
  uniform float smile;

  void eye(inout vec2 uv, vec2 center, float lid) {
    vec2 delta = portraitUv - center;
    float mask = 1.0 - smoothstep(0.35, 1.0, length(delta / vec2(0.066, 0.073)));
    uv -= gaze * mask * (1.0 - lid);
    vec2 brow = delta - vec2(0.0, 0.111);
    uv.y -= smile * 0.005 * (1.0 - smoothstep(0.25, 1.0, length(brow / vec2(0.055, 0.024))));
  }

  vec3 shadeLid(vec3 color, vec2 center, float closure) {
    if (closure <= 0.0) return color;
    vec2 shape = (portraitUv - center) / vec2(0.062, 0.067);
    float edge = length(shape);
    if (edge >= 1.07) return color;
    float eyeArea = 1.0 - smoothstep(0.89, 1.07, edge);

    // Slide a curved upper lid down inside the lens. Leave the glasses still.
    float curve = 0.22 * shape.x * shape.x;
    float lidEdge = mix(1.14, -1.16, closure) + curve;
    float coverage = smoothstep(lidEdge - 0.045, lidEdge + 0.045, shape.y);
    float crease = 1.0 - smoothstep(0.02, 0.10, abs(shape.y - lidEdge));
    vec2 skinUv = center + vec2(shape.x * 0.025, 0.070 + clamp(shape.y, -1.0, 1.0) * 0.003);
    vec3 skin = texture2D(portrait, skinUv).rgb;
    skin *= 0.94 + 0.06 * clamp(shape.y, -1.0, 1.0);
    skin *= 1.0 - crease * 0.42;
    return mix(color, skin, eyeArea * coverage);
  }

  void main() {
    vec2 uv = portraitUv;
    eye(uv, ${leftEye}, lids.x);
    eye(uv, ${rightEye}, lids.y);
    vec2 lips = portraitUv - ${mouth};
    float mask = 1.0 - smoothstep(0.25, 1.0, length(lips / vec2(0.087, 0.043)));
    uv.x -= lips.x * smile * 0.17 * mask;
    uv.y -= smoothstep(0.005, 0.053, abs(lips.x)) * smile * 0.011 * mask;
    gl_FragColor = texture2D(portrait, uv);
    gl_FragColor.rgb = shadeLid(gl_FragColor.rgb, ${leftEye}, lids.x);
    gl_FragColor.rgb = shadeLid(gl_FragColor.rgb, ${rightEye}, lids.y);
    gl_FragColor.a *= smoothstep(0.0, 0.09, portraitUv.y);
    if (gl_FragColor.a < 0.01) discard;
    #include <colorspace_fragment>
  }
`

export default function Avatar({ reduced }) {
  const portrait = useTexture(portraitUrl)
  const hovered = useRef(false)
  const body = useRef()
  const uniforms = useMemo(() => {
    return {
      portrait: { value: portrait },
      gaze: { value: new Vector2() },
      lids: { value: new Vector2() },
      smile: { value: 0 },
      breath: { value: 0 },
    }
  }, [portrait])

  useEffect(() => {
    portrait.colorSpace = SRGBColorSpace
    portrait.needsUpdate = true
  }, [portrait])

  useFrame(({ clock, pointer }, delta) => {
    const time = clock.elapsedTime
    const phase = time % 11.7
    const blink = reduced ? 0 : Math.max(
      blinkAt(phase - 2.1),
      blinkAt(phase - 5.7),
      blinkAt(phase - 9.8),
      blinkAt(phase - 10.08, 0.064, 0.13),
    )
    const x = reduced ? 0 : pointer.x
    const y = reduced ? 0 : pointer.y
    const { rotation } = body.current
    rotation.y = MathUtils.damp(rotation.y, x * 0.23, 5, delta)
    rotation.x = MathUtils.damp(rotation.x, -y * 0.10, 5, delta)
    rotation.z = MathUtils.damp(rotation.z, reduced ? 0 : Math.sin(time * 0.7) * 0.018 - x * 0.026, 5, delta)

    const { gaze, lids, smile, breath } = uniforms
    gaze.value.x = MathUtils.damp(gaze.value.x, x * 0.006, 14, delta)
    gaze.value.y = MathUtils.damp(gaze.value.y, y * 0.004, 14, delta)
    lids.value.x = blink
    lids.value.y = blink
    smile.value = MathUtils.damp(smile.value, Number(hovered.current), 10, delta)
    breath.value = reduced ? 0 : Math.sin(time * 1.6) * 0.013
  })

  return (
    <group ref={body} position={[0, -0.18, 0]}>
      <mesh
        onPointerOver={() => { hovered.current = true }}
        onPointerOut={() => { hovered.current = false }}
      >
        <planeGeometry args={[2.28, 2.28, 32, 32]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          transparent
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
