import type { ReactNode } from "react";
import { profile, type Project } from "@/data/profile";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import SpotlightEffect from "@/components/SpotlightEffect";
import {
  AwardIcon,
  CheckIcon,
  DownloadIcon,
  ExternalIcon,
  MailIcon,
  PinIcon,
  pillarIcons,
  projectIcons,
  SparkIcon,
  UsersIcon,
  workflowIcons,
} from "@/components/Icons";

/* ---------- shared styles ---------- */

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-700 dark:focus-visible:outline-accent-300";

const btnPrimary = `group inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition-all hover:-translate-y-0.5 hover:bg-accent-700 hover:shadow-xl hover:shadow-accent-700/25 dark:bg-white dark:text-slate-900 dark:shadow-black/30 dark:hover:bg-accent-100 ${focusRing}`;

const btnSecondary = `inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-accent-300 hover:text-accent-700 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:border-accent-400 dark:hover:text-white ${focusRing}`;

const card =
  "spotlight rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-accent-200 hover:shadow-lg hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-700 dark:hover:shadow-black/20";

const iconTile =
  "grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent-500 to-accent-800 text-white shadow-md shadow-accent-900/20 ring-1 ring-white/20 dark:from-accent-300 dark:to-accent-500 dark:text-accent-900";

/* ---------- building blocks ---------- */

function SectionHeader({ id, index, eyebrow, title }: { id: string; index: string; eyebrow: string; title: string }) {
  return (
    <Reveal>
      <p className="inline-flex items-center gap-2 rounded-full border border-accent-200/70 bg-accent-50/80 px-3 py-1 font-mono text-[11px] font-medium tracking-widest text-accent-700 uppercase dark:border-accent-500/30 dark:bg-accent-900/40 dark:text-accent-200">
        <span className="text-accent-500 dark:text-accent-300">{index}</span>
        <span aria-hidden="true">/</span>
        <span>{eyebrow}</span>
      </p>
      <h2
        id={`${id}-title`}
        className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-[2.75rem] sm:leading-[1.1] dark:text-white"
      >
        {title}
      </h2>
    </Reveal>
  );
}

function Section({
  id,
  index,
  eyebrow,
  title,
  children,
  className = "",
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader id={id} index={index} eyebrow={eyebrow} title={title} />
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
      {children}
    </li>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Icon = projectIcons[project.icon];
  const featured = project.featured;
  return (
    <Reveal
      as="li"
      key={project.title}
      delay={(index % 3) * 80}
      className={`spotlight group flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 ${
        featured
          ? "gradient-border shadow-xl shadow-accent-900/5 sm:col-span-2 lg:p-8 dark:shadow-black/30"
          : "border border-slate-200/80 bg-white hover:border-accent-200 hover:shadow-lg hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-700"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div aria-hidden="true" className={`${iconTile} ${featured ? "h-12 w-12" : ""}`}>
          <Icon className={featured ? "h-6 w-6" : "h-5 w-5"} />
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-slate-200 bg-white/80 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          <span className="sr-only">My role: </span>
          {project.role}
        </span>
      </div>
      <h3
        className={`mt-5 font-semibold text-slate-900 dark:text-white ${featured ? "text-xl sm:text-2xl" : "text-lg"}`}
      >
        {project.title}
      </h3>
      <p
        className={`mt-2 leading-relaxed text-slate-600 dark:text-slate-400 ${featured ? "max-w-xl text-base" : "flex-1 text-sm"}`}
      >
        {project.description}
      </p>
      {featured && project.highlights ? (
        <ul className="mt-6 grid gap-3 border-t border-slate-200/80 pt-6 md:grid-cols-3 dark:border-slate-700/60">
          {project.highlights.map((h) => (
            <li
              key={h}
              className="rounded-xl bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700 ring-1 ring-slate-200/70 dark:bg-slate-800/50 dark:text-slate-300 dark:ring-slate-700/60"
            >
              <CheckIcon className="mb-2 h-4 w-4 text-accent-600 dark:text-accent-300" />
              {h}
            </li>
          ))}
        </ul>
      ) : null}
      <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </ul>
    </Reveal>
  );
}

function personJsonLd() {
  const { name, headline, links, site, skills, location } = profile;
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle: headline,
    description: site.description,
    url: site.url,
    email: `mailto:${links.email}`,
    sameAs: [links.linkedin],
    address: { "@type": "PostalAddress", addressCountry: location },
    worksFor: { "@type": "Organization", name: profile.experience[0]?.company },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "COMSATS Institute of Information Technology",
    },
    knowsAbout: skills.flatMap((g) => g.items),
  };
}

/* ---------- page ---------- */

export default function Home() {
  const { links, sectionTitles } = profile;
  const mailto = `mailto:${links.email}`;
  const marqueeItems = profile.skills.flatMap((g) => g.items);

  return (
    <div className="relative isolate overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()).replace(/</g, "\\u003c") }}
      />
      <SpotlightEffect />

      {/* Aurora glow + dot texture behind the top of the page */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[60rem] overflow-hidden">
        <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black,transparent)]" />
        <div className="aurora-a absolute -top-48 left-[2%] h-[36rem] w-[36rem] rounded-full bg-accent-300/45 blur-[120px] dark:bg-accent-500/30" />
        <div className="aurora-b absolute -top-32 right-[0%] h-[32rem] w-[32rem] rounded-full bg-sky-300/40 blur-[120px] dark:bg-sky-500/15" />
        <div className="aurora-a absolute top-[26rem] left-[38%] h-[24rem] w-[24rem] rounded-full bg-indigo-300/30 blur-[110px] dark:bg-indigo-500/15" />
      </div>

      <a
        href="#main"
        className="sr-only z-[60] rounded-md bg-accent-700 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main" tabIndex={-1} className="outline-none">
        {/* ================= Hero ================= */}
        <section id="top" aria-labelledby="hero-title" className="relative">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-16 pb-12 sm:px-8 sm:pt-24 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pt-28">
            <div>
              <ul aria-label="Focus" className="flex flex-wrap items-center gap-2">
                <li className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent-700 to-accent-500 px-3 py-1 text-xs font-semibold text-white shadow-sm shadow-accent-900/20 sm:text-[13px] dark:from-accent-300 dark:to-accent-200 dark:text-accent-900">
                  <SparkIcon className="h-3.5 w-3.5" />
                  AI-native engineering
                </li>
                {profile.focus.map((f) => (
                  <li
                    key={f}
                    className="rounded-full border border-accent-200/80 bg-white/70 px-3 py-1 text-xs font-medium text-accent-800 backdrop-blur sm:text-[13px] dark:border-accent-500/30 dark:bg-slate-900/60 dark:text-accent-100"
                  >
                    {f}
                  </li>
                ))}
              </ul>


              <h1
                id="hero-title"
                className="text-gradient mt-6 pb-1 text-[2.6rem] leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-[4.25rem]"
              >
                {profile.name}
              </h1>
              <p className="mt-5 flex items-center gap-3 text-lg font-medium text-slate-800 sm:text-xl dark:text-slate-100">
                <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent-700 to-accent-300" />
                {profile.headline}
              </p>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                {profile.subline}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={links.resume} download className={btnPrimary}>
                  <DownloadIcon className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                  Download resume
                </a>
                <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
                  LinkedIn
                  <ExternalIcon className="h-4 w-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <a href={mailto} className={btnSecondary}>
                  <MailIcon className="h-4 w-4" />
                  Email me
                </a>
              </div>

              <ul className="mt-7 flex flex-col gap-2 text-sm text-slate-600 sm:flex-row sm:flex-wrap sm:gap-x-5 dark:text-slate-400">
                {profile.badges.map((badge, i) => (
                  <li key={badge} className="inline-flex items-center gap-1.5">
                    {i === 0 ? (
                      <PinIcon className="h-4 w-4 shrink-0 text-accent-600 dark:text-accent-300" />
                    ) : (
                      <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    )}
                    {badge}
                  </li>
                ))}
              </ul>
            </div>

            {/* Agent run terminal (illustrates Pulse's ticket-to-merge flow) */}
            <figure className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-accent-400/30 via-sky-300/20 to-indigo-300/10 blur-2xl dark:from-accent-400/25 dark:via-sky-500/10 dark:to-indigo-500/10"
              />
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1222] shadow-2xl shadow-accent-900/25 ring-1 ring-white/5">
                <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-2 font-mono text-xs text-slate-400">pulse — agent run</span>
                  <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-300 ring-1 ring-emerald-400/20">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    agent
                  </span>
                </div>
                <ol className="space-y-2.5 p-5 font-mono text-[12.5px] leading-relaxed sm:p-6 sm:text-[13px]">
                  {profile.agentRun.map((line, i) => (
                    <li key={line.text} className="run-line flex gap-3" style={{ ["--i" as string]: i }}>
                      {line.status === "run" ? (
                        <>
                          <span aria-hidden="true" className="text-sky-400">$</span>
                          <span className="text-slate-100">{line.text}</span>
                        </>
                      ) : line.status === "ok" ? (
                        <>
                          <span aria-hidden="true" className="text-emerald-400">✓</span>
                          <span className="text-slate-300">{line.text}</span>
                        </>
                      ) : (
                        <>
                          <span aria-hidden="true" className="text-accent-300">→</span>
                          <span className="font-semibold text-white">
                            {line.text}
                            <span
                              aria-hidden="true"
                              className="cursor-blink ml-1 inline-block h-4 w-2 translate-y-0.5 bg-accent-300"
                            />
                          </span>
                        </>
                      )}
                    </li>
                  ))}
                </ol>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/10 px-5 py-3 font-mono text-[11px] text-slate-400 sm:px-6">
                  <span>{profile.experience[0]?.role}</span>
                  <span aria-hidden="true">·</span>
                  <span>{profile.experience[0]?.company}</span>
                </div>
              </div>
              <figcaption className="sr-only">
                Illustration of Pulse taking a support ticket through to a merge-ready pull request.
              </figcaption>
            </figure>
          </div>

          {/* Bento stats */}
          <div className="mx-auto max-w-6xl px-5 pb-4 sm:px-8">
            <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {profile.stats.map((stat, i) => (
                <Reveal
                  key={stat.label}
                  delay={i * 70}
                  className={`${card} flex flex-col-reverse justify-end gap-1.5 p-5 sm:p-6`}
                >
                  <dt className="text-sm leading-snug text-slate-600 dark:text-slate-400">{stat.label}</dt>
                  <dd className="bg-gradient-to-br from-slate-900 to-accent-600 bg-clip-text text-3xl font-semibold tracking-tight text-transparent sm:text-4xl dark:from-white dark:to-accent-300">
                    {stat.value}
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>

          {/* Tech marquee (decorative; the full list is in the Skills section) */}
          <div aria-hidden="true" className="marquee relative mt-10 overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="marquee-track flex w-max gap-3">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span
                  key={`${item}-${i}`}
                  className="rounded-full border border-slate-200/80 bg-white/70 px-4 py-1.5 text-sm whitespace-nowrap text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ================= AI workflow ================= */}
        <Section id="ai-workflow" index="01" eyebrow="AI-DLC" title={sectionTitles.aiWorkflow}>
          <Reveal>
            <p className="max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {profile.aiWorkflow.intro}
            </p>
          </Reveal>
          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="absolute top-[2.85rem] right-[8%] left-[8%] hidden h-0.5 overflow-hidden rounded-full bg-gradient-to-r from-accent-200 via-accent-400 to-accent-200 lg:block dark:from-accent-800 dark:via-accent-500 dark:to-accent-800"
            >
              <div className="pipeline-glow h-full w-16 bg-gradient-to-r from-transparent via-sky-300 to-transparent" />
            </div>
            <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {profile.aiWorkflow.steps.map((step, i) => {
                const Icon = workflowIcons[i % workflowIcons.length];
                return (
                  <Reveal as="li" key={step.title} delay={i * 90} className={`${card} flex flex-col p-5`}>
                    <div className="flex items-center justify-between">
                      <div aria-hidden="true" className={iconTile}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-medium text-slate-400 dark:text-slate-500">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{step.title}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {step.text}
                    </p>
                    <p className="mt-4 self-start rounded-md bg-accent-50 px-2 py-0.5 font-mono text-[11px] font-medium text-accent-700 ring-1 ring-accent-200/70 dark:bg-accent-900/50 dark:text-accent-200 dark:ring-accent-500/30">
                      {step.tool}
                    </p>
                  </Reveal>
                );
              })}
            </ol>
          </div>
          <Reveal className="mt-6 flex items-start gap-4 rounded-2xl border border-dashed border-accent-300/80 bg-accent-50/60 p-5 sm:items-center dark:border-accent-500/40 dark:bg-accent-900/30">
            <span aria-hidden="true" className={`${iconTile} h-10 w-10`}>
              <UsersIcon className="h-5 w-5" />
            </span>
            <p className="text-slate-700 dark:text-slate-300">
              <span className="font-semibold text-slate-900 dark:text-white">Human in the loop. </span>
              {profile.aiWorkflow.note}
            </p>
          </Reveal>
        </Section>

        {/* ================= About + leadership ================= */}
        <Section id="about" index="02" eyebrow="About" title={sectionTitles.about}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            <Reveal>
              <p className="text-lg leading-relaxed text-slate-700 sm:text-xl sm:leading-relaxed dark:text-slate-300">
                {profile.about}
              </p>
            </Reveal>
            <div>
              <Reveal>
                <h3 className="font-mono text-xs font-medium tracking-widest text-slate-500 uppercase dark:text-slate-400">
                  {sectionTitles.leadership}
                </h3>
              </Reveal>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {profile.leadership.map((pillar, i) => {
                  const Icon = pillarIcons[pillar.icon];
                  return (
                    <Reveal as="li" key={pillar.title} delay={(i % 2) * 80} className={`${card} p-6`}>
                      <div className={iconTile} aria-hidden="true">
                        <Icon className="h-5 w-5" />
                      </div>
                      <p className="mt-4 font-semibold text-slate-900 dark:text-white">{pillar.title}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {pillar.text}
                      </p>
                    </Reveal>
                  );
                })}
              </ul>
            </div>
          </div>
        </Section>

        {/* ================= Experience ================= */}
        <Section id="experience" index="03" eyebrow="Experience" title={sectionTitles.experience}>
          <ol className="relative space-y-8 pl-8 sm:pl-12">
            <span
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-accent-600 via-accent-300 to-transparent sm:left-[11px] dark:from-accent-300 dark:via-accent-600"
            />
            {profile.experience.map((job, ji) => (
              <li key={job.company} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-7 -left-8 grid h-4 w-4 place-items-center rounded-full sm:-left-12 sm:h-6 sm:w-6 ${
                    ji === 0
                      ? "bg-accent-600/15 ring-4 ring-accent-500/10 dark:bg-accent-300/20"
                      : "bg-slate-200 dark:bg-slate-800"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full sm:h-2.5 sm:w-2.5 ${
                      ji === 0 ? "bg-accent-600 dark:bg-accent-300" : "bg-slate-400 dark:bg-slate-500"
                    }`}
                  />
                </span>
                <Reveal className={`${card} p-6 sm:p-8`}>
                  <div className="grid gap-6 md:grid-cols-[15rem_1fr] md:gap-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-mono text-xs font-medium text-accent-700 dark:text-accent-300">
                          {job.period}
                        </p>
                        {ji === 0 ? (
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800/60">
                            Current
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{job.company}</h3>
                      <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                        {job.role}
                        {job.location ? (
                          <span className="text-slate-500 dark:text-slate-400"> · {job.location}</span>
                        ) : null}
                      </p>
                      <ul aria-label="Focus areas" className="mt-4 flex flex-wrap gap-1.5">
                        {job.focus.map((f) => (
                          <Tag key={f}>{f}</Tag>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-6">
                      {job.groups.map((group, gi) => (
                        <div key={group.title ?? gi}>
                          {group.title ? (
                            <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                              <span aria-hidden="true" className="h-px w-4 bg-accent-400 dark:bg-accent-300" />
                              {group.title}
                            </h4>
                          ) : null}
                          <ul className="space-y-2.5">
                            {group.items.map((h) => (
                              <li key={h} className="flex gap-3 leading-relaxed text-slate-700 dark:text-slate-300">
                                <span
                                  aria-hidden="true"
                                  className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500 dark:bg-accent-300"
                                />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        {/* ================= Projects ================= */}
        <Section
          id="projects"
          index="04"
          eyebrow="Featured projects"
          title={sectionTitles.projects}
          className="bg-gradient-to-b from-transparent via-slate-50 to-transparent dark:via-slate-900/40"
        >
          {(
            [
              { key: "ai", title: sectionTitles.projectsAi, cols: "sm:grid-cols-2 lg:grid-cols-3" },
              { key: "platform", title: sectionTitles.projectsPlatform, cols: "sm:grid-cols-2 lg:grid-cols-4" },
            ] as const
          ).map((group, gi) => (
            <div key={group.key} className={gi > 0 ? "mt-14" : ""}>
              <Reveal>
                <h3 className="flex items-center gap-3 font-mono text-xs font-medium tracking-widest text-slate-500 uppercase dark:text-slate-400">
                  {group.key === "ai" ? (
                    <SparkIcon className="h-4 w-4 text-accent-600 dark:text-accent-300" />
                  ) : (
                    <span aria-hidden="true" className="h-px w-4 bg-slate-400" />
                  )}
                  {group.title}
                </h3>
              </Reveal>
              <ul className={`mt-5 grid gap-5 ${group.cols}`}>
                {profile.projects
                  .filter((p) => p.group === group.key)
                  .map((project, i) => (
                    <ProjectCard key={project.title} project={project} index={i} />
                  ))}
              </ul>
            </div>
          ))}
          <Reveal>
            <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-4 py-2 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-500 dark:bg-accent-300" />
              {profile.projectsNote}
            </p>
          </Reveal>
        </Section>

        {/* ================= Skills + education ================= */}
        <Section id="skills" index="05" eyebrow="Skills" title={sectionTitles.skills}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profile.skills.map((group, i) => (
              <Reveal key={group.group} delay={(i % 3) * 80} className={`${card} p-6`}>
                <h3 className="font-semibold text-slate-900 dark:text-white">{group.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal className={`${card} mt-6 p-6 sm:p-8`}>
            <h3
              id="education-title"
              className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white"
            >
              {sectionTitles.education}
            </h3>
            <ul aria-labelledby="education-title" className="mt-6 grid gap-4 md:grid-cols-2">
              {profile.education.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-slate-700 dark:text-slate-300">
                  <span aria-hidden="true" className={`${iconTile} h-9 w-9 rounded-lg`}>
                    <AwardIcon className="h-4 w-4" />
                  </span>
                  <span className="pt-1">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </Section>

        {/* ================= Contact ================= */}
        <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 pt-4 pb-16 sm:px-8 sm:pb-20">
          <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent-900 via-accent-700 to-accent-500 px-6 py-16 text-white shadow-2xl shadow-accent-900/30 sm:px-14 sm:py-20">
            <div
              aria-hidden="true"
              className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_80%_at_80%_20%,black,transparent)]"
            />
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-sky-300/30 blur-3xl"
            />
            <div className="relative">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-[11px] font-medium tracking-widest uppercase">
                <span className="text-accent-200">06</span>
                <span aria-hidden="true">/</span>
                <span>Contact</span>
              </p>
              <h2 id="contact-title" className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                {profile.contact.title}
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-accent-100">{profile.contact.blurb}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={mailto}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-accent-800 shadow-lg shadow-black/10 transition-all hover:-translate-y-0.5 hover:bg-accent-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MailIcon className="h-4 w-4" />
                  {links.email}
                </a>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  LinkedIn
                  <ExternalIcon className="h-4 w-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <a
                  href={links.resume}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <DownloadIcon className="h-4 w-4" />
                  Download resume
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 dark:border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:px-8 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono text-xs">Next.js · TypeScript · Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
