import {
  Code2,
  Palette,
  Atom,
  Wind,
  GitBranch,
  Terminal,
  Monitor,
} from "lucide-react";

function Skills() {
  const skills = [
    {
      name: "HTML5",
      category: "Frontend",
      icon: Code2,
      color: "text-orange-400",
    },
    {
      name: "CSS3",
      category: "Frontend",
      icon: Palette,
      color: "text-blue-400",
    },
    {
      name: "JavaScript",
      category: "Language",
      icon: Code2,
      color: "text-yellow-400",
    },
    {
      name: "React",
      category: "Frontend",
      icon: Atom,
      color: "text-cyan-400",
    },
    {
      name: "Tailwind CSS",
      category: "Styling",
      icon: Wind,
      color: "text-teal-400",
    },
    {
      name: "Git",
      category: "Version Control",
      icon: GitBranch,
      color: "text-orange-400",
    },
    {
      name: "GitHub",
      category: "Version Control",
      icon: Code2,
      color: "text-white",
    },
    {
      name: "Responsive Design",
      category: "UI Development",
      icon: Monitor,
      color: "text-violet-400",
    },
    {
      name: "VS Code",
      category: "Development Tool",
      icon: Terminal,
      color: "text-sky-400",
    },
  ];

  return (
    <section
      id="skills"
      className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 rounded-full bg-indigo-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-14">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            My expertise
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Skills &{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              technologies.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
            The technologies and tools I use to build
            modern, responsive, and interactive web
            applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <div
                key={skill.name}
                className="group rounded-2xl border border-white/10 bg-zinc-900/50 p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/[0.05] sm:p-6"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] transition duration-300 group-hover:border-violet-400/30 group-hover:bg-violet-500/10">
                  <Icon size={25} className={skill.color} />
                </div>

                <h3 className="text-sm font-semibold text-white sm:text-base">
                  {skill.name}
                </h3>

                <p className="mt-2 text-xs text-zinc-500 sm:text-sm">
                  {skill.category}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300">
            <Code2 size={21} />
          </div>

          <div>
            <p className="text-sm font-semibold text-white">
              Always learning
            </p>

            <p className="mt-1 text-sm text-zinc-400">
              Exploring new tools and improving my development skills.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;