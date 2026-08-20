import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { useMemo, useRef } from 'react'

function CellularStructures() {
  const count = 2000
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15
    }
    return pos
  }, [count])

  const pointsRef = useRef<THREE.Points>(null)

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#FAF9F5" size={0.08} sizeAttenuation={true} depthWrite={false} opacity={0.6} />
    </Points>
  )
}

export default function MicroscopicScene() {
  return (
    <Canvas shadows camera={{ position: [0, 0, 10], fov: 45 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#C7CDBB" />
      <CellularStructures />
      <Environment preset="city" />
    </Canvas>
  )
}
