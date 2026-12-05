import { useEffect, useId, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { business, navItems, whatsappUrl } from "../data";
import Logo from "./Logo";
import { WhatsAppIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const toggleRef = useRef(null);
  const panelRef = useRef(null);
  const menuId = useId();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return undefined;
    const main = document.getElementById("main");
    const footer = document.querySelector(".site-footer");
    const bar = document.querySelector(".header-bar");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    bar?.setAttribute("inert", "");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    const focusable = panel ? [...panel.querySelectorAll("a, button")] : [];
    const firstLink = panel?.querySelector(".mobile-links a");
    (firstLink || focusable[0])?.focus();

    function onKey(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      bar?.removeAttribute("inert");
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    function onResize() {
      if (window.innerWidth >= 960) setOpen(false);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  function closeAndFocus() {
    setOpen(false);
    toggleRef.current?.focus();
  }

  return (
    <>
    <header className="site-header">
      <div className="header-bar">
        <Logo />
        <nav className="desktop-nav" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <a
            className="header-wa"
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            <span className="wa-short">WhatsApp</span>
            <span className="wa-long">Order on WhatsApp</span>
          </a>
          <button
            ref={toggleRef}
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="menu-glyph" />
          </button>
        </div>
      </div>
    </header>

      {open && (
        <div
          id={menuId}
          ref={panelRef}
          className="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="mobile-nav-top">
            <Logo />
            <button className="menu-close" type="button" onClick={closeAndFocus}>
              Close
            </button>
          </div>
          <nav className="mobile-links" aria-label="Mobile">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <a
            className="btn btn-solid mobile-wa"
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Order on WhatsApp
          </a>
          <p className="mobile-meta">{business.city}</p>
        </div>
      )}
    </>
  );
}
