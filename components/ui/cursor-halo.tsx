"use client";

import { useEffect, useRef } from "react";
import { motion, useSpring } from "framer-motion";

const spring = { stiffness: 540, damping: 34, mass: 0.58 };
const interactive = "a[href],button:enabled,summary,[role=button],.tech-tile";

export function CursorHalo() {
  const halo = useRef<HTMLDivElement>(null);
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  useEffect(() => {
    const node = halo.current;
    if (!node) return;
    const media = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)",
    );
    const hide = () => {
      node.removeAttribute("data-active");
      x.stop();
      y.stop();
    };
    const follow = (event: PointerEvent) => {
      if (
        event.pointerType !== "mouse" ||
        !(event.target instanceof Element) ||
        event.target.closest("dialog,input,textarea,[contenteditable=true]")
      ) {
        hide();
        return;
      }
      // Jump on entry so the ring never flies in from the previous position.
      if (!node.dataset.active) {
        x.jump(event.clientX);
        y.jump(event.clientY);
      } else {
        x.set(event.clientX);
        y.set(event.clientY);
      }
      const state =
        event.buttons & 1
          ? "pressed"
          : event.target.closest(interactive)
            ? "hover"
            : "idle";
      if (node.dataset.active !== state) node.dataset.active = state;
    };
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === "Tab" || event.key === "Escape") hide();
    };
    let listeners: AbortController | undefined;
    const configure = () => {
      listeners?.abort();
      hide();
      if (!media.matches) return;
      listeners = new AbortController();
      const options = { passive: true, signal: listeners.signal };
      for (const type of [
        "pointermove",
        "pointerdown",
        "pointerup",
        "pointerover",
      ] as const) {
        window.addEventListener(type, follow, options);
      }
      document.documentElement.addEventListener("pointerleave", hide, options);
      window.addEventListener("pointercancel", hide, options);
      window.addEventListener("blur", hide, options);
      window.addEventListener("keydown", keyboard, options);
      document.addEventListener("visibilitychange", hide, options);
    };
    configure();
    media.addEventListener("change", configure);
    return () => {
      listeners?.abort();
      media.removeEventListener("change", configure);
    };
  }, [x, y]);

  return (
    <motion.div
      ref={halo}
      aria-hidden="true"
      className="cursor-halo"
      style={{ x, y }}
    />
  );
}
