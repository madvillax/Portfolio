import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr/ArrowLeft";
import { ProjectList } from "@/components/ProjectsSection";
import CountBadge from "@/components/CountBadge";
import { projects } from "@/data/projects";
import { contactLinks } from "@/lib/site";

export const metadata: Metadata = {
    title: "Projects",
    description: "Selected AI, full-stack, and frontend projects by Mohit Sharma.",
};

export default function ProjectsPage() {
    return (
        <div>
            <header className="px-12 pt-10 pb-10 max-[760px]:px-5 max-[760px]:pt-6 max-[760px]:pb-8">
                <Link className="group mb-12 inline-flex min-h-9 items-center gap-2 text-[15px] text-muted no-underline transition-colors hover:text-ink" href="/"><ArrowLeft className="transition-transform duration-200 group-hover:-translate-x-0.5" size={14} aria-hidden="true" /> Home</Link>
                <p className="eyebrow intro-rise">Work index</p>
                <div className="intro-rise flex items-baseline gap-4" style={{ "--i": 1 }}>
                    <h1 className="m-0 text-[clamp(36px,3.9vw,56px)] leading-[1.08]">Projects</h1>
                    <CountBadge className="text-[20px]" count={projects.length} label="projects" />
                </div>
                <p className="intro-rise mt-5 mb-0 max-w-[52ch] text-balance text-[18px] leading-[1.5] text-muted" style={{ "--i": 2 }}>A focused collection of AI products, developer tools, and full-stack experiments.</p>
            </header>

            <section className="intro-rise px-12 pb-16 max-[760px]:px-5 max-[760px]:pb-8" style={{ "--i": 3 }} aria-labelledby="project-list-title">
                <h2 className="sr-only" id="project-list-title">Project list</h2>
                <ProjectList items={projects} prioritizeFirstImage />
            </section>

            <section className="section flex items-center justify-between gap-6 max-[760px]:flex-col max-[760px]:items-start" aria-labelledby="project-contact-title">
                <div>
                    <p className="eyebrow">Available for thoughtful work</p>
                    <h2 className="section-title" id="project-contact-title">Want to build something together?</h2>
                </div>
                <a className="btn btn--primary" href={contactLinks.email}>
                    Send an email
                </a>
            </section>
        </div>
    );
}
