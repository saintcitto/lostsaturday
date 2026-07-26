import { useState } from "react";
import { driveUrl, memories } from "../data/site";
import { MemoryMode, Placeholder } from "../components/UI";
export default function Vol01() {
  const [open, setOpen] = useState(false);
  return (
    <div className="page archive-page">
      <p className="eyebrow">ARCHIVE FOUND · LS–001 · 27.06.26 · RIVERSIDE</p>
      <h1 className="page-title">THE FIRST TIME WE GOT LOST TOGETHER.</h1>
      <p className="lead">
        Lost Saturday Vol. 01 introduced an intimate late-night experience at
        Riverside Coffee Shop. Music was the starting point, but the real event
        happened between the songs.
      </p>
      <div className="contact-sheet">
        {memories.map((m, i) => (
          <figure key={m}>
            <Placeholder
              text={i % 2 ? "MEMORY LOADING" : "PHOTO STILL INSIDE THE DRIVE"}
            />
            <figcaption>{m}</figcaption>
          </figure>
        ))}
      </div>
      <section className="timeline">
        <h2>SAMPLE EDITORIAL TIMELINE</h2>
        {[
          "21:00 — DOORS OPENED",
          "21:30 — FIRST SET",
          "22:00 — THE ROOM STARTED MOVING",
          "23:00 — EVERYONE KNEW THE SONG",
          "00:30 — THE NIGHT ENDED, KIND OF",
        ].map((t) => (
          <div key={t}>{t}</div>
        ))}
      </section>
      <div className="hero-actions">
        <a
          className="button acid"
          href={driveUrl}
          target="_blank"
          rel="noreferrer"
        >
          OPEN THE FULL DOCUMENTATION ↗
        </a>
        <button className="button" onClick={() => setOpen(true)}>
          YOU HAD TO BE THERE
        </button>
      </div>
      <MemoryMode open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
