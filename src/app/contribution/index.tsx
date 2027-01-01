"use client";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import SceneBoundary, { hasWebGL } from "../../components/SceneBoundary";
import type { Day } from "./Skyline";

const Skyline = dynamic(() => import("./Skyline"), { ssr: false });

const PROFILE = "https://github.com/BishalPatgiri";
const API = "https://github-contributions-api.jogruber.de/v4/BishalPatgiri?y=all";

interface Contributions {
  total: Record<string, number>;
  contributions: Day[];
}

const plural = (n: number) => `${n} contribution${n === 1 ? "" : "s"}`;

/** Shown when WebGL is missing or fails: the same days as a flat calendar. */
const FlatCalendar = ({ days }: { days: Day[] }) => {
  const busiest = Math.max(1, ...days.map((d) => d.count));
  return (
    <div className="grid h-full grid-flow-col grid-rows-7 content-center gap-px sm:gap-1">
      {days.map((d) => (
        <div key={d.date} className="rounded-sm bg-mint" style={{ opacity: d.count ? 0.35 + 0.65 * (d.count / busiest) : 0.1 }} />
      ))}
    </div>
  );
};

const Contribution = () => {
  const root = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<Contributions | null>(null);
  const [failed, setFailed] = useState(false);
  const [year, setYear] = useState("");
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState<Day | null>(null);
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    setFlat(!hasWebGL());
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root.current);
    const abort = new AbortController();
    fetch(API, { signal: abort.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((json: Contributions) => {
        const busiest = Object.entries(json.total).sort((a, b) => b[1] - a[1])[0];
        setData(json);
        setYear(busiest[0]);
      })
      .catch(() => !abort.signal.aborted && setFailed(true));
    return () => {
      observer.disconnect();
      abort.abort();
    };
  }, []);

  const days = useMemo(
    () =>
      (data?.contributions ?? [])
        .filter((d) => d.date.startsWith(year))
        .sort((a, b) => a.date.localeCompare(b.date)),
    [data, year]
  );

  return (
    <section id="contribution">
      <div className="section">
        <h2 className="text-title">A year of code, as a skyline</h2>
        <p className="mt-4 max-w-[34rem] text-lead text-soft">
          Every block is a day on{" "}
          <a href={PROFILE} target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4 hover:text-copper">
            my GitHub
          </a>
          . Taller blocks are busier days.
        </p>

        <div ref={root} className="mt-8 h-56 sm:h-80 lg:h-[24rem]" aria-hidden="true">
          {days.length > 0 &&
            (flat ? (
              <FlatCalendar days={days} />
            ) : (
              <SceneBoundary fallback={<FlatCalendar days={days} />}>
                <Skyline days={days} running={visible} onHover={setHovered} />
              </SceneBoundary>
            ))}
        </div>

        {failed ? (
          <p className="text-soft">The contribution data did not load. You can see it on GitHub instead.</p>
        ) : (
          <div className="mt-6 flex min-h-14 flex-wrap items-center justify-between gap-6">
            <p className="text-lead">
              {!data
                ? "Loading contributions"
                : hovered
                  ? `${plural(hovered.count)} on ${new Date(`${hovered.date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}`
                  : `${plural(data.total[year])} in ${year}`}
            </p>
            {data && (
              <div className="flex flex-wrap gap-2" role="group" aria-label="Year">
                {Object.keys(data.total).map((y) => (
                  <button key={y} type="button" aria-pressed={y === year} onClick={() => setYear(y)} className={`btn !min-h-11 !px-4 ${y === year ? "btn-solid" : ""}`}>
                    {y}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Contribution;
