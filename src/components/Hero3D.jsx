import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sphere, MeshDistortMaterial, Stars, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

const Background3D = () => {
    return (
        <>
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />

            <Float speed={2} rotationIntensity={1} floatIntensity={2}>
                <Sphere args={[1, 64, 64]} position={[2, 1, -2]}>
                    <MeshDistortMaterial
                        color="#6C63FF"
                        attach="material"
                        distort={0.4}
                        speed={2}
                        roughness={0}
                    />
                </Sphere>
            </Float>

            <Float speed={3} rotationIntensity={2} floatIntensity={1}>
                <Sphere args={[0.5, 32, 32]} position={[-3, -1, -1]}>
                    <MeshDistortMaterial
                        color="#00F5FF"
                        attach="material"
                        distort={0.5}
                        speed={3}
                        roughness={0.2}
                    />
                </Sphere>
            </Float>
        </>
    )
}

const Hero3D = () => {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                <Background3D />
            </Canvas>
        </div>
    )
}

export default Hero3D
