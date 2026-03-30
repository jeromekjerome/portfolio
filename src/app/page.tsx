import Link from "next/link";

const projects = [
  {
    name: "attorney-malpractice-ai-consultant",
    url: "https://github.com/jeromekjerome/attorney-malpractice-ai-consultant",
    description:
      "AI-powered Legal Malpractice consultant. Node.js + Neon PostgreSQL (pgvector) + OpenAI RAG architecture analyzing NY malpractice case law.",
    tags: ["Node.js", "RAG", "pgvector", "OpenAI"],
    category: "Legal AI",
  },
  {
    name: "AI-Appeal-Record-Assistant",
    url: "https://github.com/jeromekjerome/AI-Appeal-Record-Assistant",
    description:
      "Python tool that streamlines construction of legal records for New York appellate proceedings (NYSCEF).",
    tags: ["Python", "Legal Tech", "NYSCEF"],
    category: "Legal AI",
  },
  {
    name: "ai-panel-analyzer-py",
    url: "https://github.com/jeromekjerome/ai-panel-analyzer-py",
    description:
      "Interactive web app simulating a panel of AI legal experts analyzing and debating legal scenarios. Implemented in Python and PHP.",
    tags: ["Python", "PHP", "Multi-model AI"],
    category: "Legal AI",
  },
  {
    name: "appforge",
    url: "https://github.com/jeromekjerome/appforge",
    description:
      "Interview-driven app spec generator and build request platform powered by Claude. Turns a conversation into a production-ready spec.",
    tags: ["Claude API", "AI Tooling", "HTML"],
    category: "AI Tools",
  },
  {
    name: "youtube-linkedin-publisher",
    url: "https://github.com/jeromekjerome/youtube-linkedin-publisher",
    description:
      "Automated content distribution pipeline: pulls YouTube content and publishes to LinkedIn.",
    tags: ["Node.js", "Automation", "APIs"],
    category: "AI Tools",
  },
  {
    name: "greenmatch",
    url: "https://github.com/jeromekjerome/greenmatch",
    description:
      "AI-powered personalized smoothie recommender for wellness QSRs. Matches customers to ideal drinks based on preferences and nutrition goals.",
    tags: ["JavaScript", "AI", "QSR"],
    category: "Wellness AI",
  },
  {
    name: "freshcast",
    url: "https://github.com/jeromekjerome/freshcast",
    description:
      "AI produce demand forecasting and waste reduction platform for wellness quick-service restaurants.",
    tags: ["JavaScript", "Forecasting", "AI"],
    category: "Wellness AI",
  },
  {
    name: "pulsepass",
    url: "https://github.com/jeromekjerome/pulsepass",
    description:
      "AI loyalty and repeat-visit engine for juice bars. Personalizes rewards and nudges to drive return customers.",
    tags: ["JavaScript", "Loyalty", "AI"],
    category: "Wellness AI",
  },
];

const categoryColors: Record<string, string> = {
  "Legal AI": "text-violet-400 border-violet-800 bg-violet-950/40",
  "AI Tools": "text-sky-400 border-sky-800 bg-sky-950/40",
  "Wellness AI": "text-emerald-400 border-emerald-800 bg-emerald-950/40",
};

const tagColors: Record<string, string> = {
  "Legal AI": "bg-violet-950 text-violet-300",
  "AI Tools": "bg-sky-950 text-sky-300",
  "Wellness AI": "bg-emerald-950 text-emerald-300",
};

const categories = ["Legal AI", "AI Tools", "Wellness AI"];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-10 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="font-mono text-sm font-semibold tracking-tight text-zinc-100">
            JWD
          </span>
          <nav className="flex items-center gap-6 text-sm text-zinc-400">
            <a href="#about" className="hover:text-zinc-100 transition-colors">
              About
            </a>
            <a
              href="#projects"
              className="hover:text-zinc-100 transition-colors"
            >
              Projects
            </a>
            <a
              href="https://github.com/jeromekjerome"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-zinc-100 transition-colors"
            >
              GitHub
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-20">
        {/* Hero */}
        <section className="mb-24">
          <p className="mb-3 font-mono text-sm text-emerald-400 tracking-widest uppercase">
            AI Strategies NYC · New York City
          </p>
          <h1 className="mb-5 text-5xl font-bold tracking-tight text-zinc-50 sm:text-6xl">
            Jerome W. Dewald
          </h1>
          <p className="max-w-2xl text-xl leading-relaxed text-zinc-400">
            AI engineer and strategist building intelligent tools for{" "}
            <span className="text-violet-400">legal tech</span>,{" "}
            <span className="text-emerald-400">wellness</span>, and{" "}
            <span className="text-sky-400">automation</span>. I turn complex
            workflows into AI-native products.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://github.com/jeromekjerome"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              jeromekjerome
            </a>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mb-24 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-semibold text-zinc-100">About</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-widest text-zinc-500">
                Background
              </h3>
              <p className="leading-relaxed text-zinc-400">
                I&apos;ve been building with computers since the era of the
                IMSAI 8080. Today I run{" "}
                <span className="text-zinc-200">AI Strategies NYC</span>,
                applying large language models and AI infrastructure to hard
                real-world problems in law and business.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-widest text-zinc-500">
                Focus Areas
              </h3>
              <ul className="space-y-2 text-zinc-400">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-violet-400">▸</span>
                  <span>AI-native legal tools — RAG, case analysis, intake</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-emerald-400">▸</span>
                  <span>Wellness QSR automation — demand forecasting, loyalty</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-sky-400">▸</span>
                  <span>Content & distribution pipelines powered by AI</span>
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-widest text-zinc-500">
                Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Node.js",
                  "Python",
                  "TypeScript",
                  "OpenAI",
                  "Claude API",
                  "Neon / pgvector",
                  "PostgreSQL",
                  "Next.js",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-widest text-zinc-500">
                Location
              </h3>
              <p className="text-zinc-400">
                New York City, NY
                <br />
                <span className="text-zinc-500">Available for consulting and collaboration</span>
              </p>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mb-24 scroll-mt-20">
          <h2 className="mb-8 text-2xl font-semibold text-zinc-100">
            Projects
          </h2>

          {categories.map((cat) => (
            <div key={cat} className="mb-12">
              <div
                className={`mb-4 inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${categoryColors[cat]}`}
              >
                {cat}
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {projects
                  .filter((p) => p.category === cat)
                  .map((project) => (
                    <a
                      key={project.name}
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 transition-all hover:border-zinc-600 hover:bg-zinc-900"
                    >
                      <div className="mb-3 flex items-start justify-between gap-2">
                        <h3 className="font-mono text-sm font-semibold text-zinc-200 group-hover:text-white transition-colors">
                          {project.name}
                        </h3>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="mt-0.5 shrink-0 text-zinc-600 group-hover:text-zinc-400 transition-colors"
                        >
                          <path d="M7 7h10v10" />
                          <path d="M7 17 17 7" />
                        </svg>
                      </div>
                      <p className="mb-4 flex-1 text-sm leading-relaxed text-zinc-500 group-hover:text-zinc-400 transition-colors">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded px-2 py-0.5 text-xs font-medium ${tagColors[cat]}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </a>
                  ))}
              </div>
            </div>
          ))}
        </section>

        {/* Contact */}
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 text-center">
          <h2 className="mb-3 text-2xl font-semibold text-zinc-100">
            Let&apos;s build something
          </h2>
          <p className="mb-6 text-zinc-400">
            Interested in AI strategy, legal tech, or custom tooling? Find me on
            GitHub or reach out.
          </p>
          <a
            href="https://github.com/jeromekjerome"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            github.com/jeromekjerome
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8">
        <div className="mx-auto max-w-5xl px-6 text-center text-sm text-zinc-600">
          © {new Date().getFullYear()} Jerome W. Dewald · AI Strategies NYC
        </div>
      </footer>
    </div>
  );
}
