"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import { NavLinks } from "../../constants";
import Switcher from "../switcher";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const passed = NavLinks.filter(({ href }) => {
        const el = document.querySelector(href);
        return el && el.getBoundingClientRect().top < window.innerHeight * 0.45;
      });
      setCurrent(passed.length ? passed[passed.length - 1].href : "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        open ? "bg-ground" : scrolled ? "bg-ground/90 backdrop-blur-md" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-10 lg:px-14">
        <a href="#top" onClick={() => setOpen(false)} className="flex items-center gap-3 font-medium">
          <span className="block h-9 w-9 overflow-hidden rounded-full bg-white">
            <Image src="/images/BrandLogoLight.png" alt="" width={88} height={88} className="h-full w-full scale-150" priority />
          </span>
          Bishal Patgiri
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NavLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={current === href ? "true" : undefined}
              className={`py-3 text-small transition-colors hover:text-ink ${
                current === href ? "text-ink" : "text-soft"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Switcher />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="btn !min-h-11 w-11 !px-0 lg:hidden"
          >
            <FontAwesomeIcon icon={open ? faTimes : faBars} className="h-4 w-4" />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="flex h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto px-5 pt-6 sm:px-10 lg:hidden">
          {NavLinks.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-3 text-title font-medium">
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
