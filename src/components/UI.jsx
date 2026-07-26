import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { driveUrl, memories } from "../data/site";
export const Marquee = ({ reverse = false }) => (
  <div className={`marquee ${reverse ? "reverse" : ""}`}>
    <div>
      LOUD MUSIC / LIVE CROWDS / NON-STOP FUN / DRIPPED IN SWEAT / LATE TALKS / 
      BLURRY PICS / PURE MEMORIES / WHERE DID SATURDAY GO?
    </div>
  </div>
);
export function Countdown({ target }) {
  const [diff, setDiff] = useState(() => new Date(target) - new Date());
  useEffect(() => {
    const i = setInterval(() => setDiff(new Date(target) - new Date()), 1000);
    return () => clearInterval(i);
  }, [target]);
  if (diff <= 0)
    return (
      <div className="countdown-ended">
        THE MORNING HAPPENED.
        <br />
        <span>DOCUMENTATION IS BEING COLLECTED.</span>
      </div>
    );
  const d = Math.floor(diff / 86400000),
    h = Math.floor(diff / 3600000) % 24,
    m = Math.floor(diff / 60000) % 60,
    s = Math.floor(diff / 1000) % 60;
  return (
    <div>
      <p className="eyebrow">NEXT MEMORY STARTS IN</p>
      <div className="countdown">
        {[
          [d, "DAYS"],
          [h, "HOURS"],
          [m, "MINUTES"],
          [s, "SECONDS"],
        ].map(([v, l]) => (
          <div key={l}>
            <b>{String(v).padStart(2, "0")}</b>
            <span>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
export function MemoryMode({ open, onClose }) {
  useEffect(() => {
    const fn = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, [onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="memory-mode"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button className="memory-close" onClick={onClose}>
            <X /> BACK TO REALITY
          </button>
          <div className="memory-grid">
            {memories.slice(0, 4).map((m, i) => (
              <motion.div
                key={m}
                className={`memory-card c${i}`}
                initial={{ scale: 0.8, rotate: 0 }}
                animate={{ scale: 1, rotate: (i - 1.5) * 3 }}
              >
                <div className="placeholder">PHOTO STILL INSIDE THE DRIVE</div>
                <p>{m}</p>
              </motion.div>
            ))}
          </div>
          <a
            className="button acid"
            href={driveUrl}
            target="_blank"
            rel="noreferrer"
          >
            OPEN THE ACTUAL PROOF <ArrowUpRight size={18} />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
export function Placeholder({ text = "MEMORY LOADING" }) {
  return <div className="placeholder">{text}</div>;
}
