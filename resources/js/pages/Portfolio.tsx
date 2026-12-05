import { Head } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import { type ReactNode, useEffect, useRef } from 'react';

import { mountScene } from '@/portfolio/scene';
import type { Degree, Experience, Link, Profile, Project, Publication, SkillGroup } from '@/types/portfolio';

type Props = {
    profile: Profile;
    links: Link[] | null;
    experience: Experience[] | null;
    projects: Project[] | null;
    skills: SkillGroup[] | null;
    education: Degree[] | null;
    publications: Publication[] | null;
};

const display = "font-['Bricolage_Grotesque',sans-serif]";

export default function Portfolio(props: Props) {
    const { profile } = props;
    const experience = props.experience ?? [];
    const projects = props.projects ?? [];

    return (
        <div className="min-h-screen bg-[#E4E8E6] font-['Atkinson_Hyperlegible',sans-serif] text-[#18262B] antialiased selection:bg-[#2647D9] selection:text-white [&_a]:outline-offset-4 [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-[#2647D9]">
            <Head title={`${profile.name}, back-end engineer`} />

            <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
                <a href="#top" className={`${display} text-lg font-bold tracking-tight`}>
                    {profile.name}
                </a>
                <nav className="flex gap-6 text-sm">
                    {experience.length > 0 && (
                        <a href="#work" className="hover:text-[#2647D9]">
                            Work
                        </a>
                    )}
                    {projects.length > 0 && (
                        <a href="#projects" className="hover:text-[#2647D9]">
                            Projects
                        </a>
                    )}
                    <a href="#contact" className="hover:text-[#2647D9]">
                        Contact
                    </a>
                </nav>
            </header>

            <Hero profile={profile} />

            <main className="mx-auto max-w-6xl px-6">
                {experience.length > 0 && <Work experience={experience} />}
                {projects.length > 0 && <Projects projects={projects} />}
                <Toolkit
                    skills={props.skills ?? []}
                    education={props.education ?? []}
                    publications={props.publications ?? []}
                />
                <Contact profile={profile} links={props.links ?? []} />
            </main>

            <footer className="mx-auto max-w-6xl px-6 pt-24 pb-10 text-sm text-[#18262B]/60">{profile.footer}</footer>
        </div>
    );
}

function Hero({ profile }: { profile: Profile }) {
    const canvas = useRef<HTMLCanvasElement>(null);

    useEffect(() => (canvas.current ? mountScene(canvas.current) : undefined), []);

    return (
        <section id="top" className="mx-auto max-w-6xl px-6">
            <div className="grid items-center gap-4 lg:grid-cols-[1.05fr_1fr]">
                <div className="pt-10 pb-6 lg:py-24">
                    <h1
                        className={`${display} text-[clamp(2.8rem,6.6vw,5.6rem)] leading-[0.92] font-extrabold tracking-[-0.035em]`}
                    >
                        {profile.headline}
                    </h1>
                    <p className="mt-8 max-w-[34rem] text-lg leading-relaxed text-[#18262B]/75">{profile.intro}</p>
                </div>
                <div className="relative -mx-6 h-[340px] sm:h-[440px] lg:mx-0 lg:h-[560px]">
                    <canvas
                        ref={canvas}
                        className="size-full"
                        role="img"
                        aria-label="A monitoring server with Laravel apps and Go health agents reporting to it"
                    />
                    <Legend />
                </div>
            </div>

            <StatusRow profile={profile} />
        </section>
    );
}

function Legend() {
    const items = [
        ['#18262B', 'Monitoring server'],
        ['#2647D9', 'Laravel app'],
        ['#2E8F62', 'Go agent, healthy'],
        ['#E8A33D', 'Go agent, degraded'],
    ];

    return (
        <ul className="absolute right-0 bottom-2 space-y-1 text-xs text-[#18262B]/70 max-sm:right-6">
            {items.map(([color, label]) => (
                <li key={label} className="flex items-center gap-2">
                    <span className="size-2 rounded-full" style={{ background: color }} />
                    {label}
                </li>
            ))}
        </ul>
    );
}

function StatusRow({ profile }: { profile: Profile }) {
    const rows = [
        { label: 'Now', value: profile.now },
        { label: 'Based in', value: profile.location },
        ...(profile.open_to ? [{ label: 'Open to', value: profile.open_to, live: true }] : []),
    ];

    return (
        <dl className="grid border-y-2 border-[#18262B] sm:auto-cols-fr sm:grid-flow-col">
            {rows.map((row) => (
                <div
                    key={row.label}
                    className="flex items-baseline gap-3 py-4 sm:px-4 sm:first:pl-0 [&+&]:border-t sm:[&+&]:border-t-0 sm:[&+&]:border-l border-[#18262B]/20"
                >
                    <dt className="text-sm text-[#18262B]/60">{row.label}</dt>
                    <dd className="flex items-center gap-2 font-bold">
                        {row.live && (
                            <span className="relative flex size-2">
                                <span className="absolute inset-0 animate-ping rounded-full bg-[#2E8F62] motion-reduce:hidden" />
                                <span className="relative size-2 rounded-full bg-[#2E8F62]" />
                            </span>
                        )}
                        {row.value}
                    </dd>
                </div>
            ))}
        </dl>
    );
}

function Heading({ children }: { children: ReactNode }) {
    return <h2 className={`${display} mb-12 text-4xl font-bold tracking-tight sm:text-5xl`}>{children}</h2>;
}

function Work({ experience }: { experience: Experience[] }) {
    return (
        <section id="work" className="scroll-mt-8 pt-32">
            <Heading>Where I’ve worked</Heading>
            <ol>
                {experience.map((job) => (
                    <li
                        key={job.id}
                        className="grid gap-x-10 gap-y-3 border-t border-[#18262B]/20 py-10 md:grid-cols-[11rem_1fr]"
                    >
                        <p className="text-sm text-[#18262B]/60">{job.period}</p>
                        <div className="max-w-[44rem]">
                            <h3 className={`${display} text-2xl font-bold`}>{job.company}</h3>
                            <p className="mt-1 text-[#18262B]/70">
                                {job.role}
                                {job.note && `, ${job.note}`}
                            </p>
                            <ul className="mt-5 space-y-3 leading-relaxed">
                                {(job.points ?? []).map((point) => (
                                    <li key={point} className="relative pl-5">
                                        <span className="absolute top-[0.7em] left-0 h-0.5 w-2.5 bg-[#2647D9]" />
                                        {point}
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-5 text-sm text-[#18262B]/60">{(job.tech ?? []).join(', ')}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}

function Projects({ projects }: { projects: Project[] }) {
    return (
        <section id="projects" className="scroll-mt-8 pt-32">
            <Heading>Things I’ve shipped</Heading>
            <ul>
                {projects.map((project) => (
                    <li
                        key={project.id}
                        className="border-t border-[#18262B]/20 first:border-t-2 first:border-[#18262B]"
                    >
                        <a
                            href={project.url ?? undefined}
                            target="_blank"
                            rel="noreferrer"
                            className="group grid gap-x-10 gap-y-3 py-9 md:grid-cols-[1fr_1fr]"
                        >
                            <h3
                                className={`${display} flex items-start gap-2 text-3xl leading-tight font-bold tracking-tight transition-colors group-hover:text-[#2647D9] sm:text-4xl`}
                            >
                                {project.title}
                                <ArrowUpRight className="mt-1 size-6 shrink-0 opacity-30 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                            </h3>
                            <div className="max-w-[34rem]">
                                <p className="leading-relaxed">{project.description}</p>
                                <p className="mt-3 text-sm text-[#18262B]/60">{(project.tech ?? []).join(', ')}</p>
                            </div>
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}

function Toolkit({
    skills,
    education,
    publications,
}: {
    skills: SkillGroup[];
    education: Degree[];
    publications: Publication[];
}) {
    if (skills.length + education.length + publications.length === 0) return null;

    return (
        <section className="grid gap-16 pt-32 lg:grid-cols-[1.3fr_1fr]">
            <div>
                {skills.length > 0 && (
                    <>
                        <Heading>What I work with</Heading>
                        <dl className="space-y-5">
                            {skills.map((skill) => (
                                <div key={skill.id} className="grid gap-1 sm:grid-cols-[7rem_1fr]">
                                    <dt className="text-[#18262B]/60">{skill.name}</dt>
                                    <dd className="font-bold">{(skill.items ?? []).join(', ')}</dd>
                                </div>
                            ))}
                        </dl>
                    </>
                )}
            </div>

            <div className="space-y-12 lg:pt-24">
                {education.length > 0 && (
                    <div>
                        <h3 className={`${display} mb-4 text-xl font-bold`}>Studied</h3>
                        <ul className="space-y-4">
                            {education.map((ed) => (
                                <li key={ed.id}>
                                    <p className="font-bold">{ed.title}</p>
                                    <p className="text-[#18262B]/70">
                                        {[ed.school, ed.period, ed.grade].filter(Boolean).join(', ')}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                {publications.length > 0 && (
                    <div>
                        <h3 className={`${display} mb-4 text-xl font-bold`}>Published</h3>
                        <ul className="space-y-4">
                            {publications.map((paper) => (
                                <li key={paper.id}>
                                    <a
                                        href={paper.url ?? undefined}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="group block"
                                    >
                                        <p className="font-bold underline decoration-[#2647D9]/40 underline-offset-4 group-hover:decoration-[#2647D9]">
                                            {paper.title}
                                        </p>
                                        <p className="mt-1 text-[#18262B]/70">{paper.venue}</p>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </section>
    );
}

function Contact({ profile, links }: { profile: Profile; links: Link[] }) {
    return (
        <section id="contact" className="scroll-mt-8 pt-40">
            <p className="max-w-[32rem] text-lg leading-relaxed">
                Have a system that needs building, rescuing or upgrading? Send me an email.
            </p>
            <a
                href={`mailto:${profile.email}`}
                className={`${display} mt-6 block text-[clamp(2.2rem,8.5vw,7.5rem)] leading-none font-extrabold tracking-[-0.04em] break-words transition-colors hover:text-[#2647D9]`}
            >
                {profile.email}
            </a>
            <div className="mt-10 flex gap-8 border-t-2 border-[#18262B] pt-5">
                {links.map((link) => (
                    <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-bold hover:text-[#2647D9]"
                    >
                        {link.label}
                    </a>
                ))}
            </div>
        </section>
    );
}
