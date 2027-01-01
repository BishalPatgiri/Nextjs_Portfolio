"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ProjectsList } from "../../constants";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

type Project = (typeof ProjectsList)[number];

/** A project fills the screen, then tips back into the distance as the next one slides over it. */
const Panel = ({ project }: { project: Project }) => {
  const track = useRef<HTMLLIElement>(null);
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  // Sticky panels do not move while they are pinned, so progress is read from the panel arriving on top.
  const covered = useTransform(scrollY, () => {
    const next = track.current?.nextElementSibling;
    if (!next || still || window.innerWidth < 1024) return 0;
    const own = track.current.getBoundingClientRect();
    return clamp(1 - (next.getBoundingClientRect().top - own.top) / own.height);
  });
  const arrived = useTransform(scrollY, () => {
    if (!track.current || still) return 1;
    return clamp(1 - (track.current.getBoundingClientRect().top - 80) / (window.innerHeight * 0.75));
  });
  const scale = useTransform(covered, [0, 1], [1, 0.86]);
  const tip = useTransform(covered, [0, 1], [0, -12]);
  const opacity = useTransform(covered, [0.35, 1], [1, 0.2]);
  const swing = useTransform(arrived, [0, 1], [24, 0]);

  return (
    <li ref={track} className="lg:sticky lg:top-20" style={{ perspective: 1600 }}>
      <motion.article
        style={{ scale, rotateX: tip, opacity, transformOrigin: "50% 0%" }}
        className="grid overflow-hidden rounded-3xl border border-line bg-raised lg:h-[calc(100svh-13rem)] lg:max-h-[720px] lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]"
      >
        <div className="order-2 flex flex-col justify-between gap-8 p-6 sm:p-10 lg:order-1">
          <div>
            <h3 className="text-title">{project.title}</h3>
            <p className="mt-5 max-w-[26rem] text-lead text-soft">{project.text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {project.deployed && (
              <a href={project.deployed} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                Open live site
              </a>
            )}
            <a href={project.git} target="_blank" rel="noopener noreferrer" className="btn">
              View code
            </a>
          </div>
        </div>
        <div className="order-1 grid place-items-center overflow-hidden p-5 sm:p-10 lg:order-2 lg:pl-0" style={{ perspective: 1300 }}>
          <motion.div style={{ rotateY: swing }} className="relative aspect-[16/10] w-full overflow-hidden rounded-xl shadow-2xl">
            <Image src={project.image} alt={`Screenshot of the ${project.title}`} fill sizes="(min-width: 1024px) 800px, 90vw" className="object-cover object-left-top" />
          </motion.div>
        </div>
      </motion.article>
    </li>
  );
};

const Projects = () => (
  <section id="projects">
    <div className="section">
      <h2 className="text-title">Projects</h2>
      <ul className="mt-8 space-y-6 lg:space-y-10">
        {ProjectsList.map((project) => (
          <Panel key={project.title} project={project} />
        ))}
      </ul>
    </div>
  </section>
);

export default Projects;
