import {
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

function Experience() {
  const journey = [
    {
      number: "01",
      type: "Education",
      title: "Computer Science & Engineering",
      organization: "University / College",
      period: "Present",
      description:
        "Learning computer science fundamentals, programming, and software development while building practical projects.",
      icon: GraduationCap,
      tags: ["Programming", "Problem Solving", "Computer Science"],
    },
    {
      number: "02",
      type: "Development",
      title: "Frontend Development",
      organization: "Personal Projects",
      period: "Ongoing",
      description:
        "Building responsive web applications using React, JavaScript, and Tailwind CSS, with a focus on reusable components and clean UI.",
      icon: Code2,
      tags: ["React", "JavaScript", "Tailwind CSS"],
    },
    {
      number: "03",
      type: "Growth",
      title: "Continuous Learning",
      organization: "Self-Learning",
      period: "Ongoing",
      description:
        "Improving development skills by creating projects, learning new tools, and practicing programming and problem-solving.",
      icon: BriefcaseBusiness,
      tags: ["Web Development", "Git", "Learning"],
    },
  ];

  return (
    <section
      id="experience"
      className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-1/4 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-16">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            My journey
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Experience &{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              education.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
            My learning journey, development experience, and
            the steps I'm taking to grow as a developer.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute bottom-8 left-5 top-8 w-px bg-gradient-to-b from-violet-500/70 via-indigo-500/30 to-transparent sm:left-7" />

          <div className="space-y-7">
            {journey.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="group relative pl-14 sm:pl-20"
                >
                  {/* Timeline Icon */}
                  <div className="absolute left-0 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 bg-zinc-950 text-violet-300 transition duration-300 group-hover:border-violet-400 group-hover:bg-violet-500/10 sm:left-2 sm:h-12 sm:w-12">
                    <Icon size={21} />
                  </div>

                  {/* Card */}
                  <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-5 transition duration-300 hover:border-violet-400/30 hover:bg-zinc-900/80 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
                        {item.type}
                      </span>

                      <span className="flex items-center gap-2 text-xs text-zinc-500 sm:text-sm">
                        <CalendarDays size={15} />
                        {item.period}
                      </span>
                    </div>

                    <div className="mt-5 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-white sm:text-2xl">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-sm text-zinc-500">
                          {item.organization}
                        </p>
                      </div>

                      <span className="hidden text-sm font-medium text-zinc-600 sm:block">
                        {item.number}
                      </span>
                    </div>

                    <p className="mt-5 text-sm leading-7 text-zinc-400 sm:text-base">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Card */}
        <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-violet-500/[0.08] to-transparent p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-lg font-semibold text-white">
              The journey continues.
            </p>

            <p className="mt-2 text-sm leading-6 text-zinc-400">
              Focused on learning, building, and becoming a better developer.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-violet-300 transition hover:text-violet-200"
          >
            Connect with me
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Experience;