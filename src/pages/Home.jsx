import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Marquee, MemoryMode, Placeholder } from "../components/UI";
import { Stamp } from "../components/Shell";
import { driveUrl } from "../data/site";
export default function Home() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <section className="hero">
        <div className="hero-meta">ISSUE 001 · PERBAUNGAN · EST. 2026</div>
        <motion.h1
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0 0 0)" }}
          transition={{ duration: 1 }}
        >
          GET LOST.
          <br />
          <span>FIND SOMETHING.</span>
        </motion.h1>
        <div className="hero-copy">
          Lost Saturday is an independent creative collective from Perbaungan
          creating music experiences, movement, community gatherings, and
          moments worth remembering.
        </div>
        <div className="hero-actions">
          <Link className="button acid" to="/archive">
            ENTER THE ARCHIVE <ArrowRight size={18} />
          </Link>
          <Link className="button" to="/projects/vol-02">
            NEXT: VOL. 02
          </Link>
        </div>
        <div className="photo-stack">
  <div className="photo p1">
    <img
      src="/images/vol-01-01.jpg"
      alt="Lost Saturday Vol. 01 at Riverside"
      loading="lazy"
    />
    <small>first one.</small>
  </div>

  <div className="photo p2">
  <video
    src="/videos/vol-01-02.mov"
    autoPlay
    muted
    loop
    playsInline
    preload="auto"
    poster="/images/vol-01-02.jpeg"
    aria-label="Lost Saturday Vol. 01 documentation video"
  />

  <small>proof we were here.</small>
</div>

  <div className="photo p3">
    <img
      src="/images/vol-01-03.png"
      alt="Lost Saturday Vol. 01 crowd moment"
      loading="lazy"
    />
    <small>you had to be there.</small>
  </div>

  <Stamp />
</div>
      </section>
      <Marquee />
      <section className="story split">
        <div>
          <p className="eyebrow">LS–ABOUT / 001</p>
          <h2>
            PERBAUNGAN WAS NEVER TOO SMALL.
            <br />
            <span>THE IDEAS WERE JUST WAITING.</span>
          </h2>
        </div>
        <div>
          <p>
            Lost Saturday started as a simple idea: create the kind of
            experience we wanted to attend ourselves.
          </p>
          <p>
            Not too formal. Not too crowded. Not too distant. Just music,
            people, a good space, and enough freedom for unexpected moments to
            happen.
          </p>
          <em>start local. think wider.</em>
        </div>
      </section>
      <section className="counter-grid">
        {[
          ["01", "NIGHT COMPLETED"],
          ["01", "UPCOMING EXPERIENCE"],
          ["∞", "UNRECORDED CONVERSATIONS"],
          ["00", "BORING CORPORATE MOMENTS"],
          ["01", "DRIVE FOLDER FULL OF PROOF"],
        ].map(([n, l]) => (
          <div key={l}>
            <b>{n}</b>
            <span>{l}</span>
          </div>
        ))}
      </section>
      <section className="projects-home">
        <p className="eyebrow">THE LOST INDEX</p>
        <article className="project-panel dark">
          <div>
            <span>LS–001 / ARCHIVED</span>
            <h2>
              LOST SATURDAY
              <br />
              VOL. 01
            </h2>
            <p>THE FIRST TIME WE GOT LOST TOGETHER.</p>
          </div>
          <div className="project-actions">
            <Link className="button" to="/projects/vol-01">
              OPEN LS–001
            </Link>
            <a
              className="button"
              href={driveUrl}
              target="_blank"
              rel="noreferrer"
            >
              PROOF WE WERE THERE <ArrowUpRight size={17} />
            </a>
          </div>
        </article>
        <article className="project-panel light">
          <div>
            <span>LS–002 / UPCOMING</span>
            <h2>
              RUN SUNDAY
              <br />
              MORNING
            </h2>
            <p>RUN. CONNECT. RECOVER.</p>
          </div>
          <Link className="button black" to="/projects/vol-02">
            ENTER LS–002
          </Link>
        </article>
      </section>
      <section className="memory-cta">
        <p>THE NIGHT ENDS. THE FEELING DOESN’T.</p>
        <button onClick={() => setOpen(true)}>YOU HAD TO BE THERE</button>
      </section>
      <MemoryMode open={open} onClose={() => setOpen(false)} />
      <section className="services">
        <p className="eyebrow">WHAT WE ACTUALLY DO</p>
        {[
          "EVENT CONCEPTS",
          "CREATIVE DIRECTION",
          "EVENT PRODUCTION",
          "COMMUNITY EXPERIENCES",
          "BRAND COLLABORATION",
          "DOCUMENTATION",
        ].map((s, i) => (
          <div key={s}>
            <span>0{i + 1}</span>
            <h3>{s}</h3>
            <p>
              {
                [
                  "We turn loose ideas into experiences people can understand, enter, and remember.",
                  "Visual identities, campaigns, installations, digital content, and environments that feel connected.",
                  "From schedules and venues to performers, vendors, technical requirements, and execution.",
                  "Formats that make it easier for strangers to interact without forcing it.",
                  "Integrating brands without turning the event into a walking advertisement.",
                  "Photography, videos, archives, and digital traces that keep the experience alive.",
                ][i]
              }
            </p>
          </div>
        ))}
      </section>
    </>
  );
}
