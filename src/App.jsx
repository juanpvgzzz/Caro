import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { messages } from "./data/messages";
import caro1 from "./assets/backgrounds/caro1.png";
import caro2 from "./assets/backgrounds/caro2.png";
import caro3 from "./assets/backgrounds/caro3.png";
import caro4 from "./assets/backgrounds/caro4.png";

const backgrounds = [caro1, caro2, caro3, caro4];
const BG_INTERVAL = 900;
const STORAGE_KEY = "pixel-love-count";

function App() {
  const [count, setCount] = useState(() => {
    try { return parseInt(localStorage.getItem(STORAGE_KEY)) || 0; }
    catch { return 0; }
  });
  const [bgIndex, setBgIndex] = useState(0);
  const [message, setMessage] = useState("");
  const [lastIndex, setLastIndex] = useState(-1);
  const [showModal, setShowModal] = useState(false);
  const [hearts, setHearts] = useState([]);
  const heartId = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((i) => (i + 1) % backgrounds.length);
    }, BG_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, count); } catch {}
  }, [count]);

  useEffect(() => {
    if (count > 0 && count % 5 === 0) {
      const newHearts = Array.from({ length: 10 }, (_, i) => ({
        id: ++heartId.current,
        left: `${10 + Math.random() * 80}%`,
        delay: i * 0.1,
        emoji: ["❤️","💖","💕","💝","💘","✨","💫","💗","💞","❣️"][i],
      }));
      setHearts((prev) => [...prev, ...newHearts]);
      setTimeout(() => {
        setHearts((prev) =>
          prev.filter((h) => !newHearts.find((n) => n.id === h.id))
        );
      }, 3000);
    }
  }, [count]);

  useEffect(() => {
    if (count > 0 && count % 10 === 0) setShowModal(true);
  }, [count]);

  const getRandomMsg = useCallback(() => {
    let idx;
    do {
      idx = Math.floor(Math.random() * messages.length);
    } while (idx === lastIndex && messages.length > 1);
    setLastIndex(idx);
    return messages[idx];
  }, [lastIndex]);

  const handleClick = useCallback(() => {
    setCount((c) => c + 1);
    setMessage(getRandomMsg());
  }, [getRandomMsg]);

  return (
    <>
      <div className="bg-layer">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={bgIndex}
            src={backgrounds[bgIndex]}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </AnimatePresence>
      </div>
      <div className="bg-overlay" />

      {hearts.map((h) => (
        <div
          key={h.id}
          className="celebration-heart"
          style={{ left: h.left, bottom: "50%", animationDelay: `${h.delay}s` }}
        >
          {h.emoji}
        </div>
      ))}

      <div className="page">
        <motion.div
          className="glass-panel"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h1 className="panel-title">Para Carolina ❤️</h1>
          <p className="panel-subtitle">Un mensajito para ti</p>

          <div className="msg-box">
            <AnimatePresence mode="wait">
              {message ? (
                <motion.p
                  key={message}
                  className="msg-text"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  {message}
                </motion.p>
              ) : (
                <motion.p
                  key="placeholder"
                  className="msg-placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  Presiona el botón...
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            className="pixel-btn"
            onClick={handleClick}
            whileTap={{ scale: 0.97 }}
          >
            Recibir mensaje
          </motion.button>

          <span className="counter-label">
            Mensajes: <span className="counter-value">{count}</span>
          </span>
        </motion.div>
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              className="modal-card"
              initial={{ scale: 0.85, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="modal-title">¡Mensaje especial!</h2>
              <p className="modal-text">
                Carolina, te amo con todo mi corazon, te admiro cómo a nadie, eres una persona increible 
              </p>
              <div className="modal-hearts">
                <span>❤️</span>
                <span>💖</span>
                <span>💕</span>
                <span>💝</span>
                <span>💘</span>
              </div>
              <button
                className="pixel-btn"
                onClick={() => setShowModal(false)}
              >
                ¡Gracias! ❤️
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
