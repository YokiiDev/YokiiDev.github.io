import { Projects } from "../components/Projects";
import {
  linkClass,
  paragraphClass,
  SplitLayout,
  Title,
} from "../components/SplitLayout";

export default function Home() {
  return (
    <SplitLayout>
      <section className="max-w-[650px]">
        <Title>Victor.</Title>

        <p className={paragraphClass}>
          Fullstack web developer with a passion for game design. My work is
          driven by a deep passion for code and immersive storytelling.
          Currently working on "A Friend?".
        </p>

        <p className={paragraphClass}>
          Take a look at some recent{" "}
          <a href="#projects" className={linkClass}>
            work
          </a>
          , download my{" "}
          <a
            href="https://yokiidev.github.io/#"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            resume
          </a>{" "}
          or{" "}
          <a href="mailto:hello@yokii.dev" className={linkClass}>
            send me an email
          </a>
          .
        </p>

        {/* Social Links */}
        <div className="mt-[35px] text-base leading-[2] text-[#aaa49a]">
          <a
            href="https://github.com/yokiidev"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            GitHub
          </a>

          <span className="mx-[9px] text-[#77716a]">·</span>

          <a
            href="https://yokiidev.github.io/#"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Portfolio
          </a>

          <span className="mx-[9px] text-[#77716a]">·</span>

          <a href="mailto:hello@yokii.dev" className={linkClass}>
            Email
          </a>
        </div>
      </section>

      <Projects />
    </SplitLayout>
  );
}
