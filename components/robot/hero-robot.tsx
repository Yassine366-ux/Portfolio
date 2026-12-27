"use client";

import { useEffect, useRef, useState } from "react";
import type { RobotScene } from "./robot-scene";

/** CSS figure avoids a blank hero on devices without WebGL2. */
function RobotFallback() {
  return (
    <span className="robot-fallback" aria-hidden="true">
      <span className="robot-fallback-head">
        <span className="robot-fallback-ear robot-fallback-ear-left" />
        <span className="robot-fallback-ear robot-fallback-ear-right" />
        <span className="robot-fallback-visor"><i /><i /></span>
      </span>
      <span className="robot-fallback-neck" />
      <span className="robot-fallback-body"><i /></span>
      <span className="robot-fallback-arm robot-fallback-arm-left" />
      <span className="robot-fallback-arm robot-fallback-arm-right" />
      <span className="robot-fallback-foot robot-fallback-foot-left" />
      <span className="robot-fallback-foot robot-fallback-foot-right" />
    </span>
  );
}

export function HeroRobot() {
  const host = useRef<HTMLSpanElement>(null);
  const scene = useRef<RobotScene | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">("loading");
  const [greeting, setGreeting] = useState(0);
  const [waving, setWaving] = useState(false);
  const waveTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    let instance: RobotScene | null = null;
    // Keep Three.js and the renderer out of the initial hydrated bundle.
    const start = async () => {
      try {
        const { createRobotScene } = await import("./robot-scene");
        if (cancelled || !host.current) return;
        instance = createRobotScene({
          host: host.current,
          onReady: () => { if (!cancelled) setStatus("ready"); },
          onError: () => { if (!cancelled) setStatus("fallback"); }
        });
        scene.current = instance;
      } catch {
        if (!cancelled) setStatus("fallback");
      }
    };
    void start();
    return () => {
      cancelled = true;
      instance?.dispose();
      scene.current = null;
      window.clearTimeout(waveTimer.current);
    };
  }, []);

  function greet() {
    scene.current?.greet();
    setGreeting(n => n + 1);
    setWaving(true);
    window.clearTimeout(waveTimer.current);
    waveTimer.current = window.setTimeout(() => setWaving(false), 1800);
  }

  return (
    <div className="hero-robot" data-renderer={status} data-greeting={waving ? "true" : "false"}>
      <button type="button" className="robot-interaction" aria-label="Say hello to the robot" onClick={greet}>
        <span className="robot-ambient" aria-hidden="true" />
        <span className="robot-webgl" ref={host} aria-hidden="true" />
        {status !== "ready" && <RobotFallback />}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {greeting > 0 ? `Hello from the robot! Greeting ${greeting}.` : ""}
      </span>
    </div>
  );
}
