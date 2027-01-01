import {
    siBaseui,
    siBun,
    siDrizzle,
    siFastapi,
    siNextdotjs,
    siNodedotjs,
    siPostgresql,
    siPython,
    siReact,
    siRedux,
    siSqlite,
    siTailwindcss,
    siTurso,
    siTypescript,
    siVercel,
} from "simple-icons";

const stack = [
    {
        label: "Core",
        tools: [
            { name: "TypeScript", icon: siTypescript },
            { name: "Python", icon: siPython },
            { name: "React", icon: siReact },
            { name: "Next.js", icon: siNextdotjs },
            { name: "Redux", icon: siRedux },
        ],
    },
    {
        label: "Backend",
        tools: [
            { name: "Bun.js", icon: siBun },
            { name: "Node.js", icon: siNodedotjs },
            { name: "FastAPI", icon: siFastapi },
            { name: "SQLite", icon: siSqlite },
            { name: "Turso", icon: siTurso },
            { name: "Drizzle", icon: siDrizzle },
            { name: "Postgres", icon: siPostgresql },
        ],
    },
    {
        label: "AI systems",
        tools: [
            { name: "Vercel AI SDK", icon: siVercel },
            { name: "Trigger.dev", icon: null },
            { name: "Vercel eve", icon: siVercel },
            { name: "mastra", icon: null },
        ],
    },
    {
        label: "Interface",
        tools: [
            { name: "Tailwind CSS", icon: siTailwindcss },
            { name: "base-ui", icon: siBaseui },
        ],
    },
];

export default function WorkingStack() {
    return (
        <section className="section" aria-labelledby="stack-title">
            <h2 className="section-title" id="stack-title">Working stack</h2>
            <p className="section-lede">Tools I use to move from idea to shipped product.</p>
            <dl className="mt-9 mb-0 grid gap-y-7">
                {stack.map((group) => (
                    <div className="grid grid-cols-[150px_minmax(0,1fr)] items-start gap-x-7 gap-y-3 max-[760px]:grid-cols-1" key={group.label}>
                        <dt className="text-[16px] leading-[21px] text-muted">{group.label}</dt>
                        <dd className="m-0">
                            <ul className="m-0 flex list-none flex-wrap gap-x-7 gap-y-3 p-0">
                                {group.tools.map((tool) => (
                                    <li className="inline-flex items-center gap-2.5 text-[17px] leading-tight" key={tool.name}>
                                        {tool.icon ? <svg className="size-[18px] shrink-0 text-muted" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={tool.icon.path} /></svg> : null}
                                        {tool.name}
                                    </li>
                                ))}
                            </ul>
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
