import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import PixelMoon from "../models/PixelMoon";

const stations = {
  "MISSION CONTROL": "A personal archive of journeys, work, and the things that brought me here.",
  "ART DOME": "A small habitat for drawings, knitting, experiments, and things still taking shape.",
  "MUSIC MODULE": "Music projects, creator stories, and a few years spent building things around sound.",
};

export default function Home() {
  const [selected, setSelected] = useState("");
  return (
    <main className="moon-screen">
      <header className="moon-header">
        <a className="pixel-mark" href="/">SY<span>✦</span></a>
        <div className="moon-coordinates">LUNAR ARCHIVE <span> / </span> SECTOR 01</div>
        <div className="signal"><i /> SIGNAL ONLINE</div>
      </header>
      <section className="moon-intro">
        <p className="eyebrow">A SMALL WORLD, STILL IN ORBIT</p>
        <h1>WALK<br/><span>ON MY MOON.</span></h1>
        <p className="intro-copy">A living archive of work, ideas, and little discoveries.<br/>Take your time. Look around.</p>
      </section>
      <div className="moon-canvas">
        <Canvas camera={{ position: [0, 3.3, 9.2], fov: 38 }} dpr={[1, 1.6]}>
          <Suspense fallback={null}><PixelMoon onSelect={setSelected} /></Suspense>
        </Canvas>
      </div>
      <div className="moon-hud">
        <div><span className="hud-label">CURRENT LOCATION</span><strong>THE MOON · 001</strong></div>
        <div className="drag-hint">↔ DRAG TO ORBIT <span>·</span> CLICK A MODULE</div>
        <div><span className="hud-label">MISSION STATUS</span><strong>EXPLORATION ACTIVE</strong></div>
      </div>
      {selected && <div className="station-card">
        <button className="close-station" onClick={() => setSelected("")}>×</button>
        <p className="eyebrow">TRANSMISSION RECEIVED</p>
        <h2>{selected}</h2>
        <p>{stations[selected] || "This station is being prepared. New discoveries will be added soon."}</p>
        <span className="station-status">● MODULE UNLOCKED</span>
      </div>}
      <footer className="moon-footer"><span>PIXEL MOON PROJECT</span><span>EST. 2026</span></footer>
    </main>
  );
}