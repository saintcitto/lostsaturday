import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/site';

function InstagramIcon({ size = 17 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export function Clock() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(currentTime);

  const day = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    weekday: 'long',
  }).format(currentTime);

  return (
    <div className="clock">
      <b>{time}</b>
      <span>PERBAUNGAN / GMT+7</span>
      <span>
        SATURDAY MODE: {day === 'Saturday' ? 'LIVE' : 'STILL ON'}
      </span>
    </div>
  );
}

export function Stamp({ small = false }) {
  return (
    <div className={`stamp ${small ? 'small' : ''}`}>
      <b>LOST SATURDAY</b>
      <span>PERBAUNGAN</span>
      <span>EST. 2026</span>
      <em>YOU HAD TO BE THERE</em>
    </div>
  );
}

function Intro() {
  const [show, setShow] = useState(() => {
    return (
      siteConfig.enableIntro &&
      sessionStorage.getItem('ls-intro') !== 'done'
    );
  });

  useEffect(() => {
    if (!show) return undefined;

    const timeoutId = setTimeout(() => {
      sessionStorage.setItem('ls-intro', 'done');
      setShow(false);
    }, 2600);

    return () => clearTimeout(timeoutId);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="intro" exit={{ opacity: 0 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p>FRIDAY, 23:59</p>
            <p>SATURDAY, 00:00</p>
            <h1>
              LOST?
              <br />
              GOOD.
            </h1>
            <Stamp small />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const navigationItems = [
  ['/', 'Index'],
  ['/about', 'Story'],
  ['/projects', 'Projects'],
  ['/archive', 'Archive'],
  ['/contact', 'Contact'],
];

export default function Shell({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Intro />

      <header>
        <NavLink to="/" className="brand">
          LOST SATURDAY
        </NavLink>

        <nav aria-label="Main navigation">
          {navigationItems.map(([to, label]) => (
            <NavLink key={to} to={to}>
              {label}
            </NavLink>
          ))}
        </nav>

        <Clock />

        <a
          className="ig"
          href={siteConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Lost Saturday Instagram"
        >
          <InstagramIcon size={17} />
        </a>

        <button
          type="button"
          className="menu-btn"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
        >
          <Menu />
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
          >
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <X />
            </button>

            <div>
              <small>MENU ISSUE 001 · PERBAUNGAN / 2026</small>

              {navigationItems.map(([to, label]) => (
                <NavLink key={to} to={to}>
                  {label.toUpperCase()}
                </NavLink>
              ))}

              <p>DON’T OVERTHINK IT. JUST CLICK.</p>
            </div>

            <Stamp />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
        >
          {children}
        </motion.main>
      </AnimatePresence>

      <footer>
        <div className="footer-title">
          SATURDAY NEVER
          <br />
          REALLY ENDS.
        </div>

        <div className="footer-grid">
          <div>
            <b>LOST SATURDAY</b>
            <p>
              PERBAUNGAN / INDONESIA
              <br />
              EST. 2026
              <br />
              @LOSTSATDAY
            </p>
          </div>

          <Stamp />
          <Clock />
        </div>

        <p className="footer-note">
          SEE YOU WHEN WE GET LOST AGAIN · LOST SATURDAY ❤
        </p>
      </footer>
    </>
  );
}