"use client";
import dynamic from "next/dynamic";
import { Component, ReactNode, useEffect, useRef, useState } from "react";
import { StackLayers } from "../../constants";
import type { StackState } from "./StackScene";

const StackScene = dynamic(() => import("./StackScene"), { ssr: false });

const hasWebGL = () => {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2"));
  } catch {
    return false;
  }
};

/** Shown when WebGL is missing or fails: the same stack, drawn with CSS. */
const FlatStack = () => (
  <div className="grid h-full place-items-center" style={{ perspective: 1200 }}>
    <div className="relative h-56 w-56" style={{ transformStyle: "preserve-3d", transform: "rotateX(58deg) rotateZ(-45deg)" }}>
      {StackLayers.map((layer, i) => (
        <div
          key={layer.id}
          className="absolute inset-0 rounded-2xl border border-mint bg-raised shadow-2xl"
          style={{ transform: `translateZ(${(StackLayers.length - i) * 34 - 110}px)` }}
        />
      ))}
    </div>
  </div>
);

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <FlatStack /> : this.props.children;
  }
}

const StackStage = () => {
  const root = useRef<HTMLDivElement>(null);
  const state = useRef<StackState>({ active: -1, open: 1, aside: 0 });
  const [mode, setMode] = useState<"loading" | "3d" | "flat">("loading");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setMode(hasWebGL() ? "3d" : "flat");
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root.current);

    // Scroll position decides which layer is pulled out and how far apart the stack sits.
    const read = () => {
      const stage = root.current.getBoundingClientRect();
      const wide = window.innerWidth >= 1024;
      const probe = wide ? window.innerHeight * 0.5 : (stage.height + window.innerHeight) / 2;
      let active = -1;
      document.querySelectorAll<HTMLElement>("[data-layer]").forEach((el, i) => {
        const box = el.getBoundingClientRect();
        if (box.top <= probe && box.bottom > probe) active = i;
      });
      const scrolled = Math.min(1, window.scrollY / (window.innerHeight * 0.7));
      state.current.active = active;
      state.current.open = active >= 0 ? 0.5 : 1 - scrolled;
      state.current.aside = active >= 0 ? 1 : scrolled;
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  const goToLayer = (index: number) =>
    document.getElementById(`layer-${StackLayers[index].id}`)?.scrollIntoView({ block: "center" });

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="sticky top-0 z-10 h-[46svh] self-start bg-ground lg:col-start-1 lg:row-start-1 lg:h-svh lg:bg-transparent"
    >
      <div className="halo absolute left-1/2 lg:hidden top-1/2 h-[120%] w-full -translate-x-1/2 -translate-y-1/2" />
      {mode === "flat" && <FlatStack />}
      {mode === "3d" && (
        <SceneBoundary>
          <StackScene state={state} running={visible} onPick={goToLayer} />
        </SceneBoundary>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ground to-transparent lg:hidden" />
      <div className="pointer-events-none absolute inset-x-0 top-full h-8 bg-gradient-to-b from-ground to-transparent lg:hidden" />
    </div>
  );
};

export default StackStage;
