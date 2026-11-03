import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type { Group, Mesh } from 'three';

function Rack({ position, height = 1, active = false }: { position: [number, number, number]; height?: number; active?: boolean }) {
  const [hovered, setHovered] = useState(false);
  const rack = useRef<Group>(null);
  useFrame((_, delta) => {
    if (rack.current) rack.current.scale.y += ((hovered ? 1.045 : 1) - rack.current.scale.y) * Math.min(1, delta * 8);
  });
  return <group ref={rack} position={position} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
    <mesh castShadow receiveShadow><boxGeometry args={[0.68, height, 0.62]} /><meshStandardMaterial color={active ? '#38245d' : '#29213a'} metalness={0.36} roughness={0.38} /></mesh>
    <mesh position={[0, 0, 0.316]}><boxGeometry args={[0.58, height * 0.92, 0.025]} /><meshStandardMaterial color="#141124" metalness={0.32} roughness={0.4} /></mesh>
    {Array.from({ length: Math.max(3, Math.floor(height * 5)) }, (_, i) => {
      const y = -height / 2 + 0.12 + i * ((height - 0.22) / Math.max(2, Math.floor(height * 5) - 1));
      return <group key={i}>
        <mesh position={[0, y, 0.34]}><boxGeometry args={[0.48, 0.075, 0.03]} /><meshStandardMaterial color="#26344c" metalness={0.8} roughness={0.28} /></mesh>
        <mesh position={[0.19, y, 0.36]}><boxGeometry args={[0.025, 0.025, 0.025]} /><meshStandardMaterial color={i % 3 === 0 ? '#a78bfa' : '#36e0b2'} emissive={i % 3 === 0 ? '#7c3aed' : '#00a97c'} emissiveIntensity={1.8} /></mesh>
      </group>;
    })}
  </group>;
}

function CloudCore() {
  const ref = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.y += delta * 0.16; });
  return <mesh ref={ref} position={[0, 0.1, 0.15]} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)} scale={hovered ? 1.08 : 1}>
    <icosahedronGeometry args={[0.62, 1]} />
    <meshStandardMaterial color="#a98aff" emissive="#6d35e8" emissiveIntensity={1.25} metalness={0.36} roughness={0.22} wireframe />
  </mesh>;
}

function Infrastructure() {
  const rig = useRef<Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  useFrame((_, delta) => {
    if (!rig.current) return;
    rig.current.rotation.y += (pointer.current.x * 0.16 - rig.current.rotation.y) * Math.min(1, delta * 2.5);
    rig.current.rotation.x += (-pointer.current.y * 0.1 - rig.current.rotation.x) * Math.min(1, delta * 2.5);
  });
  return <group ref={rig} onPointerMove={(event) => { pointer.current.x = event.point.x / 3; pointer.current.y = event.point.y / 3; }} onPointerLeave={() => { pointer.current.x = 0; pointer.current.y = 0; }}>
    <mesh position={[0, -0.9, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><cylinderGeometry args={[1.72, 1.95, 0.12, 64]} /><meshStandardMaterial color="#38294d" metalness={0.24} roughness={0.44} /></mesh>
    <mesh position={[0, -0.82, 0]} rotation={[-Math.PI / 2, 0, 0]}><torusGeometry args={[1.63, 0.012, 6, 96]} /><meshStandardMaterial color="#9e70ff" emissive="#7139f0" emissiveIntensity={2.4} /></mesh>
    <Rack position={[-1.18, -0.02, -0.18]} height={1.45} />
    <Rack position={[1.18, -0.02, -0.18]} height={1.45} />
    <Rack position={[-0.46, -0.22, -0.62]} height={1.05} active />
    <Rack position={[0.46, -0.22, -0.62]} height={1.05} active />
    <CloudCore />
    <mesh position={[0, 1.2, 0]}><torusGeometry args={[1.07, 0.008, 6, 100]} /><meshStandardMaterial color="#744ce4" emissive="#7139f0" emissiveIntensity={1.5} transparent opacity={0.72} /></mesh>
    <mesh position={[0, 1.2, 0]} rotation={[0.65, 0, 0.8]}><torusGeometry args={[1.24, 0.008, 6, 100]} /><meshStandardMaterial color="#6950c5" emissive="#5433ae" emissiveIntensity={1.1} transparent opacity={0.46} /></mesh>
    <mesh position={[0, 1.2, 0]}><sphereGeometry args={[0.045, 12, 12]} /><meshStandardMaterial color="#e9ddff" emissive="#a986ff" emissiveIntensity={3} /></mesh>
  </group>;
}

export default function InfrastructureScene() {
  return <Canvas dpr={[1, 1.5]} camera={{ position: [4.1, 3.4, 6.1], fov: 36 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} aria-label="Interactive three-dimensional infrastructure illustration">
    <ambientLight intensity={1.2} />
    <directionalLight position={[3, 5, 4]} intensity={3} color="#e2d1ff" />
    <pointLight position={[-3, 1, 2]} intensity={22} color="#7245f3" distance={8} />
    <pointLight position={[2, 2, -2]} intensity={14} color="#16cba2" distance={7} />
    <Infrastructure />
  </Canvas>;
}
