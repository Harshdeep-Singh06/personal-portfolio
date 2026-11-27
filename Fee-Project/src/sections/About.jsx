import {
  Code2,
  Palette,
  Rocket,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";

function About() {
  const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description:
        "Writing readable, reusable, and maintainable code.",
    },
    {
      icon: Palette,
      title: "UI & Design",
      description:
        "Creating modern interfaces with attention to detail.",
    },
    {
      icon: Rocket,
      title: "Problem Solving",
      description:
        "Turning ideas into useful digital experiences.",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            A little about{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              me.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
            I'm a developer who enjoys building beautiful,
            functional, and user-friendly web experiences.
            I love learning new technologies and turning
            creative ideas into real projects.
          </p>
        </div>

        {/* About Content */}
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Main About Card */}
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 to-zinc-950 p-7 sm:p-10 lg:col-span-3">
            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
              <GraduationCap size={28} />
            </div>

            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Learning, building, and growing.
            </h3>

            <p className="mt-5 leading-8 text-zinc-400">
              My journey in web development started with
              learning the fundamentals of HTML, CSS, and
              JavaScript. Since then, I've explored React
              and Tailwind CSS to build responsive and
              interactive websites.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              I believe the best way to improve is by
              building projects, solving problems, and
              learning something new every day. My goal
              is to create digital experiences that look
              great and work smoothly on every device.
            </p>

            <a
              href="#projects"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition hover:text-violet-200"
            >
              Explore my projects
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* Highlight Cards */}
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-2 lg:grid-cols-1">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-violet-500/[0.04]"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300 transition group-hover:bg-violet-500/20">
                    <Icon size={22} />
                  </div>

                  <h3 className="font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;