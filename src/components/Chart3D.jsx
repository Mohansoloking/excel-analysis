import React, { Suspense, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Text } from '@react-three/drei'

function Bar({ x, height, value, index, total }) {
  const color = useMemo(() => {
    const hue = (index / total) * 300
    return `hsl(${hue}, 80%, 60%)`
  }, [index, total])

  return (
    <>
      <mesh position={[x, height / 2, 0]}>
        <boxGeometry args={[0.6, height, 0.6]} />
        <meshStandardMaterial color={color} />
      </mesh>

      <Text
        position={[x, height + 0.3, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {value}
      </Text>
    </>
  )
}

export default function Chart3D({ values = [] }) {
  const maxVal = Math.max(...values, 1)

  return (
    <div className="h-80 w-full rounded-2xl glass">
      <Canvas camera={{ position: [8, 6, 10], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 10, 5]} />

        <Suspense fallback={null}>
          {values.map((v, i) => {
            const normalizedHeight = (Number(v) / maxVal) * 5
            return (
              <Bar
                key={i}
                x={i * 1.2 - values.length / 2}
                height={Math.max(0.2, normalizedHeight)}
                value={v}
                index={i}
                total={values.length}
              />
            )
          })}
        </Suspense>

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#111827" />
        </mesh>

        <OrbitControls />
      </Canvas>
    </div>
  )
}
