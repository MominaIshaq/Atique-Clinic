import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, useGLTF, Points, PointMaterial } from '@react-three/drei'
import { useRef, useMemo, Suspense } from 'react'
import * as THREE from 'three'

function RealisticFaceModel({ progressRef }: { progressRef: React.MutableRefObject<{ value: number }> }) {
  const groupRef = useRef<THREE.Group>(null)

  // Load the downloaded LeePerrySmith model
  const { nodes, materials } = useGLTF('/LeePerrySmith.glb') as any

  useFrame((state) => {
    if (!groupRef.current) return
    const progress = progressRef.current.value

    // Animation Narrative:
    // 0.0 - 0.2: Face enters (fades in, scales up slightly)
    // 0.2 - 0.5: Face rotates subtly, camera approaches (scale increases)
    // 0.5 - 0.8: Treatment zones highlight (we can use shader uniforms or just color changes)
    // 0.8 - 1.0: Camera moves extremely close into the skin surface (Z translation)

    // Base subtle idle rotation
    const idleRotation = Math.sin(state.clock.elapsedTime * 0.5) * 0.05

    // Scroll-driven rotation (turns face towards camera)
    const scrollRotationY = THREE.MathUtils.lerp(-0.5, 0, Math.min(progress * 2, 1))

    groupRef.current.rotation.y = scrollRotationY + idleRotation

    // Scale and Position to simulate camera approach
    const targetScale = 1 + progress * 2 // grows 3x
    const targetZ = progress * 4 // moves forward

    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.1)

    // Push the face slightly down so it's centered better
    groupRef.current.position.y = -0.5
  })

  // Create a custom material that looks like premium medical aesthetic (ivory/sage)
  const customMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: '#F4F1EA', // Ivory
      roughness: 0.3,
      metalness: 0.1,
      transparent: true,
      opacity: 0.9,
    })
  }, [])

  return (
    <group ref={groupRef} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.LeePerrySmith.geometry}
        material={customMaterial}
      />

      {/* Optional: Add a subtle wireframe/point cloud overlay for the "medical tech" look */}
      <mesh geometry={nodes.LeePerrySmith.geometry}>
        <meshBasicMaterial color="#A5AE9A" wireframe transparent opacity={0.05} />
      </mesh>
    </group>
  )
}

export default function FaceScene({ progressRef }: { progressRef: React.MutableRefObject<{ value: number }> }) {
  return (
    <Canvas shadows camera={{ position: [0, 0, 8], fov: 45 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.5} />
      <spotLight position={[5, 10, 5]} angle={0.3} penumbra={1} intensity={2} castShadow color="#F4F1EA" />
      <pointLight position={[-5, 0, 5]} intensity={1.5} color="#A5AE9A" />
      <Suspense fallback={null}>
        <RealisticFaceModel progressRef={progressRef} />
      </Suspense>
      <Environment preset="city" />
    </Canvas>
  )
}

useGLTF.preload('/LeePerrySmith.glb')
