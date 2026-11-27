import {
  ArrowUpRight,
  ExternalLink,
  FolderCode,
} from "lucide-react";

function Projects() {
  const projects = [
    {
      number: "01",
      title: "Crypto Check",
      category: "Web Application",
      description:
        "A cryptocurrency dashboard to explore coins, check live prices, compare market caps, and view price charts.",
      technologies: ["React", "JavaScript", "Tailwind CSS", "API"],
      color: "from-violet-500/20 to-indigo-500/5",
      label: "CRYPTO",
      github: "https://github.com/",
      demo: "",
    },
    {
      number: "02",
      title: "Vasudhara",
      category: "Website Design",
      description:
        "A modern and responsive website with thoughtfully designed sections, smooth animations, and an engaging user experience.",
      technologies: ["React", "Tailwind CSS", "GSAP"],
      color: "from-emerald-500/20 to-teal-500/5",
      label: "VASUDHARA",
      github: "https://github.com/",
      demo: "",
    },
    {
      number: "03",
      title: "Developer Portfolio",
      category: "Personal Website",
      description:
        "A personal portfolio showcasing development skills, selected projects, and contact information in a modern interface.",
      technologies: ["React", "JavaScript", "Tailwind CSS"],
      color: "from-pink-500/20 to-violet-500/5",
      label: "PORTFOLIO",
      github: "https://github.com/",
      demo: "",
    },
  ];

  return (
    <section
      id="projects"
      className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
              Selected work
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Featured{" "}
              <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                projects.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
              A selection of projects where I've turned ideas
              into interactive digital experiences.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <FolderCode size={18} className="text-violet-400" />
            <span>03 Projects</span>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/50 transition duration-300 hover:-translate-y-2 hover:border-violet-400/30"
            >
              {/* Project Preview */}
              <div
                className={`relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br ${project.color}`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.12),transparent_65%)]" />

                <div className="absolute left-5 top-5 rounded-lg border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-zinc-300 backdrop-blur-md">
                  {project.category}
                </div>

                <span className="select-none text-4xl font-black tracking-widest text-white/10 transition duration-500 group-hover:scale-110 group-hover:text-white/20 sm:text-5xl">
                  {project.label}
                </span>

                <span className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white transition duration-300 group-hover:bg-violet-500">
                  <ArrowUpRight size={21} />
                </span>

                <span className="absolute bottom-5 left-5 text-xs font-medium tracking-widest text-white/50">
                  PROJECT / {project.number}
                </span>
              </div>

              {/* Project Details */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-bold text-white transition group-hover:text-violet-300">
                    {project.title}
                  </h3>

                  <span className="text-sm text-zinc-600">
                    {project.number}
                  </span>
                </div>

                <p className="mt-3 min-h-20 text-sm leading-7 text-zinc-400">
                  {project.description}
                </p>

                {/* Technology Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-zinc-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="mt-7 flex gap-3 border-t border-white/10 pt-5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-violet-400/40 hover:text-white"
                  >
                    <FolderCode size={16} />
                    Source Code
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-violet-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-400"
                    >
                      Live Demo
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center sm:p-8">
          <p className="text-lg font-semibold text-white">
            Have an interesting project in mind?
          </p>

          <p className="mt-2 text-sm text-zinc-400">
            Let's turn your idea into something meaningful.
          </p>

          <a
            href="#contact"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition hover:text-violet-200"
          >
            Let's talk
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;