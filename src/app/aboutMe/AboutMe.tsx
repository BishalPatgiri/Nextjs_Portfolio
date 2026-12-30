import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import { SocialMedia } from "../../constants";

const AboutMe = ({ resume }: { resume: string | null }) => (
  <>
    <section id="top" className="flex flex-col pb-20 pt-8 lg:h-svh lg:min-h-[600px] lg:justify-end lg:pb-12 lg:pt-16">
      {/* On wide screens the name sits behind the hardware, one word on each side of it. */}
      <h1 className="text-name lg:relative lg:z-0 lg:my-auto lg:flex lg:justify-between lg:whitespace-nowrap">
        <span className="block">Bishal</span> <span className="block">Patgiri</span>
      </h1>
      <div className="mt-6 lg:relative lg:z-20 lg:mt-0 lg:flex lg:items-end lg:justify-between">
        <p className="max-w-[21rem] text-lead">
          Senior software engineer and AI solutions architect.{" "}
          <span className="text-soft">I build AI features that hold up in production, and every layer underneath them.</span>
        </p>
        <div className="mt-8 flex flex-wrap gap-3 lg:mt-0">
          {resume && (
            <a href={resume} download className="btn">
              <FontAwesomeIcon icon={faDownload} className="h-4 w-4" />
              Download resume
            </a>
          )}
          <a href="#contact-me" className="btn">Get in touch</a>
          <a href="#projects" className="btn btn-solid">See projects</a>
        </div>
      </div>
    </section>

    <section
      id="about-me"
      className="scroll-mt-[calc(46svh-4rem)] py-16 lg:relative lg:z-20 lg:flex lg:min-h-svh lg:w-[46%] lg:scroll-mt-0 lg:flex-col lg:justify-center"
    >
      <h2 className="text-title">From circuits to software</h2>
      <div className="mt-8 grid gap-7 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-8">
        <Image
          src="/images/Bishal.jpg"
          alt="Bishal Patgiri, arms crossed, in a dark blazer and glasses"
          width={456}
          height={555}
          sizes="152px"
          className="h-auto w-36 rounded-2xl sm:w-full"
        />
        <div className="space-y-4 text-soft">
          <p>
            I studied electronics and communication engineering, graduated second in my programme in 2021, and
            qualified for GATE in 2022. Then I moved up the stack.
          </p>
          <p>
            For more than three years I have built end to end with Next.js, React, Node.js, Python and AWS: document
            Q&amp;A, summarization, transcription, translation and workflow automation that take manual work away.
          </p>
          <p>Right now I am shipping multi-tenant architectures, real-time notifications and payment integrations.</p>
        </div>
      </div>
      <ul className="mt-6 flex flex-wrap gap-x-7">
        {SocialMedia.map(({ src, label, link }) => (
          <li key={label}>
            <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2.5 font-medium transition-colors hover:text-copper">
              <FontAwesomeIcon icon={src} className="h-4 w-4" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  </>
);

export default AboutMe;
