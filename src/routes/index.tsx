import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Download,
  Eye,
  X,
  Code2,
  Brain,
  Server,
  Wrench,
  GraduationCap,
  Award,
  Briefcase,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import profileImg from "@/assets/profile.jpg";
import projectFlightImg from "@/assets/project-flight.jpg";
import projectBankingImg from "@/assets/project-banking.jpg";
import projectChessImg from "@/assets/project-chess.jpg";
import projectEmailImg from "@/assets/email-assistant.png";
import softwareTestingImg from "@/assets/sotwaretesting.png";
import sqlAdvancedCert from "@/assets/sql-advanced-cert.png";
import resumePdf from "@/assets/resume.pdf";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

// EDIT ME: personal details
const PROFILE = {
  name: "Vasamsetti Deekshitha",
  title: "AI Developer  ·  Python Developer  ·  Backend Developer",
  email: "deekshithav969@gmail.com",
  phone: "+91 9392931422",
  github: "https://github.com/deekshitha9131",
  linkedin: "https://www.linkedin.com/in/deekshithavasamsetti/",
  resume: resumePdf,
  githubUser: "deekshitha9131",
};

const SKILLS: { label: string; icon: React.ComponentType<{ className?: string }>; items: string[] }[] = [
  { label: "Programming Languages", icon: Code2, items: ["Python", "SQL"] },
  { label: "Artificial Intelligence", icon: Brain, items: ["Large Language Models (LLMs)", "Retrieval-Augmented Generation (RAG)", "Agentic AI", "Prompt Engineering"] },
  { label: "Backend Development", icon: Server, items: ["FastAPI", "REST APIs", "SQLAlchemy", "JWT Authentication"] },
  { label: "Databases & Infrastructure", icon: Server, items: ["PostgreSQL", "MySQL", "pgvector", "Docker"] },
  { label: "Developer Tools", icon: Wrench, items: ["Git", "GitHub", "VS Code", "Postman", "Pytest"] },
  { label: "Frontend (Supporting Skills)", icon: Code2, items: ["React", "TypeScript", "HTML", "CSS"] },
];

const NAV = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

function Portfolio() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <GithubStats />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 backdrop-blur-xl bg-background/40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-2 font-display font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[image:var(--gradient-brand)] text-sm text-white shadow-[var(--shadow-glow-blue)]">
            {"<>"}
          </span>
          <span className="text-gradient">Deekshitha</span>
        </a>
        <nav className="hidden gap-7 text-sm text-muted-foreground md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="transition-colors hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn-primary hidden md:inline-flex">
          Hire Me <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    if (!isResumeOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsResumeOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isResumeOpen]);

  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10 [background:var(--gradient-radial)]" />
      <div className="section-container !pt-0 grid gap-14 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <div className="animate-[fade-in_0.7s_ease-out]">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to full-time opportunities
          </div>
          <h1 className="text-4xl font-bold leading-[1.05] md:text-6xl">
            Hi, I'm <span className="text-gradient">Vasamsetti Deekshitha</span>
          </h1>
          <p className="mt-4 text-2xl font-bold leading-snug md:text-3xl">
            Building <span className="text-gradient">AI-powered applications</span> and backend systems.
          </p>
          <p className="mt-4 text-sm font-medium tracking-wide text-muted-foreground md:text-base">
            Aspiring AI Engineer · Python Backend Developer
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            I build practical applications using Python, FastAPI, SQL, PostgreSQL, and LLM technologies.
            I enjoy developing backend systems, integrating AI capabilities, and solving real-world problems through hands-on projects.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => setIsResumeOpen(true)} className="btn-primary">
              <Eye className="h-4 w-4" /> View Resume
            </button>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn-ghost">
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a href="#contact" className="btn-ghost">
              <Mail className="h-4 w-4" /> Contact Me
            </a>
          </div>
        </div>

        <div className="relative mx-auto flex justify-center">
          <div className="absolute inset-0 -z-10 rounded-full bg-[image:var(--gradient-brand)] opacity-30 blur-3xl animate-glow-pulse" />
          <div className="animate-float relative rounded-3xl border border-white/10 bg-white/5 p-2 backdrop-blur-xl shadow-[var(--shadow-glow)]">
            <img
              src={profileImg}
              alt="Portrait of the developer"
              width={1024}
              height={1024}
              className="h-64 w-64 rounded-2xl object-cover md:h-80 md:w-80"
            />
          </div>
        </div>
      </div>

      {isResumeOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-sm md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsResumeOpen(false);
          }}
        >
          <div className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <h2 className="text-sm font-semibold md:text-base">Vasamsetti Deekshitha — Resume</h2>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resume}
                  download="Vasamsetti_Deekshitha_Resume.pdf"
                  className="btn-primary px-3 py-2 text-xs md:text-sm"
                >
                  <Download className="h-4 w-4" /> Download
                </a>
                <button
                  type="button"
                  onClick={() => setIsResumeOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 transition-colors hover:bg-white/10"
                  aria-label="Close resume preview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <iframe
              src={`${PROFILE.resume}#toolbar=0&navpanes=0`}
              title="Vasamsetti Deekshitha Resume"
              className="min-h-0 flex-1 border-0 bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="mb-7 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        <Sparkles className="h-3.5 w-3.5 text-brand-purple" /> {eyebrow}
      </div>
      <h2 className="text-3xl font-bold md:text-4xl">
        {title.split(" ").map((w, i, arr) =>
          i === arr.length - 1 ? <span key={i} className="text-gradient">{w}</span> : <span key={i}>{w} </span>,
        )}
      </h2>
      {description && <p className="mt-4 text-muted-foreground">{description}</p>}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="section-container">
      <SectionHeading eyebrow="About" title="A little about me" />
      <div className="glass-card glass-card-hover p-5 md:p-7">
        <p className="space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          <span className="block">
            I'm an aspiring <strong className="font-semibold text-foreground">AI and Backend Developer</strong> interested in building intelligent, reliable, and scalable software applications.
          </span>
          <span className="block">
            My primary technologies include <strong className="font-semibold text-foreground">Python, FastAPI, SQL, and PostgreSQL</strong>. I've also worked with LLM integrations, Retrieval-Augmented Generation (RAG), and AI-powered automation through hands-on projects.
          </span>
          <span className="block">
            I enjoy understanding how systems work, developing backend APIs, integrating databases, and applying AI to practical problems. I'm continuously strengthening my programming and problem-solving skills.
          </span>
          <span className="block">
            I'm currently seeking a full-time opportunity as a <strong className="font-semibold text-foreground">Python Backend Developer or AI Engineer</strong>, where I can contribute to real-world engineering projects and grow as a software developer.
          </span>
        </p>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-container">
      <SectionHeading eyebrow="Toolbox" title="Skills & Technologies" description="Technologies I use to design, develop and build AI-powered backend applications." />
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        {SKILLS.map((group) => {
          const Icon = group.icon;
          return (
            <div key={group.label} className="glass-card glass-card-hover p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[image:var(--gradient-brand)] text-white shadow-[var(--shadow-glow-blue)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold">{group.label}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <span key={s} className="badge-skill">{s}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ProjectCard({
  title,
  description,
  image,
  features,
  tech,
  github,
  comingSoon,
}: {
  title: string;
  description: string;
  image?: string;
  features?: string[];
  tech?: string[];
  github?: string;
  comingSoon?: boolean;
}) {
  return (
    <article className="glass-card glass-card-hover group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-white/5">
        {image ? (
          <img
            src={image}
            alt={title}
            loading="lazy"
            width={1024}
            height={640}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-white/5">
            <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-widest text-muted-foreground backdrop-blur">
              Coming Soon
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>

        {features && features.length > 0 && (
          <div className="mt-4">
            <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Features</div>
            <ul className="space-y-1 text-sm">
              {features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[image:var(--gradient-brand)]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tech && tech.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tech.map((t) => <span key={t} className="badge-skill">{t}</span>)}
          </div>
        )}

        <div className="mt-auto flex flex-wrap gap-3 pt-4">
          {comingSoon ? (
            <span className="btn-ghost cursor-not-allowed opacity-70">In Development</span>
          ) : (
            <a href={github ?? "#"} target="_blank" rel="noreferrer" className="btn-ghost">
              <Github className="h-4 w-4" /> Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="projects" className="section-container">
      <SectionHeading eyebrow="Work" title="Featured Projects" description="Selected projects showcasing my interest in AI, data engineering, and backend development." />
      <div className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
        <ProjectCard
          title="Autonomous Software Testing and Bug Investigation Agent"
          description="An autonomous AI agent designed to assist with software testing, bug investigation, and automated debugging workflows."
          image={softwareTestingImg}
          features={[
            "Autonomous test and bug-investigation workflows",
            "AI-assisted analysis of software failures",
            "Automated issue detection and investigation",
          ]}
          tech={["Python", "FastAPI", "LLMs", "Agentic AI", "PostgreSQL", "Pytest"]}
          github="https://github.com/deekshitha9131/autonomous_software_testing"
        />
        <ProjectCard
          title="AI Email Assistant"
          description="An end-to-end AI email management application that integrates Gmail with FastAPI and n8n automation. It analyzes incoming emails, generates reply drafts, tracks follow-ups, and sends replies only after explicit human approval."
          image={projectEmailImg}
          features={[
            "Gmail OAuth, incremental sync and thread-aware email retrieval",
            "AI classification by category, intent, urgency and sentiment",
            "AI-generated reply drafts with human approval before sending",
            "Priority alerts and automated follow-up tracking",
            "n8n workflow orchestration with retries and error handling",
            "Idempotent automation for safe, duplicate-free processing",
          ]}
          tech={["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "pgvector", "LLMs"]}
          github="https://github.com/deekshitha9131/AI_Email_Assisstant.git"
        />
        <ProjectCard
          title="AI Flight Intelligence"
          description="An end-to-end AI flight intelligence platform for searching real flight options, chatting naturally about travel plans, predicting estimated prices, and ranking recommendations. It combines a React interface with a FastAPI backend, PostgreSQL persistence, JWT authentication, and external flight and LLM integrations."
          image={projectFlightImg}
          features={[
            "JWT-authenticated flight search with origin, destination, dates and cabin options",
            "Context-aware natural-language assistant with validated structured flight parameters",
            "Real-time flight-provider data with honest handling of unavailable results",
            "Machine-learning-based estimated flight-price predictions",
            "Preference-aware flight ranking with clear recommendation explanations",
            "Persistent conversation history and Dockerized local deployment",
          ]}
          tech={["Python", "FastAPI", "React", "PostgreSQL", "SQLAlchemy", "LLMs"]}
          github="https://github.com/deekshitha9131/AI_Flight_Intelligence"
        />
        <ProjectCard
          title="Banking Customer & Transaction Analysis"
          description="An end-to-end banking analytics solution built using MySQL, Python, Power BI, and GitHub. It simulates a real-world banking environment by generating realistic data and transforming it into actionable business insights through SQL analysis and interactive dashboards."
          image={projectBankingImg}
          features={[
            "Normalized database schema with PKs, FKs, indexes & constraints",
            "Realistic data generation using Python & Faker",
            "EDA, customer segmentation, branch & loan portfolio analysis",
            "Window functions, CTEs, views, stored procedures & triggers",
            "Query optimization with EXPLAIN and indexing",
            "Executive, customer, transaction & loan Power BI dashboards",
          ]}
          tech={["MySQL", "Python", "Pandas", "Power BI", "GitHub"]}
          github="https://github.com/deekshitha9131/Banking_Customer_Transaction_Analysis.git"
        />
        <ProjectCard
          title="Chess AI"
          description="A desktop chess application built with Python, Pygame, and python-chess, featuring a modular architecture and an AI opponent powered by Minimax with Alpha-Beta Pruning."
          image={projectChessImg}
          features={[
            "Interactive chess board with legal move validation",
            "AI opponent with 3 difficulty levels",
            "Minimax search with Alpha-Beta pruning",
            "Piece-Square Table evaluation & move ordering",
            "Built-in opening book, live AI stats, SAN history & PGN export",
            "Undo, restart, pawn promotion, checkmate & stalemate detection",
          ]}
          tech={["Python", "Pygame", "python-chess"]}
          github="https://github.com/deekshitha9131/chess-game.git"
        />
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section-container">
      <SectionHeading eyebrow="Experience" title="Where I am today" />
      <div className="glass-card glass-card-hover p-5 md:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[image:var(--gradient-brand)] text-white shadow-[var(--shadow-glow)]">
            <Briefcase className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="text-xl font-semibold">Fresher — Actively Seeking Full-Time Opportunities</h3>
              <span className="text-sm text-muted-foreground">2026 — Present</span>
            </div>
            <p className="mt-3 text-muted-foreground">
              Although I am a fresher, I continuously build projects, improve my technical skills, and enjoy learning new technologies.
              I am excited to contribute to innovative teams and solve meaningful engineering challenges.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  const items = [
    { school: "Sri Indu College of Engineering and Technology, Hyderabad", degree: "B.Tech in Artificial Intelligence & Data Science", period: "2023 — 2027", detail: "Coursework in Data Structures, Algorithms, Databases, Machine Learning, and Artificial Intelligence." },
    { school: "SR Junior College, Hyderabad", degree: "Higher Secondary (12th) — MPC", period: "2021 — 2023", detail: "Science stream with a focus on Mathematics, Physics, and Chemistry." },
  ];
  return (
    <section id="education" className="section-container">
      <SectionHeading eyebrow="Learning" title="Education" />
      <ol className="relative border-l border-white/10 pl-6">
        {items.map((it, i) => (
          <li key={i} className="mb-4 last:mb-0">
            <span className="absolute -left-[9px] mt-1.5 grid h-4 w-4 place-items-center rounded-full bg-[image:var(--gradient-brand)] shadow-[var(--shadow-glow)]">
              <GraduationCap className="h-2.5 w-2.5 text-white" />
            </span>
            <div className="glass-card glass-card-hover p-4 md:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold">{it.school}</h3>
                <span className="text-xs text-muted-foreground">{it.period}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-foreground/90">{it.degree}</p>
              <p className="mt-2 text-sm text-muted-foreground">{it.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Certifications() {
  const certs = [
    {
      title: "SQL (Advanced)",
      issuer: "HackerRank",
      year: "2026",
      date: "20 Jul, 2026",
      image: sqlAdvancedCert,
      credentialId: "BA6F6B6B2EE2",
    },
  ];
  return (
    <section id="certifications" className="section-container">
      <SectionHeading eyebrow="Credentials" title="Certifications" />
      <div className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
        {certs.map((c, i) => (
          <div key={i} className="glass-card glass-card-hover overflow-hidden">
            {c.image && (
              <div className="aspect-[4/3] overflow-hidden border-b border-white/5 bg-white/5">
                <img
                  src={c.image}
                  alt={`${c.title} certificate from ${c.issuer}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            )}
            <div className="p-5">
              <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-[image:var(--gradient-brand)] text-white shadow-[var(--shadow-glow-blue)]">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-widest text-muted-foreground">
                <span>{c.date ?? c.year}</span>
                {c.credentialId && <span className="normal-case tracking-normal">ID: {c.credentialId}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function GithubStats() {
  const user = PROFILE.githubUser;
  return (
    <section id="github" className="section-container">
      <SectionHeading eyebrow="GitHub" title="Activity & Statistics" description="A live snapshot of my open-source activity and language usage." />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="glass-card p-3">
          <img
            loading="lazy"
            src={`https://github-readme-stats.vercel.app/api?username=${user}&show_icons=true&theme=tokyonight&hide_border=true&bg_color=00000000&title_color=a78bfa&icon_color=60a5fa&text_color=cbd5e1`}
            alt="GitHub stats"
            className="w-full"
          />
        </div>
        <div className="glass-card p-3">
          <img
            loading="lazy"
            src={`https://github-readme-streak-stats.herokuapp.com?user=${user}&theme=tokyonight&hide_border=true&background=00000000&stroke=a78bfa&ring=60a5fa&fire=a78bfa&currStreakLabel=cbd5e1`}
            alt="GitHub streak"
            className="w-full"
          />
        </div>
        <div className="glass-card p-3 md:col-span-2">
          <img
            loading="lazy"
            src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${user}&layout=compact&theme=tokyonight&hide_border=true&bg_color=00000000&title_color=a78bfa&text_color=cbd5e1&langs_count=8`}
            alt="Top languages"
            className="mx-auto"
          />
        </div>
        <div className="glass-card p-3 md:col-span-2">
          <img
            loading="lazy"
            src={`https://ghchart.rshah.org/8b5cf6/${user}`}
            alt="GitHub contribution graph"
            className="w-full"
          />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-container">
      <SectionHeading eyebrow="Contact" title="Let's build something together" description="I'm actively looking for full-time AI/Backend Developer roles. The fastest way to reach me is via email, phone, or LinkedIn." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <a href={`mailto:${PROFILE.email}`} className="glass-card glass-card-hover flex items-start gap-4 p-5">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-brand)] text-white">
            <Mail className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Email</div>
            <div className="mt-1 truncate font-medium">{PROFILE.email}</div>
          </div>
        </a>
        <a href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} className="glass-card glass-card-hover flex items-start gap-4 p-5">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-brand)] text-white">
            <Phone className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Phone</div>
            <div className="mt-1 truncate font-medium">{PROFILE.phone}</div>
          </div>
        </a>
        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="glass-card glass-card-hover flex items-start gap-4 p-5">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-brand)] text-white">
            <Linkedin className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">LinkedIn</div>
            <div className="mt-1 truncate font-medium">Connect with me</div>
          </div>
        </a>
        <a href={PROFILE.github} target="_blank" rel="noreferrer" className="glass-card glass-card-hover flex items-start gap-4 p-5">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-brand)] text-white">
            <Github className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">GitHub</div>
            <div className="mt-1 truncate font-medium">See my code</div>
          </div>
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 md:flex-row md:px-8">
        <p className="text-sm text-muted-foreground">
          Built with <span className="text-gradient font-semibold">♥</span> using React and Tailwind CSS.
        </p>
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
