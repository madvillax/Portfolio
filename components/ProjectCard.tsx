import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { GithubLogo } from "@phosphor-icons/react/dist/ssr/GithubLogo";
import type { Project } from "@/data/projects";

// Mirrors .project-grid: one column up to 900px (with the 240px sidebar from
// 761px), then two columns until the page stops growing at 1500px.
const singleColumnSizes = "(max-width: 760px) calc(100vw - 72px), (max-width: 900px) calc(100vw - 392px)";
const cardSizes = `${singleColumnSizes}, (max-width: 1500px) calc(50vw - 238px), 512px`;
const leadSizes = `${singleColumnSizes}, (max-width: 1500px) calc(60vw - 282px), 618px`;

type ProjectCardProps = {
    project: Project;
    lead?: boolean;
    priorityImage?: boolean;
};

function hasLink(value: string) {
    return value.startsWith("http");
}

export default function ProjectCard({ project, lead = false, priorityImage = false }: ProjectCardProps) {
    const primaryLink = hasLink(project.link) ? project.link : null;
    const sourceLink = hasLink(project.github) && project.github !== project.link ? project.github : null;
    const destination = primaryLink ?? sourceLink;
    const preview = (
        <div className="project-card__image">
            {project.image ? (
                <Image
                    src={project.image}
                    alt={`${project.title} project preview`}
                    fill
                    sizes={lead ? leadSizes : cardSizes}
                    loading={priorityImage ? "eager" : "lazy"}
                    fetchPriority={priorityImage ? "high" : undefined}
                    className="object-contain"
                />
            ) : null}
        </div>
    );

    return (
        <article className={`project-card${lead ? " project-card--lead" : ""}`}>
            <div className="project-card__media" style={{ "--project-color": project.accentColor }}>
                {destination ? (
                    // The title links to the same place, so keep this copy out of the tab order.
                    <a className="block no-underline" href={destination} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                        {preview}
                    </a>
                ) : preview}
            </div>

            <div className="project-card__body">
                <div className="project-card__details">
                    <p className="project-card__category">{project.category.join(" / ")}</p>
                    <h3 className="project-card__title">
                        {destination ? (
                            <a href={destination} target="_blank" rel="noreferrer" className="no-underline">{project.title}</a>
                        ) : project.title}
                    </h3>
                    <p className="project-card__description">{project.description}</p>
                    <ul className="project-card__stack" aria-label={`${project.title} technologies`}>
                        {project.tech.map((technology, index) => <li className="chip" key={`${technology}-${index}`}>{technology}</li>)}
                    </ul>
                </div>

                <div className="project-card__links">
                    {destination ? (
                        <a className="project-card__link" href={destination} target="_blank" rel="noreferrer" aria-label={`View ${project.title} project`}>
                            View project <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
                        </a>
                    ) : null}
                    {sourceLink ? (
                        <a className="project-card__link project-card__link--source" href={sourceLink} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source on GitHub`}>
                            <GithubLogo size={15} weight="regular" aria-hidden="true" /> GitHub
                        </a>
                    ) : null}
                </div>
            </div>
        </article>
    );
}
