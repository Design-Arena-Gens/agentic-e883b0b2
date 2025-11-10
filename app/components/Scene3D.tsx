'use client'

import { useRef, useEffect, useState, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

interface ImagePlaneProps {
  imageUrl: string
  animationType: string
}

function ImagePlane({ imageUrl, animationType }: ImagePlaneProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [texture, setTexture] = useState<THREE.Texture | null>(null)

  useEffect(() => {
    const loader = new THREE.TextureLoader()
    loader.load(imageUrl, (loadedTexture) => {
      setTexture(loadedTexture)
    })
  }, [imageUrl])

  useFrame((state) => {
    if (!meshRef.current) return

    const time = state.clock.getElapsedTime()

    switch (animationType) {
      case 'rotate':
        meshRef.current.rotation.y = time * 0.5
        meshRef.current.rotation.x = Math.sin(time * 0.3) * 0.2
        break

      case 'wave':
        meshRef.current.position.y = Math.sin(time * 2) * 0.3
        meshRef.current.rotation.z = Math.sin(time * 1.5) * 0.1
        break

      case 'zoom':
        const scale = 1 + Math.sin(time * 2) * 0.2
        meshRef.current.scale.set(scale, scale, scale)
        break

      case 'float':
        meshRef.current.position.y = Math.sin(time) * 0.5
        meshRef.current.position.x = Math.cos(time * 0.5) * 0.3
        meshRef.current.rotation.y = time * 0.3
        break

      case 'flip':
        meshRef.current.rotation.y = time * 1.5
        meshRef.current.rotation.x = Math.sin(time) * Math.PI
        break

      default:
        meshRef.current.rotation.y = time * 0.5
    }
  })

  if (!texture) return null

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <planeGeometry args={[4, 4, 32, 32]} />
      <meshStandardMaterial
        map={texture}
        side={THREE.DoubleSide}
        metalness={0.3}
        roughness={0.4}
      />
    </mesh>
  )
}

function Particles() {
  const pointsRef = useRef<THREE.Points>(null)
  const particleCount = 500

  const positions = new Float32Array(particleCount * 3)
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20
  }

  useFrame((state) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#ffffff" transparent opacity={0.6} />
    </points>
  )
}

function SceneContent({ imageUrl, animationType }: ImagePlaneProps) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} />
      <OrbitControls enableZoom={true} enablePan={true} />

      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} />
      <pointLight position={[0, 0, 5]} intensity={0.5} color="#667eea" />

      <ImagePlane imageUrl={imageUrl} animationType={animationType} />
      <Particles />
    </>
  )
}

interface Scene3DProps {
  imageUrl: string
  animationType: string
  isRecording: boolean
  onRecordingComplete: (blob: Blob) => void
}

export default function Scene3D({ imageUrl, animationType, isRecording, onRecordingComplete }: Scene3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  useEffect(() => {
    if (!canvasRef.current) return

    if (isRecording) {
      const canvas = canvasRef.current
      const stream = canvas.captureStream(30)
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'video/webm;codecs=vp9',
        videoBitsPerSecond: 2500000
      })

      chunksRef.current = []

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data)
        }
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' })
        onRecordingComplete(blob)
      }

      mediaRecorder.start()
      mediaRecorderRef.current = mediaRecorder

      setTimeout(() => {
        if (mediaRecorderRef.current?.state === 'recording') {
          mediaRecorderRef.current.stop()
        }
      }, 10000)
    } else {
      if (mediaRecorderRef.current?.state === 'recording') {
        mediaRecorderRef.current.stop()
      }
    }

    return () => {
      if (mediaRecorderRef.current?.state === 'recording') {
        mediaRecorderRef.current.stop()
      }
    }
  }, [isRecording, onRecordingComplete])

  return (
    <Canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%' }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={null}>
        <SceneContent imageUrl={imageUrl} animationType={animationType} />
      </Suspense>
    </Canvas>
  )
}
