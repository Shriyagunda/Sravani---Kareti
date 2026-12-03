import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sravani Kareti — Team Lead & Project Manager" },
      { name: "description", content: "Team Lead at Quantum Digital Labs, Hyderabad. Software development, project management and team leadership." },
      { property: "og:title", content: "Sravani Kareti — Team Lead & Project Manager" },
      { property: "og:description", content: "Building ideas into digital solutions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "sravaniec186@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/sravani-k-853976452/";
const PHONE_DISPLAY = "+91 88976 09387";
const PHONE_TEL = "+918897609387";

const nav = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
] as const;

const duties = [
  "Coordinate team activities and project responsibilities.",
  "Support planning, task allocation and project execution.",
  "Communicate with clients to understand business requirements.",
  "Coordinate with development teams to track project progress.",
  "Support website, CRM, ERP and custom software projects.",
  "Conduct team meetings and monitor project deliverables.",
  "Encourage collaboration, accountability and continuous learning.",
];

const skills = [
  { title: "Leadership & Management", items: ["Team Leadership", "Project Coordination", "Task Management", "Team Communication", "Client Relationship Management"] },
  { title: "Technical Knowledge", items: ["Website Development", "Software Development Lifecycle", "UI/UX Design Fundamentals", "CRM & ERP Solutions", "Database Fundamentals", "API Fundamentals"] },
  { title: "Professional Skills", items: ["Problem Solving", "Business Communication", "Requirement Analysis", "Project Planning", "Decision Making"] },
];

const projects = [
  { n: "01", t: "Website Development", d: "Planning and development of responsive websites with a focus on user experience, business requirements and professional presentation." },
  { n: "02", t: "CRM Development", d: "Customer relationship management solutions that help businesses manage customer information, leads, interactions and follow-ups." },
  { n: "03", t: "ERP Development", d: "Business management solutions that organize operational activities, processes and information in one system." },
  { n: "04", t: "Investment Platform", d: "Planning and development of digital investment features and user interfaces." },
];

const approach = [
  ["Leadership", "Helping teams work together towards common goals."],
  ["Innovation", "Exploring practical technology solutions for real-world problems."],
  ["Collaboration", "Connecting business requirements with technical execution."],
  ["Growth", "Continuously learning and improving professionally."],
];

function SectionLabel({ n, children }: { n: string; children: string }) {
  return (
    <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
      <span>{n}</span>
      <span className="h-px w-10 bg-primary" />
      {children}
    </p>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-10 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-display text-xl font-semibold">Sravani Kareti<span className="text-primary">.</span></a>
          <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
            {nav.map(([l, h]) => (
              <a key={h} href={h} className="transition-colors hover:text-foreground">{l}</a>
            ))}
          </nav>
          <a href={`mailto:${EMAIL}`} className="rounded-md bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground transition-opacity hover:opacity-90">Get in touch</a>
        </div>
      </header>

      <main id="top">
       <section className="mx-auto grid max-w-6xl items-start gap-12 px-6 pb-16 pt-12 md:grid-cols-[1.35fr_1fr] md:pt-16">
          <div className="flex flex-col justify-start pt-4">
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">Team Lead · Software Development · Project Management</p>
            <h1 className="font-display text-5xl leading-[1.05] tracking-tight md:text-7xl">
              Building ideas into <em className="text-primary">digital solutions.</em>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              I lead teams, translate business requirements and guide software projects from first idea to delivered result. Good technology isn't just code — it's solving problems together.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90">View my work</a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="rounded-md border border-foreground/20 px-6 py-3 font-medium transition-colors hover:bg-muted">LinkedIn</a>
            </div>
          </div>
         <aside className="w-full overflow-hidden rounded-lg border border-border bg-card shadow-sm">
            <img
  src="/sravani-profile.webp"
  alt="Sravani Kareti"
  className="w-full h-auto object-contain"
/>
            <div className="p-8">
            <dl className="space-y-6">
              {[
                ["Currently", "Team Lead, Quantum Digital Labs Pvt Ltd"],
                ["Experience", "1–2 years professional"],
                ["Based in", "Hyderabad, India"],
                ["Phone", PHONE_DISPLAY, PHONE_TEL],
                ["Focus", "Websites, CRM, ERP & custom software"],
              ].map(([k, v, href]) => (
                <div key={k}>
                  <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{k}</dt>
                  <dd className="mt-1 font-display text-lg">
                    {href ? (
                      <a href={href} className="transition-colors hover:text-primary">{v}</a>
                    ) : (
                      v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            </div>
          </aside>
        </section>

        <section id="about" className="border-t border-border">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_2fr]">
            <SectionLabel n="01">About</SectionLabel>
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="font-display text-3xl leading-snug">A technology professional who enjoys working with people as much as with products.</p>
              <p className="text-muted-foreground">I currently work as a Team Lead at Quantum Digital Labs Pvt Ltd. My interests span software development, project management, team coordination and digital transformation.</p>
              <p className="text-muted-foreground">I manage project activities, coordinate with developers, understand client needs and support teams throughout the software development process — while continuously growing my technical knowledge, leadership and problem-solving skills.</p>
            </div>
          </div>
        </section>

        <section id="experience" className="bg-secondary text-secondary-foreground">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_2fr]">
            <SectionLabel n="02">Experience</SectionLabel>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-secondary-foreground/20 pb-6">
                <h2 className="font-display text-3xl">Team Lead</h2>
                <p className="text-secondary-foreground/70">Quantum Digital Labs Pvt Ltd · Present</p>
              </div>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {duties.map((d) => (
                  <li key={d} className="flex gap-3 leading-relaxed text-secondary-foreground/85">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
          <SectionLabel n="03">Core skills</SectionLabel>
          <div className="grid gap-6 md:grid-cols-3">
            {skills.map((g) => (
              <div key={g.title} className="rounded-lg border border-border bg-card p-8">
                <h3 className="font-display text-2xl">{g.title}</h3>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <li key={i} className="rounded-full bg-accent px-3 py-1 text-sm text-accent-foreground">{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <SectionLabel n="04">Project portfolio</SectionLabel>
            <div className="divide-y divide-border border-y border-border">
              {projects.map((p) => (
                <article key={p.n} className="grid gap-4 py-10 md:grid-cols-[6rem_1fr_2fr] md:items-baseline">
                  <span className="font-display text-4xl text-primary">{p.n}</span>
                  <h3 className="font-display text-2xl md:text-3xl">{p.t}</h3>
                  <p className="leading-relaxed text-muted-foreground">{p.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-muted">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <SectionLabel n="05">My approach</SectionLabel>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {approach.map(([t, d]) => (
                <div key={t} className="border-t-2 border-primary pt-6">
                  <h3 className="font-display text-2xl">{t}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{d}</p>
                </div>
              ))}
            </div>
            <blockquote className="mt-20 max-w-3xl font-display text-2xl leading-snug md:text-3xl">
              “My objective is to grow as a technology leader — combining software development knowledge, project management and strong team collaboration to create solutions that make a difference.”
            </blockquote>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-6 py-28 text-center">
          <div className="flex justify-center"><SectionLabel n="06">Let's connect</SectionLabel></div>
          <h2 className="mx-auto max-w-3xl font-display text-4xl leading-tight md:text-6xl">Let's build something meaningful together.</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">Have a project, collaboration opportunity or professional discussion in mind? I'd be happy to connect.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href={`mailto:${EMAIL}`} className="rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90">{EMAIL}</a>
            <a href={`tel:${PHONE_TEL}`} className="rounded-md border border-foreground/20 px-6 py-3 font-medium transition-colors hover:bg-muted">Call {PHONE_DISPLAY}</a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="rounded-md border border-foreground/20 px-6 py-3 font-medium transition-colors hover:bg-muted">Connect on LinkedIn</a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 text-sm text-muted-foreground">
          <p>© 2026 Sravani Kareti</p>
          <p>
            Hyderabad, India · <a href={`tel:${PHONE_TEL}`} className="transition-colors hover:text-foreground">{PHONE_DISPLAY}</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
