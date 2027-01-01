import Link from "next/link";
import CountBadge from "@/components/CountBadge";
import ProjectCard from "@/components/ProjectCard";
import { projects, type Project } from "@/data/projects";

// Keep the homepage selection separate from the complete project archive.
const convo: Project = {
    id: 6,
    title: "Convo",
    description: "A local-first terminal RAG assistant that lets you select a file and chat with it, with answers grounded in your documents.",
    longDescription: "A local-first terminal RAG assistant for chatting with selected files.",
    tech: ["Python", "Textual", "PostgreSQL", "pgvector"],
    category: ["AI", "Developer Tools"],
    year: 2026,
    color: "#ffad00",
    accentColor: "#ffcf70",
    image: "/convo.png",
    link: "https://convo.bemohit.dev",
    github: "https://github.com/madvillax/convo",
    featured: true,
};

const homepageProjects = projects.map((project) => project.title === "Kropify" ? convo : project);

type ProjectListProps = {
    items: Project[];
    /** Set when the list opens the page, so its first image is the largest paint. */
    prioritizeFirstImage?: boolean;
};

export function ProjectList({ items, prioritizeFirstImage = false }: ProjectListProps) {
    return (
        <div className="project-grid">
            {items.map((project, index) => (
                <ProjectCard
                    key={project.id}
                    project={project}
                    lead={index === 0 && items.length % 2 === 1}
                    priorityImage={prioritizeFirstImage && index === 0}
                />
            ))}
        </div>
    );
}

export default function ProjectsSection() {
    return (
        <section className="section" id="work" aria-labelledby="selected-projects">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
                <div>
                    <div className="flex items-baseline gap-3">
                        <h2 className="section-title" id="selected-projects">Projects</h2>
                        <CountBadge className="text-[17px]" count={homepageProjects.length} label="projects" />
                    </div>
                    <p className="section-lede">AI products, developer tools, and interfaces built around real problems.</p>
                </div>
                <Link className="btn" href="/projects">All projects</Link>
            </div>
            <ProjectList items={homepageProjects} />
        </section>
    );
}
