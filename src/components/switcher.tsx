"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

const ThemeToggler = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const dark = !mounted || resolvedTheme !== "light";
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="btn !min-h-11 w-11 !px-0"
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
    >
      <FontAwesomeIcon icon={dark ? faSun : faMoon} className="h-4 w-4" />
    </button>
  );
};

export default ThemeToggler;
