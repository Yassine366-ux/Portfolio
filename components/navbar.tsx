"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { navItems, profile } from "@/lib/portfolio-data";
import { useActiveSection } from "@/hooks/use-active-section";

const sectionIds = navItems.map(({ id }) => id);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const active = useActiveSection(sectionIds);
  const reduced = useReducedMotion();
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = window.localStorage.getItem("ya-portfolio-theme"); } catch { /* Theme still works without browser storage. */ }
    if (saved === "light") {
      setTheme("light");
      document.documentElement.dataset.theme = "light";
      document.documentElement.classList.remove("dark");
    }
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document.documentElement.classList.toggle("dark", next === "dark");
    try { window.localStorage.setItem("ya-portfolio-theme", next); } catch { /* Keep the current theme for this visit. */ }
  }

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
    };
    const outside = (e: PointerEvent) => {
      if (e.target instanceof Node && !menuRef.current?.contains(e.target) && !menuButton.current?.contains(e.target)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 960px)");
    const onResize = () => { if (desktop.matches) setOpen(false); };
    window.addEventListener("keydown", close);
    window.addEventListener("pointerdown", outside);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("pointerdown", outside);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="site-header">
      <nav className="nav-inner section-shell" aria-label="Primary navigation">
        <a href="#home" className="brand" aria-label={`${profile.name}, home`} onClick={() => setOpen(false)}>
          <span className="brand-mark">{profile.initials}<span>.</span></span>
          <span className="brand-name">{profile.name}</span>
        </a>
        <div className="desktop-nav">
          {navItems.map(item => (
            <a key={item.id} href={item.href} className={`nav-link ${active === item.id ? "is-active" : ""}`} aria-current={active === item.id ? "location" : undefined}>
              {active === item.id && <motion.span className="nav-active-bg" layoutId="nav-active" transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 340, damping: 32 }} />}
              <span>{item.label}</span>
            </a>
          ))}
        </div>
        <button type="button" className="theme-toggle" aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} onClick={toggleTheme}>{theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}</button>
        <a className="nav-cv" href={profile.cvHref} download><ArrowDownToLine size={15} aria-hidden="true" /> CV</a>
        <button ref={menuButton} type="button" className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
          aria-controls="mobile-navigation" onClick={() => setOpen(value => !value)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <AnimatePresence>
          {open && (
            <motion.div ref={menuRef} id="mobile-navigation" className="mobile-nav"
              initial={reduced ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reduced ? 0 : 0.2 }}>
              {navItems.map(item => <a key={item.id} href={item.href} aria-current={active === item.id ? "location" : undefined} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight size={16} aria-hidden="true" /></a>)}
              <a href={profile.cvHref} download onClick={() => setOpen(false)}>Download CV <ArrowDownToLine size={16} aria-hidden="true" /></a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
