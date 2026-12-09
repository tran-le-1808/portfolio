import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Clock,
  GraduationCap,
  Hotel,
  Languages,
  Mail,
  Map,
  MapPin,
  MessageCircle,
  Phone,
  Scissors,
  UtensilsCrossed,
} from "lucide-react";
import { Nav } from "./components/nav";
import {
  certifications,
  coreSkills,
  education,
  jobs,
  languages,
  profile,
  projects,
  stats,
  toolbox,
  type Project,
} from "./data/cv";

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

const projectIcons: Record<Project["icon"], ReactNode> = {
  chat: <MessageCircle size={20} />,
  map: <Map size={20} />,
  hotel: <Hotel size={20} />,
  salon: <Scissors size={20} />,
  pos: <UtensilsCrossed size={20} />,
};

function SectionHeading({
  index,
  title,
  kicker,
}: {
  index: string;
  title: string;
  kicker?: string;
}) {
  return (
    <div className="mb-10 sm:mb-12">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {index} — {kicker ?? title}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function CurrentBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
      <span className="size-1.5 animate-pulse rounded-full bg-accent" />
      Now
    </span>
  );
}

export default function Home() {
  const maxYears = Math.max(...coreSkills.map((s) => s.years));

  return (
    <>
      <Nav initials="Le Dinh Bao Tran" />

      <main id="top" className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Hero */}
        <section className="relative py-20 sm:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top_left,black_20%,transparent_70%)]"
          />
          <div className="flex flex-col-reverse gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
                <span className="size-2 rounded-full bg-emerald-500" />
                Open to new opportunities · {profile.location}
              </p>

              <h1 className="mt-8 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                {profile.name}
              </h1>
              <p className="mt-4 font-mono text-lg text-accent sm:text-xl">
                {profile.role}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                I build web and mobile products end to end — from Next.js
                interfaces and React Native apps to NestJS and Laravel services
                — with a focus on maps, payments, real-time features and clean,
                performant UI.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-85"
                >
                  View my work <ArrowUpRight size={16} />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold transition-colors hover:border-foreground"
                >
                  <Mail size={16} /> Get in touch
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold transition-colors hover:border-foreground"
                >
                  <GithubIcon size={16} /> GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold transition-colors hover:border-foreground"
                >
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
              </div>
            </div>

            <div className="relative w-40 shrink-0 sm:w-52 lg:w-72">
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-4xl border border-line bg-accent-soft rotate-3"
              />
              <Image
                src="/avatar.jpg"
                alt={`Portrait of ${profile.name}`}
                width={1181}
                height={1654}
                preload
                sizes="(min-width: 1024px) 288px, (min-width: 640px) 208px, 160px"
                className="aspect-5/6 w-full rounded-3xl border border-line object-cover object-top shadow-xl"
              />
            </div>
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-surface p-5 sm:p-6">
                <dt className="text-xs text-muted">{s.label}</dt>
                <dd className="mt-2 text-3xl font-bold tracking-tight">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* About */}
        <section id="about" className="border-t border-line py-20 sm:py-24">
          <SectionHeading index="01" title="About me" />
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <p className="text-lg leading-relaxed text-muted">
              {profile.about}
            </p>

            <div className="space-y-4">
              <div className="rounded-2xl border border-line bg-surface p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                    <GraduationCap size={20} />
                  </span>
                  <div>
                    <p className="font-semibold">{education.school}</p>
                    <p className="font-mono text-xs text-muted">
                      {education.period}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm font-medium">{education.degree}</p>
                <p className="mt-1 flex gap-2 text-sm text-muted">
                  <Award size={16} className="mt-0.5 shrink-0 text-accent" />
                  {education.note}
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-surface p-6">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <BadgeCheck size={16} className="text-accent" /> Certifications
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {certifications.map((c) => (
                    <li key={c.name} className="flex flex-wrap justify-between gap-x-4">
                      <span className="font-medium">{c.name}</span>
                      <span className="text-muted">{c.issuer}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-surface p-6">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <Languages size={16} className="text-accent" /> Languages
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {languages.map((l) => (
                    <li key={l.name} className="flex justify-between">
                      <span>{l.name}</span>
                      <span className="text-muted">{l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-line py-20 sm:py-24">
          <SectionHeading index="02" title="Skills" kicker="Stack" />
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted">
                Core skills · years of experience
              </h3>
              <ul className="space-y-4">
                {coreSkills.map((s) => (
                  <li key={s.name}>
                    <div className="mb-1.5 flex items-baseline justify-between text-sm">
                      <span className="font-medium">{s.name}</span>
                      <span className="font-mono text-xs text-muted">
                        {s.years} {s.years > 1 ? "yrs" : "yr"}
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-line">
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{ width: `${(s.years / maxYears) * 100}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted">
                Toolbox
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {toolbox.map((g) => (
                  <div
                    key={g.group}
                    className="rounded-2xl border border-line bg-surface p-5"
                  >
                    <p className="mb-3 text-sm font-semibold">{g.group}</p>
                    <Tags items={g.items} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section
          id="experience"
          className="border-t border-line py-20 sm:py-24"
        >
          <SectionHeading index="03" title="Work experience" kicker="Career" />
          <ol className="relative space-y-12 border-l border-line pl-6 sm:pl-10">
            {jobs.map((job) => (
              <li key={job.company} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[29px] top-1.5 size-2.5 rounded-full ring-4 ring-background sm:-left-[45px] ${
                    job.current ? "bg-accent" : "bg-muted"
                  }`}
                />
                <div className="grid gap-4 lg:grid-cols-[220px_1fr] lg:gap-10">
                  <div>
                    <p className="font-mono text-xs text-muted">{job.period}</p>
                    <div className="mt-2">
                      {job.current && <CurrentBadge />}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight">
                      {job.title}{" "}
                      <span className="text-accent">@ {job.company}</span>
                    </h3>
                    <p className="mt-2 text-muted">{job.summary}</p>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed">
                      {job.highlights.map((h) => (
                        <li key={h} className="flex gap-3">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5">
                      <Tags items={job.tech} />
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-line py-20 sm:py-24">
          <SectionHeading index="04" title="Projects" kicker="Selected work" />
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <article
                key={p.title}
                className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-accent sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent">
                    {projectIcons[p.icon]}
                  </span>
                  <div className="flex items-center gap-2">
                    {p.current && <CurrentBadge />}
                    <span className="font-mono text-xs text-muted">
                      {p.period}
                    </span>
                  </div>
                </div>
                <h3 className="mt-5 text-lg font-bold leading-snug tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{p.tagline}</p>
                <ul className="mt-4 flex-1 space-y-1.5 text-sm leading-relaxed">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
                {p.note && (
                  <p className="mt-5 flex gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-800 dark:text-amber-300">
                    <Clock size={14} className="mt-0.5 shrink-0" />
                    {p.note}
                  </p>
                )}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <Tags items={p.tech} />
                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background transition-opacity hover:opacity-85"
                    >
                      Live demo <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-line py-20 sm:py-28">
          <div className="rounded-3xl border border-line bg-surface p-8 sm:p-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              05 — Contact
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
              Let&apos;s build something together.
            </h2>
            <p className="mt-4 max-w-xl text-muted">
              Have a project, a role or just a question? My inbox is always
              open.
            </p>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: <Mail size={18} />,
                  label: "Email",
                  value: profile.email,
                  href: `mailto:${profile.email}`,
                },
                {
                  icon: <Phone size={18} />,
                  label: "Phone",
                  value: profile.phone,
                  href: profile.phoneHref,
                },
                {
                  icon: <GithubIcon />,
                  label: "GitHub",
                  value: profile.githubHandle,
                  href: profile.github,
                },
                {
                  icon: <LinkedinIcon />,
                  label: "LinkedIn",
                  value: profile.linkedinHandle,
                  href: profile.linkedin,
                },
                {
                  icon: <MapPin size={18} />,
                  label: "Location",
                  value: profile.location,
                },
              ].map((c) => {
                const inner = (
                  <>
                    <span className="text-accent">{c.icon}</span>
                    <span className="min-w-0">
                      <span className="block text-xs text-muted">
                        {c.label}
                      </span>
                      <span className="block truncate text-sm font-medium">
                        {c.value}
                      </span>
                    </span>
                  </>
                );
                const cls =
                  "flex items-center gap-3 rounded-xl border border-line bg-background p-4 transition-colors";
                return c.href ? (
                  <a
                    key={c.label}
                    href={c.href}
                    {...(c.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className={`${cls} hover:border-accent`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={c.label} className={cls}>
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-xs text-muted sm:flex-row sm:justify-between sm:px-6">
          <p>© 2026 {profile.name}</p>
        </div>
      </footer>
    </>
  );
}
