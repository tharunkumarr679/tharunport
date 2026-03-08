import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState, useEffect } from "react";

interface Meteor {
  id: number;
  startX: number;
  startY: number;
  angle: number;
  length: number;
  duration: number;
  delay: number;
}

const AnimatedBackground = () => {
  const stars = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2.5 + 0.5,
        duration: Math.random() * 8 + 4,
        delay: Math.random() * 4,
        maxOpacity: Math.random() * 0.6 + 0.2,
      })),
    []
  );

  const [meteors, setMeteors] = useState<Meteor[]>([]);

  useEffect(() => {
    let id = 0;
    const spawn = () => {
      const meteor: Meteor = {
        id: id++,
        startX: Math.random() * 80 + 10,
        startY: Math.random() * 30,
        angle: Math.random() * 20 + 25, // 25-45 degrees
        length: Math.random() * 120 + 80,
        duration: Math.random() * 0.8 + 0.6,
        delay: 0,
      };
      setMeteors((prev) => [...prev.slice(-4), meteor]);
    };

    spawn();
    const interval = setInterval(spawn, Math.random() * 2000 + 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Twinkling stars */}
      {stars.map((s) => (
        <motion.div
          key={s.id}
          className="absolute rounded-full bg-foreground"
          style={{
            width: s.size,
            height: s.size,
            left: `${s.x}%`,
            top: `${s.y}%`,
          }}
          animate={{
            opacity: [0, s.maxOpacity, 0.05, s.maxOpacity * 0.7, 0],
            scale: [0.8, 1.2, 0.9, 1.1, 0.8],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Meteors */}
      <AnimatePresence>
        {meteors.map((m) => {
          const rad = (m.angle * Math.PI) / 180;
          const dx = Math.cos(rad) * m.length;
          const dy = Math.sin(rad) * m.length;

          return (
            <motion.div
              key={m.id}
              className="absolute"
              style={{
                left: `${m.startX}%`,
                top: `${m.startY}%`,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: m.duration, ease: "easeOut" }}
            >
              {/* Meteor trail */}
              <motion.div
                className="absolute origin-left"
                style={{
                  width: m.length,
                  height: 1.5,
                  rotate: `${m.angle}deg`,
                  background: `linear-gradient(90deg, transparent 0%, hsl(0 0% 92% / 0.6) 40%, hsl(40 30% 55% / 0.9) 100%)`,
                  borderRadius: 2,
                  boxShadow: "0 0 6px 1px hsl(40 30% 55% / 0.3)",
                }}
                initial={{ scaleX: 0, x: 0, y: 0 }}
                animate={{
                  scaleX: [0, 1, 1, 0.3],
                  x: [0, dx * 1.5],
                  y: [0, dy * 1.5],
                }}
                transition={{ duration: m.duration, ease: "easeIn" }}
              />
              {/* Head glow */}
              <motion.div
                className="absolute w-2 h-2 rounded-full"
                style={{
                  background: "radial-gradient(circle, hsl(0 0% 100% / 0.9), hsl(40 30% 55% / 0.5), transparent)",
                  boxShadow: "0 0 8px 3px hsl(40 30% 55% / 0.4)",
                }}
                initial={{ x: 0, y: 0, scale: 0 }}
                animate={{
                  x: [0, dx * 1.5],
                  y: [0, dy * 1.5],
                  scale: [0, 1.2, 1, 0],
                }}
                transition={{ duration: m.duration, ease: "easeIn" }}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Slow drifting glow */}
      <motion.div
        className="absolute w-[300px] h-[300px] rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(40 30% 55% / 0.04) 0%, transparent 70%)",
          top: "20%",
          left: "15%",
        }}
        animate={{ x: [0, 60, -30, 0], y: [0, -40, 30, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
};

export default AnimatedBackground;
