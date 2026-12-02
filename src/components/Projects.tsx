import { GITHUB_URL, projects } from "../data/projects";
import { linkClass } from "./SplitLayout";

/** Same size as the intro paragraphs (paragraphClass). */
const textSize = "text-base min-[481px]:text-[1.1rem]";

export function Projects() {
  return (
    <section
      id="projects"
      className={`@container mt-10 scroll-mt-8 min-[801px]:mt-[clamp(16px,4vh,48px)] ${textSize}`}
    >
      <div className="flex items-baseline justify-between gap-4 pb-3 min-[801px]:pb-[clamp(8px,1.6vh,16px)]">
        <h2 className="font-normal">Projects</h2>
        <a
          href={`${GITHUB_URL}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkClass} shrink-0`}
        >
          See more
        </a>
      </div>

      <ul className="border-t border-[#3a3735]">
        {projects.map((project) => (
          <li key={project.name} className="border-b border-[#3a3735]">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-0.5 py-3.5 leading-[1.6] min-[801px]:py-[clamp(8px,1.8vh,18px)] @min-[620px]:flex-row @min-[620px]:items-baseline @min-[620px]:justify-between @min-[620px]:gap-8"
            >
              <h3 className="shrink-0 font-normal transition-colors duration-200 group-hover:text-white">
                {project.name}
              </h3>
              <p className="text-[#aaa49a] transition-colors duration-200 group-hover:text-[#d2cec7] @min-[620px]:text-right">
                {project.description}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
