"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Stars } from "@react-three/drei";
import * as THREE from "three";

function AnimatedSphere() {
  const sphereRef = useRef<THREE.Mesh>(null);
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x += delta * 0.2;
      sphereRef.current.rotation.y += delta * 0.3;
    }
    if (ringRef1.current) {
      ringRef1.current.rotation.z += delta * 0.4;
      ringRef1.current.rotation.x += delta * 0.1;
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.y -= delta * 0.3;
      ringRef2.current.rotation.z -= delta * 0.2;
    }
  });

  // Generate glowing particle cloud
  const particles = useMemo(() => {
    const count = 300;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const color1 = new THREE.Color("#8B5CF6"); // purple
    const color2 = new THREE.Color("#06B6D4"); // cyan
    const color3 = new THREE.Color("#EC4899"); // pink

    for (let i = 0; i < count; i++) {
      const radius = 2.5 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const mixedColor = color1.clone().lerp(color2, Math.random()).lerp(color3, Math.random() * 0.5);
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    return { positions, colors };
  }, []);

  return (
    <group>
      {/* Ambient & Directional Lights */}
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 10, 10]} intensity={1.5} color="#8B5CF6" />
      <directionalLight position={[-10, -10, -10]} intensity={1.2} color="#06B6D4" />
      <pointLight position={[0, 0, 5]} intensity={2} color="#EC4899" />

      {/* Main Gradient Distortion Sphere */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
        <Sphere ref={sphereRef} args={[1.8, 64, 64]} position={[0, 0, 0]}>
          <MeshDistortMaterial
            color="#3B82F6"
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.8}
            wireframe={false}
          />
        </Sphere>
      </Float>

      {/* Inner Wireframe Sphere for High-Tech Vibe */}
      <Sphere args={[2.0, 24, 24]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#8B5CF6" wireframe transparent opacity={0.25} />
      </Sphere>

      {/* Outer Orbiting Cyber Rings */}
      <mesh ref={ringRef1} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.8, 0.02, 16, 100]} />
        <meshStandardMaterial color="#06B6D4" emissive="#06B6D4" emissiveIntensity={0.8} />
      </mesh>

      <mesh ref={ringRef2} rotation={[0, Math.PI / 3, Math.PI / 6]}>
        <torusGeometry args={[3.3, 0.015, 16, 100]} />
        <meshStandardMaterial color="#EC4899" emissive="#EC4899" emissiveIntensity={0.6} />
      </mesh>

      {/* Floating Glowing Particle Cloud */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particles.positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[particles.colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial size={0.05} vertexColors transparent opacity={0.8} />
      </points>

      {/* Deep Space Starfield */}
      <Stars radius={50} depth={50} count={1500} factor={4} saturation={0} fade speed={1} />
    </group>
  );
}

export function Hero3DSphere() {
  return (
    <div className="absolute inset-0 -z-10 h-full w-full pointer-events-none opacity-80 md:opacity-100">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <AnimatedSphere />
      </Canvas>
    </div>
  );
}
