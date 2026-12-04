import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

const block = (position, scale, color, rotation = [0, 0, 0]) => (
  <mesh position={position} scale={scale} rotation={rotation} castShadow receiveShadow>
    <boxGeometry args={[1, 1, 1]} />
    <meshStandardMaterial color={color} flatShading />
  </mesh>
);

function Base({ position, title, onSelect, accent = "#c8c0ad" }) {
  return (
    <group position={position} onClick={(event) => { event.stopPropagation(); onSelect(title); }}>
      {block([0, 0.18, 0], [1.35, 0.72, 0.9], "#62594f")}
      {block([0, 0.62, 0], [1.48, 0.16, 1.02], accent)}
      {block([-0.32, 0.82, 0.02], [0.16, 0.5, 0.16], "#aaa18f")}
      {block([0.32, 0.82, 0.02], [0.16, 0.5, 0.16], "#aaa18f")}
      {block([0, 1.05, 0.02], [0.82, 0.12, 0.82], "#8e8575")}
      {block([0, 0.12, 0.47], [0.28, 0.42, 0.04], "#d8c9a9")}
      {block([0.38, 0.38, 0.48], [0.16, 0.16, 0.04], "#d5c6a5")}
    </group>
  );
}

function MoonSurface({ onSelect }) {
  const moon = useRef();
  const craters = [[-1.5,1.45,0.4],[-0.2,1.78,0.25],[1.35,1.25,0.5],[1.8,0.1,0.3],[-1.9,0.1,0.28],[0.2,0.25,0.34]];
  useFrame((_, delta) => { if (moon.current) moon.current.rotation.y += delta * 0.035; });
  return (
    <group ref={moon}>
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[2.65, 32, 24]} />
        <meshStandardMaterial color="#a49d8c" roughness={1} flatShading />
      </mesh>
      {craters.map(([x,y,r], i) => (
        <mesh key={i} position={[x,y,2.13]} rotation={[0,0,0]}>
          <circleGeometry args={[r, 7]} />
          <meshStandardMaterial color="#777064" roughness={1} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <Base position={[-1.05, 0.65, 2.12]} title="MISSION CONTROL" onSelect={onSelect} />
      <Base position={[0.65, 1.05, 2.02]} title="ART DOME" onSelect={onSelect} accent="#b8b0a0" />
      <Base position={[1.35, -0.65, 1.85]} title="MUSIC MODULE" onSelect={onSelect} accent="#c1b5a0" />
      {block([-1.8, -0.72, 1.82], [0.32,0.32,0.32], "#6c6256")}
      {block([-1.8, -0.48, 1.82], [0.12,0.18,0.12], "#b9b09e")}
      {block([0.05, -1.15, 2.0], [0.7,0.16,0.28], "#655c51")}
      {block([0.05, -0.98, 2.0], [0.22,0.18,0.22], "#c2b9a6")}
    </group>
  );
}

export default function PixelMoon({ onSelect }) {
  return (
    <>
      <color attach="background" args={["#171719"]} />
      <fog attach="fog" args={["#171719", 12, 24]} />
      <ambientLight intensity={1.25} />
      <directionalLight position={[-5, 8, 7]} intensity={2.1} />
      <pointLight position={[4, 2, -3]} intensity={1.1} color="#b9b0a0" />
      <Stars radius={80} depth={45} count={900} factor={2} saturation={0} fade speed={0.25} />
      <group position={[0, -0.15, 0]}>
        <MoonSurface onSelect={onSelect} />
      </group>
      <mesh position={[5, 3.5, -8]}>
        <sphereGeometry args={[0.72, 12, 10]} />
        <meshStandardMaterial color="#c9c5b7" emissive="#77766f" emissiveIntensity={0.18} flatShading />
      </mesh>
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.22} minPolarAngle={0.65} maxPolarAngle={2.35} />
    </>
  );
}