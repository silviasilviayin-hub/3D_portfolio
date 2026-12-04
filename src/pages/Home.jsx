import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import PixelMoon from "../models/PixelMoon";

const stations = {
  "MISSION CONTROL": { code: "01 / ORIGIN", title: "Personal archive", body: "Work history, decisions, and the experiences that shaped this little universe.", status: "DATA PARTIALLY RESTORED" },
  "ART DOME": { code: "02 / MAKING", title: "The creative habitat", body: "Drawings, knitting, visual experiments, and works that are still taking shape.", status: "3 OBJECTS LOGGED" },
  "MUSIC MODULE": { code: "03 / SOUND", title: "A life around music", body: "Music projects, creator stories, and discoveries from the years spent building around sound.", status: "ARCHIVE IN PROGRESS" },
  "FASHION LAB": { code: "04 / STYLE", title: "Fashion observations", body: "Runway archaeology, styling experiments, and notes on the strange little details that make fashion interesting.", status: "SIGNAL ACTIVE" },
  "ORBITAL WORKSHOP": { code: "05 / EXPERIMENTS", title: "Things built from curiosity", body: "Small digital products, prototypes, and experiments with code. Some are still gloriously unfinished.", status: "UNDER CONSTRUCTION" },
  "OBSERVATORY": { code: "06 / FIELD NOTES", title: "Notes from elsewhere", body: "Travel fragments, everyday discoveries, references, and ideas worth keeping.", status: "RECEIVING TRANSMISSIONS" },
};

export default function Home() {
  const [selected, setSelected] = useState("");
  const [nearby, setNearby] = useState("");
  const movementRef = useRef({ moving: false, nearby: "" });

  useEffect(() => {
    let frame;
    const sync = () => {
      const next = movementRef.current.nearby;
      setNearby((current) => current === next ? current : next);
      frame = requestAnimationFrame(sync);
    };
    frame = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(frame);
  }, []);

  const active = stations[selected];
  return (
    <main className="moon-screen">
      <header className="moon-header">
        <a className="pixel-mark" href="/">SY<span>✦</span></a>
        <div className="moon-coordinates">LUNAR ARCHIVE <span>/</span> SECTOR 01</div>
        <div className="signal"><i /> SIGNAL ONLINE</div>
      </header>
      <section className="moon-intro">
        <p className="eyebrow">PERSONAL EXPLORATION LOG · 001</p>
        <h1>WALK<br/><span>ON MY MOON.</span></h1>
        <p className="intro-copy">A small world of work, art, and curiosities.<br/>No rush. Take a little walk.</p>
      </section>
      <div className="moon-canvas">
        <Canvas camera={{ position: [0, 2.8, 9.4], fov: 37 }} dpr={[1, 1.6]}>
          <Suspense fallback={null}><PixelMoon onSelect={setSelected} movementRef={movementRef} /></Suspense>
        </Canvas>
      </div>
      <div className="moon-hud">
        <div><span className="hud-label">CURRENT LOCATION</span><strong>THE MOON · 001</strong></div>
        <div className="drag-hint">W A S D / ARROWS TO WALK <span>·</span> E TO INTERACT</div>
        <div><span className="hud-label">MISSION STATUS</span><strong>EXPLORATION ACTIVE</strong></div>
      </div>
      <aside className="station-index">
        <span className="hud-label">AVAILABLE MODULES</span>
        {Object.entries(stations).map(([name], index) => (
          <button key={name} className={selected === name ? "station-index-item active" : "station-index-item"} onClick={() => setSelected(name)}>
            <span>{String(index + 1).padStart(2, "0")}</span>{name}
          </button>
        ))}
      </aside>
      <div className="walk-prompt">
        {nearby ? <> <span className="prompt-key">E</span> INTERACT · {nearby} </> : <> <span className="prompt-key">WASD</span> WALK AROUND THE MOON </>}
      </div>
      {active && <div className="station-card" role="dialog" aria-modal="false" aria-label={selected}>
        <button className="close-station" onClick={() => setSelected("")} aria-label="Close station">×</button>
        <p className="eyebrow">INCOMING TRANSMISSION · {active.code}</p>
        <h2>{selected}</h2>
        <h3>{active.title}</h3>
        <p className="station-description">{active.body}</p>
        <span className="station-status">▣ {active.status}</span>
      </div>}
      <footer className="moon-footer"><span>PIXEL MOON PROJECT</span><span>EST. 2026</span></footer>
    </main>
  );
}
