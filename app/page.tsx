import Link from "next/link";
import Image from "next/image";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { LinkedinLogo } from "@phosphor-icons/react/dist/ssr/LinkedinLogo";
import { XLogo } from "@phosphor-icons/react/dist/ssr/XLogo";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import ProjectsSection from "@/components/ProjectsSection";
import GitHubContributions from "@/components/GitHubContributions";
import VideosSection from "@/components/VideosSection";
import WorkingStack from "@/components/WorkingStack";
import { contactLinks, externalLinkProps } from "@/lib/site";

const socialLinks = [
    { label: "Email", href: contactLinks.email, icon: <EnvelopeSimple size={22} aria-hidden="true" />, className: "text-ink" },
    { label: "GitHub", href: contactLinks.github, icon: <span className="size-[22px] bg-current [mask:url('/github-mark.svg')_center/contain_no-repeat]" aria-hidden="true" />, className: "social-logo--mono" },
    { label: "LinkedIn", href: contactLinks.linkedin, icon: <LinkedinLogo size={22} weight="fill" aria-hidden="true" />, className: "text-[#0a66c2]" },
    { label: "X", href: contactLinks.x, icon: <XLogo size={22} aria-hidden="true" />, className: "social-logo--mono" },
];

export default function Home() {
    return (
        <div>
            <section className="px-12 pt-20 pb-12 max-[760px]:px-5 max-[760px]:pt-10 max-[760px]:pb-8" aria-labelledby="intro-title">
                <h1 className="intro-rise relative m-0 max-w-[27ch] text-[clamp(28px,3.2vw,46px)] leading-[1.18] max-[760px]:sr-only" id="intro-title"><span className="absolute right-full" aria-hidden="true">“</span>Living life as an artist is a practice. You are either engaging in the practice or you’re not.”</h1>
                <p className="intro-rise mt-5 mb-0 text-[16px] text-muted max-[760px]:sr-only" style={{ "--i": 1 }}>Rick Rubin</p>

                <div className="mt-14 grid max-w-[960px] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-12 gap-y-8 max-[1130px]:grid-cols-1 max-[760px]:mt-0">
                    <div className="intro-rise" style={{ "--i": 2 }}>
                        <p className="m-0 max-w-[40ch] text-[16px] leading-[1.5] text-muted text-pretty">
                            I build AI products and developer tools.
                        </p>
                        <div className="mt-5 flex flex-wrap items-center gap-2.5">
                            <Link className="btn btn--primary" href="/projects">View projects</Link>
                            <a className="btn" href={contactLinks.email}>Email me</a>
                        </div>
                        <p className="mt-5 mb-0 flex items-center gap-2 text-[15px] text-muted"><span className="size-2 rounded-full bg-status" aria-hidden="true" />Open to remote work</p>
                        <nav className="mt-4 -ml-2.5 flex flex-wrap" aria-label="Social links">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    {...externalLinkProps(link.href)}
                                    aria-label={link.label}
                                    title={link.label}
                                    className={`inline-flex size-11 items-center justify-center rounded-[12px] no-underline transition-[background-color,translate,scale] duration-200 hover:-translate-y-0.5 hover:bg-surface-soft active:scale-[0.96] motion-reduce:transition-none ${link.className}`}
                                >
                                    {link.icon}
                                </a>
                            ))}
                        </nav>
                    </div>

                    <p className="intro-rise intro-bio max-[760px]:order-first" style={{ "--i": 3 }}>
                        Hi, I’m Mohit, a Full-Stack Developer who loves understanding more and more about AI and Deep Learning. I’m more of a curator than a creator, and I always find myself noticing the small details. Other than tech, I love hip-hop and cinema.
                    </p>
                </div>
            </section>

            <div className="px-12 pb-12 max-[760px]:px-3 max-[760px]:pb-6">
                <GitHubContributions />
            </div>

            <section className="section" id="experience" aria-labelledby="experience-title">
                <h2 className="section-title" id="experience-title">Experience</h2>
                <p className="section-lede">Current role, focused on frontend product work.</p>

                <article className="mt-9 grid grid-cols-[88px_minmax(0,1fr)] items-start gap-7 max-[760px]:grid-cols-1 max-[760px]:gap-5">
                    <span className="grid size-[88px] place-items-center rounded-[14px] bg-surface-soft max-[760px]:size-16">
                        <Image
                            className="theme-invert size-14 object-contain max-[760px]:size-10"
                            src="/moonshift-icon-white.svg"
                            alt="Moonshift logo"
                            width={56}
                            height={56}
                        />
                    </span>
                    <div>
                        <h3 className="m-0 text-[28px] leading-[1.15]">Frontend Developer</h3>
                        <a className="group mt-1.5 inline-flex items-center gap-1.5 text-[16px] text-muted no-underline transition-colors hover:text-ink" href="https://moonshift.io/" target="_blank" rel="noreferrer">
                            Moonshift <ArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={14} aria-hidden="true" />
                        </a>
                        <p className="mt-3 mb-0 max-w-[60ch] text-[16px] leading-[1.55] text-pretty">Building product interfaces for Moonshift, an AI app builder that turns a plain-language prompt into a deployed web app.</p>
                        <ul className="mt-5 mb-0 flex list-none flex-wrap gap-1.5 p-0" aria-label="Frontend focus areas">
                            <li className="chip">Product UI</li>
                            <li className="chip">Dashboard flows</li>
                            <li className="chip">Build and launch flows</li>
                        </ul>
                    </div>
                </article>
            </section>

            <ProjectsSection />

            <VideosSection />

            <WorkingStack />

            <section className="section py-28 max-[760px]:py-16" id="contact" aria-labelledby="contact-title">
                <p className="eyebrow">Have a project in mind?</p>
                <h2 className="m-0 max-w-[14ch] text-[clamp(34px,3.9vw,56px)] leading-[1.08]" id="contact-title">Let’s make the next useful thing.</h2>
                <p className="section-lede mt-6 mb-8 text-[18px]">Tell me what you are building, where it is stuck, and what a good outcome looks like.</p>
                <a className="btn btn--primary" href={contactLinks.email}>Start a conversation</a>
            </section>
        </div>
    );
}
