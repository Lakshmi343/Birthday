import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, Sparkles, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function FloatingHearts({ count = 20 }) {
  const group = useRef();

  useFrame((state) => {
    group.current.children.forEach((child, i) => {
      child.position.y += Math.sin(state.clock.elapsedTime + i) * 0.01;
      child.rotation.y += 0.01;
      child.rotation.x += 0.005;
      
      // Reset position if it goes too high
      if (child.position.y > 10) {
        child.position.y = -10;
      }
    });
  });

  const HeartShape = new THREE.Shape();
  const x = -0.25, y = -1.5;
  HeartShape.moveTo(x + 0.25, y + 0.25);
  HeartShape.bezierCurveTo(x + 0.25, y + 0.25, x + 0.20, y, x, y);
  HeartShape.bezierCurveTo(x - 0.30, y, x - 0.30, y + 0.35, x - 0.30, y + 0.35);
  HeartShape.bezierCurveTo(x - 0.30, y + 0.55, x - 0.10, y + 0.77, x + 0.25, y + 0.95);
  HeartShape.bezierCurveTo(x + 0.60, y + 0.77, x + 0.80, y + 0.55, x + 0.80, y + 0.35);
  HeartShape.bezierCurveTo(x + 0.80, y + 0.35, x + 0.80, y, x + 0.50, y);
  HeartShape.bezierCurveTo(x + 0.45, y, x + 0.25, y + 0.25, x + 0.25, y + 0.25);

  const extrudeSettings = { depth: 0.1, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.05, bevelThickness: 0.05 };

  return (
    <group ref={group}>
      {Array.from({ length: count }).map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 10 - 5
          ]}
          scale={Math.random() * 0.5 + 0.2}
        >
          <extrudeGeometry args={[HeartShape, extrudeSettings]} />
          <meshStandardMaterial color="#ff69b4" roughness={0.2} metalness={0.8} emissive="#ff1493" emissiveIntensity={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function GlowingOrbs() {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Sphere args={[1, 64, 64]} position={[-3, 2, -5]} scale={1.5}>
        <MeshDistortMaterial color="#8a2be2" emissive="#4b0082" emissiveIntensity={1} distort={0.4} speed={2} />
      </Sphere>
      <Sphere args={[1, 64, 64]} position={[4, -2, -8]} scale={2}>
        <MeshDistortMaterial color="#ff1493" emissive="#c71585" emissiveIntensity={0.8} distort={0.3} speed={1.5} />
      </Sphere>
    </Float>
  );
}

export default function Background3D({ sceneIndex }) {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#ffb6c1" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8a2be2" />
        
        {/* Universal Elements */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <Sparkles count={200} scale={12} size={2} color="#ffc0cb" speed={0.4} opacity={0.5} />

        {/* Scene Specific Elements */}
        {sceneIndex >= 1 && sceneIndex <= 5 && <GlowingOrbs />}
        {(sceneIndex === 1 || sceneIndex === 5) && <FloatingHearts count={30} />}
        
        {/* Add fog for depth */}
        <fog attach="fog" args={['#0f0c29', 10, 30]} />
      </Canvas>
    </div>
  );
}
