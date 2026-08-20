import { Canvas } from '@react-three/fiber'
import { Environment, Plane } from '@react-three/drei'
import * as THREE from 'three'

export default function SkinScene() {
  return (
    <Canvas shadows camera={{ position: [0, 0, 8], fov: 45 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} />

      <group rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
        {/* Epidermis */}
        <Plane args={[5, 5, 32, 32]} position={[0, 1.5, 0]}>
          <meshStandardMaterial color="#E8E3D9" wireframe transparent opacity={0.8} side={THREE.DoubleSide} />
        </Plane>

        {/* Dermis */}
        <Plane args={[5, 5, 32, 32]} position={[0, 0.5, 0]}>
          <meshStandardMaterial color="#C7CDBB" transparent opacity={0.6} side={THREE.DoubleSide} />
        </Plane>

        {/* Collagen/Elastin Layer */}
        <Plane args={[5, 5, 16, 16]} position={[0, -0.5, 0]}>
          <meshStandardMaterial color="#A5AE9A" wireframe transparent opacity={0.5} side={THREE.DoubleSide} />
        </Plane>
      </group>

      <Environment preset="city" />
    </Canvas>
  )
}
