import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Box, Cylinder } from '@react-three/drei'
import * as THREE from 'three'
import { useRef } from 'react'

function TechDevice() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Abstract representation of precision medical technology */}
      <Cylinder args={[1, 1, 4, 32]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#272722" metalness={0.8} roughness={0.2} />
      </Cylinder>
      <Box args={[3, 0.5, 2]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#171715" metalness={0.9} roughness={0.1} />
      </Box>
      <Cylinder args={[0.2, 0.2, 2, 16]} position={[1, 0, 2]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#C7CDBB" metalness={1} roughness={0} emissive="#C7CDBB" emissiveIntensity={0.5} />
      </Cylinder>
    </group>
  )
}

export default function TechnologyScene() {
  return (
    <Canvas shadows camera={{ position: [0, 3, 8], fov: 45 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.2} />
      <spotLight position={[5, 10, 5]} angle={0.2} penumbra={1} intensity={3} castShadow color="#FAF9F5" />
      <TechDevice />
      <Environment preset="studio" />
    </Canvas>
  )
}
