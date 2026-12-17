import { Logo } from "@/components/Logo";
import { ProjectsStack } from "@/components/ProjectsStack";
import { ScrollHero } from "@/components/ScrollHero";
import { Section } from "@/components/Section";
import { SkillsStack } from "@/components/SkillsStack";
import { Timeline } from "@/components/Timeline";
import { StatsArchive } from "@/components/StatsArchive";
import { EducationSlide } from "@/components/EducationSlide";
import { ContactSlide } from "@/components/ContactSlide";
import { BackToTop, ScrollProgressBar } from "@/components/ScrollProgress";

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
        <ScrollProgressBar />
      </header>

      <BackToTop />
      <ScrollHero />

      <main className="mx-auto max-w-5xl px-6">
        <StatsArchive />

        <SkillsStack />

        <Section id="experience" title="Experience">
          <Timeline />
        </Section>

        <ProjectsStack />

        <Section id="education" title="Education & certifications">
          <EducationSlide />
        </Section>

        <Section id="contact" title="Contact">
          <ContactSlide />
        </Section>
      </main>

      <footer className="border-t border-line px-20 pt-8 pb-24 text-center text-sm text-muted sm:px-6 sm:pb-8">
        © 2026 Amal Jose · Built with Next.js, React and Tailwind CSS
      </footer>
    </>
  );
}
