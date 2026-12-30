"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight, faFilePdf } from "@fortawesome/free-solid-svg-icons";
import { certificates } from "../../constants";

const Certifications = () => {
  const [current, setCurrent] = useState(0);
  const swipe = useRef<number | null>(null);
  const certificate = certificates[current];

  const count = certificates.length;
  const select = (index: number) => setCurrent((index + count) % count);

  const endSwipe = (x: number) => {
    const moved = x - (swipe.current ?? x);
    swipe.current = null;
    if (Math.abs(moved) > 40) select(current - Math.sign(moved));
  };

  return (
    <section id="certifications" className="overflow-x-clip">
      <div className="section">
        <h2 className="text-title">Certificates</h2>
        <p className="mt-4 max-w-[34rem] text-lead text-soft">
          Second in my electronics programme, GATE 2022 qualified, and {certificates.length} certificates you can open
          and check.
        </p>

        <ul
          className="relative mt-10 h-52 touch-pan-y select-none sm:h-72"
          style={{ perspective: 1300 }}
          onPointerDown={(e) => (swipe.current = e.clientX)}
          onPointerUp={(e) => endSwipe(e.clientX)}
          onPointerCancel={() => (swipe.current = null)}
        >
          {certificates.map(({ name, preview }, i) => {
            // Shortest way round, so the row has cards on both sides of the current one.
            const offset = ((i - current + count + Math.floor(count / 2)) % count) - Math.floor(count / 2);
            const side = Math.sign(offset);
            const distance = Math.abs(offset);
            const hidden = distance > 4;
            return (
              <li
                key={preview}
                className="absolute left-1/2 top-0 -ml-[7.5rem] w-60 transition-[transform,opacity] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] sm:-ml-40 sm:w-80"
                style={{
                  zIndex: 20 - distance,
                  opacity: hidden ? 0 : 1,
                  visibility: hidden ? "hidden" : "visible",
                  transform: distance
                    ? `translateX(${side * (46 + distance * 34)}%) translateZ(${-90 - distance * 50}px) rotateY(${side * -52}deg)`
                    : "none",
                }}
              >
                <button
                  type="button"
                  onClick={() => select(i)}
                  aria-pressed={offset === 0}
                  aria-label={name}
                  className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-white shadow-2xl"
                >
                  <Image
                    src={`/certificates/previews/${preview}.webp`}
                    alt=""
                    width={450}
                    height={338}
                    draggable={false}
                    className="max-h-full w-full object-contain"
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 flex flex-col items-center gap-4 text-center">
          <div aria-live="polite" className="min-h-20">
            <h3 className="mx-auto max-w-[34ch] text-heading">{certificate.name}</h3>
            <p className="mt-2 text-soft">
              {certificate.issuer}
              {certificate.date && `, ${certificate.date}`}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => select(current - 1)} aria-label="Previous certificate" className="btn w-12 !px-0">
              <FontAwesomeIcon icon={faChevronLeft} className="h-4 w-4" />
            </button>
            <a
              href={encodeURI(`/certificates/${certificate.file}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid"
            >
              <FontAwesomeIcon icon={faFilePdf} className="h-4 w-4" />
              Open certificate
            </a>
            <button type="button" onClick={() => select(current + 1)} aria-label="Next certificate" className="btn w-12 !px-0">
              <FontAwesomeIcon icon={faChevronRight} className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
