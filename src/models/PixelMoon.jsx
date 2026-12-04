import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

const block = (position, scale, color, rotation = [0, 0, 0]) => (
  <mesh position={position} scale={scale} rotation={rotation} castShadow receiveShadow>
    <boxGeometry args={[1, 1, 1]} />
    <meshStandardMaterial color={color} flatShading roughness={1} />
  </mesh>
);

function Base({ position, title, onSelect, accent = "#c8c0ad", width = 1 }) {
  return (
    <group position={position} scale={width} onClick={(event) => { event.stopPropagation(); onSelect(title); }}>
      {block([0, 0.18, 0], [1.35, 0.72, 0.9], "#62594f")}
      {block([0, 0.62, 0], [1.48, 0.16, 1.02], accent)}
      {block([-0.32, 0.82, 0.02], [0.16, 0.5, 0.16], "#aaa18f")}
      {block([0.32, 0.82, 0.02], [0.16, 0.5, 0.16], "#aaa18f")}
      {block([0, 1.05, 0.02], [0.82, 0.12, 0.82], "#8e8575")}
      {block([0, 0.12, 0.47], [0.28, 0.42, 0.04], "#d8c9a9")}
      {block([0.38, 0.38, 0.48], [0.16, 0.16, 0.04], "#d5c6a5")}
      {block([-0.55, 0.18, -0.12], [0.18, 0.22, 0.18], "#9b907e")}
    </group>
  );
}

function Rover({ position }) {
  return (
    <group position={position} rotation={[0, -0.25, 0]}>
      {block([0, 0.18, 0], [0.72, 0.2, 0.42], "#71685c")}
      {block([0.02, 0.34, 0], [0.38, 0.18, 0.32], "#b9ae98")}
      {[-0.25, 0.25].map((x) => [-0.22, 0.22].map((z) => (
        <mesh key={x + ":" + z} position={[x, 0.08, z]}>
          <cylinderGeometry args={[0.12, 0.12, 0.1, 6]} />
          <meshStandardMaterial color="#393633" flatShading />
        </mesh>
      )))}
      {block([0.34, 0.48, 0], [0.08, 0.38, 0.08], "#b9ae98")}
      {block([0.34, 0.7, 0], [0.28, 0.08, 0.08], "#b9ae98")}
    </group>
  );
}

function PixelTerrain() {
  const details = [];
  for (let i = 0; i < 62; i++) {
    const x = Math.sin(i * 12.31) * 2.1;
    const y = Math.cos(i * 4.73) * 1.75;
    if (x * x + y * y > 5.6) continue;
    const z = Math.sqrt(Math.max(0, 2.65 * 2.65 - x * x - y * y)) + 0.015;
    const size = 0.035 + (i % 4) * 0.018;
    details.push(<mesh key={i} position={[x, y, z]} rotation={[0.2, i, 0.1]}>
      <boxGeometry args={[size * 1.8, size, size]} />
      <meshStandardMaterial color={i % 3 === 0 ? "#777064" : i % 3 === 1 ? "#bcb39f" : "#8e8575"} flatShading />
    </mesh>);
  }
  return <group>{details}</group>;
}

function MoonSurface({ onSelect }) {
  const moon = useRef();
  const craters = [[-1.5,1.45,0.4],[-0.2,1.78,0.25],[1.35,1.25,0.5],[1.8,0.1,0.3],[-1.9,0.1,0.28],[0.2,0.25,0.34]];
  useFrame((_, delta) => { if (moon.current) moon.current.rotation.y += delta * 0.018; });
  return (
    <group ref={moon}>
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[2.65, 32, 24]} />
        <meshStandardMaterial color="#a49d8c" roughness={1} flatShading />
      </mesh>
      <PixelTerrain />
      {craters.map(([x,y,r], i) => (
        <group key={i} position={[x,y,Math.sqrt(Math.max(0,2.65*2.65-x*x-y*y))+0.025]}>
          <mesh rotation={[0,0,0]}>
            <circleGeometry args={[r, 7]} />
            <meshStandardMaterial color="#777064" roughness={1} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0,0.015,0]}>
            <ringGeometry args={[r*0.68,r,7]} />
            <meshStandardMaterial color="#c0b7a3" roughness={1} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
      <Base position={[-1.05, 0.65, 2.12]} title="MISSION CONTROL" onSelect={onSelect} />
      <Base position={[0.65, 1.05, 2.02]} title="ART DOME" onSelect={onSelect} accent="#b8b0a0" />
      <Base position={[1.35, -0.65, 1.85]} title="MUSIC MODULE" onSelect={onSelect} accent="#c1b5a0" />
      <Base position={[-1.9, -0.75, 1.65]} title="FASHION LAB" onSelect={onSelect} accent="#b9aa99" width={0.72} />
      <Base position={[0.05, -1.55, 1.95]} title="ORBITAL WORKSHOP" onSelect={onSelect} accent="#c2b9a6" width={0.72} />
      <Base position={[1.85, 0.2, 1.75]} title="OBSERVATORY" onSelect={onSelect} accent="#bdb39e" width={0.7} />
      <Rover position={[-1.85, -0.45, 1.8]} />
      {block([-1.8, -0.72, 1.82], [0.32,0.32,0.32], "#6c6256")}
      {block([-1.8, -0.48, 1.82], [0.12,0.18,0.12], "#b9b09e")}
      {block([0.05, -1.15, 2.0], [0.7,0.16,0.28], "#655c51")}
      {block([0.05, -0.98, 2.0], [0.22,0.18,0.22], "#c2b9a6")}
    </group>
  );
}

function Satellite() {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = 2.9 + Math.sin(state.clock.elapsedTime * 0.35) * 0.12;
      ref.current.rotation.y += 0.001;
    }
  });
  return <group ref={ref} position={[-4.3, 2.9, -3.8]} rotation={[0.4,0.3,0.2]}>
    {block([0,0,0],[0.34,0.34,0.34],"#bdb39e")}
    {block([-0.55,0,0],[0.65,0.08,0.42],"#625d56")}
    {block([0.55,0,0],[0.65,0.08,0.42],"#625d56")}
    {block([0,0.28,0],[0.08,0.45,0.08],"#a49d8c")}
  </group>;
}

export default function PixelMoon({ onSelect }) {
  return (
    <>
      <color attach="background" args={["#171719"]} />
      <fog attach="fog" args={["#171719", 12, 24]} />
      <ambientLight intensity={1.2} />
      <directionalLight position={[-5, 8, 7]} intensity={2.0} />
      <pointLight position={[4, 2, -3]} intensity={1.1} color="#b9b0a0" />
      <Stars radius={80} depth={45} count={1200} factor={2} saturation={0} fade speed={0.2} />
      <Satellite />
      <group position={[0, -0.15, 0]}><MoonSurface onSelect={onSelect} /></group>
      <mesh position={[5, 3.5, -8]}>
        <sphereGeometry args={[0.78, 12, 10]} />
        <meshStandardMaterial color="#c9c5b7" emissive="#77766f" emissiveIntensity={0.18} flatShading />
      </mesh>
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.18} minPolarAngle={0.65} maxPolarAngle={2.35} />
    </>
  );
}
