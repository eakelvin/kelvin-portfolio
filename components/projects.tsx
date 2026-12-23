import { ArrowRight, Github, Globe } from "lucide-react";
import { projects } from "@/utils/data";

export function Projects() {
    return (
        <section id="projects" className="mb-20 scroll-mt-28 md:mb-24 lg:mb-28 lg:scroll-mt-24">
            <div className="sticky top-16 z-20 -mx-6 mb-6 w-screen bg-slate-900/75 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
                    Projects
                </h2>
            </div>
            <ul className="group/list">
                {projects.map((project) => {
                    const isComingSoon = project.status.toLowerCase().includes("coming");
                    const primaryHref = project.website || project.github;

                    return (
                        <li
                            key={project.title}
                            className={`mb-12 last:mb-0 ${isComingSoon ? "opacity-55" : ""}`}
                        >
                            <div className="group relative grid gap-3 pb-1 transition-all sm:grid-cols-8 sm:gap-8 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
                                <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">
                                    {project.status}
                                </header>
                                <div className="z-10 sm:col-span-6">
                                    <h3 className="font-medium leading-snug text-slate-200">
                                        {primaryHref ? (
                                            <a
                                                className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
                                                href={primaryHref}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                <span>
                                                    {project.title}
                                                    <ArrowRight className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px" />
                                                </span>
                                            </a>
                                        ) : (
                                            <span className="text-base leading-tight text-slate-200">
                                                {project.title}
                                            </span>
                                        )}
                                    </h3>
                                    <p className="mt-2 text-sm leading-normal text-slate-400">
                                        {project.description}
                                    </p>
                                    {(project.website || project.github) && (
                                        <div className="mt-3 flex items-center gap-4">
                                            {project.website && (
                                                <a
                                                    href={project.website}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-teal-300 transition-colors"
                                                >
                                                    <Globe className="h-3.5 w-3.5" />
                                                    Website
                                                </a>
                                            )}
                                            {project.github && (
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-teal-300 transition-colors"
                                                >
                                                    <Github className="h-3.5 w-3.5" />
                                                    GitHub
                                                </a>
                                            )}
                                        </div>
                                    )}
                                    <ul className="mt-3 flex flex-wrap" aria-label="Technologies">
                                        {project.technologies.map((tech) => (
                                            <li key={tech} className="mr-1.5 mt-2">
                                                <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                                                    {tech}
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}
