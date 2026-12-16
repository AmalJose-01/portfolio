import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { ScrollHero } from "@/components/ScrollHero";
import { Section, Tag } from "@/components/Section";
import { Timeline } from "@/components/Timeline";
import { education, profile, projects, skills, stats } from "@/data/profile";

const nav = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-20 border-b border-line bg-midnight/85 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-3 font-semibold text-ink">
            <Logo />
            <span className="hidden sm:inline">Amal Jose</span>
            <span className="sr-only sm:hidden">Amal Jose</span>
          </a>
          <nav className="hidden gap-6 text-sm text-body sm:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-lime">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded-md bg-lime px-4 py-2 text-sm font-medium text-midnight hover:bg-lime/85"
          >
            Get in touch
          </a>
        </div>
      </header>

      <ScrollHero />

      <main className="mx-auto max-w-5xl px-6">
        <dl className="grid grid-cols-2 gap-6 pt-20 sm:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="h-full rounded-lg border border-line bg-surface p-5">
                <dt className="text-3xl font-bold text-lime">{s.value}</dt>
                <dd className="mt-1 text-sm text-muted">{s.label}</dd>
              </div>
            </Reveal>
          ))}
        </dl>

        <Section id="skills" title="Skills">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group, i) => (
              <Reveal key={group.label} delay={(i % 3) * 0.1} className="h-full">
              <div className="h-full rounded-lg border border-line bg-surface p-6">
                <h3 className="mb-4 font-semibold text-ink">{group.label}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Tag>{item}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <Timeline />
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.12} y={72} className="h-full">
              <article
                className="flex h-full flex-col rounded-lg border border-line bg-surface p-6 transition hover:border-lime/60"
              >
                <h3 className="text-xl font-bold text-ink">{p.name}</h3>
                <p className="text-sm font-medium text-lime">{p.tagline}</p>
                <p className="mt-3 text-body">{p.description}</p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-body marker:text-lime">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-6 text-sm font-semibold text-lime hover:underline"
                >
                  {p.url.replace(/^https:\/\//, "")} ↗
                </a>
              </article>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education & certifications">
          <ul className="grid gap-4 sm:grid-cols-3">
            {education.map((e, i) => (
              <li key={e.title}>
                <Reveal delay={i * 0.1} className="h-full">
                  <div className="h-full rounded-lg border border-line bg-surface p-5">
                    <p className="font-semibold text-ink">{e.title}</p>
                    <p className="mt-1 text-sm text-muted">
                      {e.org} · {e.year}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact">
          <Reveal y={80}>
          <div className="rounded-xl bg-brand p-10 text-white sm:p-14">
            <h3 className="text-3xl font-bold">Let&apos;s talk.</h3>
            <p className="mt-4 max-w-xl text-white/85">
              I&apos;m looking for full stack, React or .NET developer roles in Ballarat,
              Melbourne or remote across Australia. I&apos;d be glad to hear from you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="rounded-md bg-lime px-5 py-3 text-sm font-semibold text-midnight hover:bg-lime/85"
              >
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="rounded-md border border-white/40 px-5 py-3 text-sm font-semibold hover:border-lime hover:text-lime"
              >
                {profile.phone}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-semibold hover:border-lime hover:text-lime"
              >
                <LinkedInIcon />
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-semibold hover:border-lime hover:text-lime"
              >
                <GitHubIcon />
                GitHub
              </a>
            </div>
          </div>
          </Reveal>
        </Section>
      </main>

      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        © 2026 Amal Jose · Built with Next.js, React and Tailwind CSS
      </footer>
    </>
  );
}
