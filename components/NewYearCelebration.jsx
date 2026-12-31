"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./NewYearCelebration.module.css";

const colors = ["#135aff", "#00bddd", "#8636ff", "#ff247a", "#ffb000", "#00bc80", "#ff6032", "#dc25ef"];

export default function NewYearCelebration() {
  const layer = useRef(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFinished(true), 4200);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = layer.current;
    const ctx = canvas.getContext("2d");
    if (reduced || !ctx) return () => clearTimeout(timer);

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(2200000 / (width * height)));
    canvas.width = width * scale;
    canvas.height = height * scale;
    const particles = Array.from({ length: width < 640 ? 110 : 200 }, (_, i) => ({
      side: i % 2,
      speed: 0.08 + Math.random() * 0.61,
      lift: 1.25 + Math.random() * 0.92,
      spin: 3 + Math.random() * 6,
      delay: Math.random() * 0.24,
      color: colors[Math.floor(i / 2) % colors.length],
      round: i % 5 === 0,
      size: 4 + Math.random() * 5,
    }));
    let previous;
    let seconds = 0;
    let frame;
    function draw(now) {
      // Limit jumps when page startup blocks a frame.
      seconds += Math.min(now - (previous ?? now), 34) / 1000;
      previous = now;
      ctx.resetTransform();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const piece of particles) {
        const t = (seconds - piece.delay - 0.18) * 0.64;
        if (t < 0) continue;
        const travel = width * (0.075 + piece.speed * (1 - Math.exp(-1.6 * t)));
        const x = piece.side ? width - travel : travel;
        const y = height * (0.93 - piece.lift * t + 1.08 * t * t);
        if (y < -16 || y > height + 16) continue;
        const angle = piece.spin * t;
        const cos = Math.cos(angle) * scale;
        const sin = Math.sin(angle) * scale;
        const tilt = 0.64 + 0.36 * Math.cos(angle * 1.4);
        ctx.setTransform(cos, sin, -sin * tilt, cos * tilt, x * scale, y * scale);
        ctx.fillStyle = piece.color;
        if (piece.round) {
          ctx.beginPath();
          ctx.arc(0, 0, piece.size * 0.75, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-piece.size / 2, -piece.size, piece.size, piece.size * 2);
        }
      }
      if (seconds < 3.8) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, []);

  if (finished) {
    return (
      <div className={styles.sky} aria-hidden="true">
        {[
          [5, 15, "#3275ff"], [82, 85, "#00a6c6"],
          [54, 8, "#9254ed"], [8, 64, "#ed4286"],
          [95, 26, "#00aaa0"], [37, 89, "#5272ff"],
          [92, 61, "#ea5682"], [23, 6, "#0ba7d5"],
          [6, 40, "#00a5bb"], [66, 93, "#9846ea"],
          [77, 10, "#f23c77"], [18, 88, "#346aff"],
          [50, 14, "#7855ec"], [12, 80, "#00a3be"],
          [89, 43, "#ef4889"], [57, 83, "#347aff"],
        ].map(([x, y, color], index) => (
          <span
            key={x}
            className={styles.skyFirework}
            style={{ left: x + "%", top: y + "%", color, animationDelay: -index * 0.375 + "s" }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={styles.celebration}>
      <canvas ref={layer} aria-hidden="true" />
      <span className={styles.left} aria-hidden="true" />
      <span className={styles.right} aria-hidden="true" />
      <div className={styles.greeting}>
        Happy New Year
        <span className={styles.welcome}>Welcome <strong>2027</strong></span>
      </div>
    </div>
  );
}
