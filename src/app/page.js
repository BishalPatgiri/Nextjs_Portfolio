import fs from "node:fs";
import path from "node:path";
import StackStage from "../components/stack/StackStage";
import AboutMe from "./aboutMe/AboutMe";
import Skills from "./skills";
import Projects from "./projects";
import Certifications from "./certifications";
import Contribution from "./contribution";
import ContactMe from "./contactMe";

const RESUME = "/resume/Bishal_Patgiri_Resume_Full_Stack_AI.pdf";

export default function Home() {
  // The resume button appears once the PDF exists in public/resume.
  const resume = fs.existsSync(path.join(process.cwd(), "public", RESUME)) ? RESUME : null;

  return (
    <main className="relative">
      {/* Behind everything, so the light never washes over the text. */}
      <div aria-hidden="true" className="halo pointer-events-none fixed left-1/2 top-1/2 -z-10 hidden h-[120vh] w-[80rem] -translate-x-1/2 -translate-y-1/2 lg:block" />
      <div className="relative lg:grid lg:grid-cols-[minmax(0,1fr)]">
        <StackStage />
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:pointer-events-none lg:col-start-1 lg:row-start-1 lg:px-14 [&_a]:pointer-events-auto">
          <AboutMe resume={resume} />
          <Skills />
        </div>
      </div>
      <Projects />
      <Certifications />
      <Contribution />
      <ContactMe />
    </main>
  );
}
