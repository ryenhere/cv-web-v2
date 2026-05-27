import { useEffect, useRef, useState } from "react";

// ─── ScrollReveal Component ───────────────────────────────────────────
function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-800 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
      style={{ transitionDelay: `${delay}ms`, transitionDuration: "800ms" }}
    >
      {children}
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-dark-900/80 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/10"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#hero" className="text-lg font-bold tracking-tight">
          <span className="gradient-text">Arya</span>
          <span className="text-white/60 font-normal">.dev</span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {["About", "Skills", "Portfolio", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-white/50 transition-colors duration-300 hover:text-white/90 hover:gradient-text"
            >
              {item}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-5 py-2 text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30 hover:scale-105"
          >
            Contact
          </a>
        </div>
        {/* Mobile menu button */}
        <MobileMenu />
      </div>
    </nav>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="relative flex h-10 w-10 items-center justify-center rounded-full glass-light text-white"
        aria-label="Toggle menu"
      >
        <div className="flex flex-col gap-1.5">
          <span
            className={`block h-0.5 w-5 rounded bg-white transition-all duration-300 ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 rounded bg-white transition-all duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 rounded bg-white transition-all duration-300 ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </div>
      </button>
      {open && (
        <div className="absolute left-4 right-4 top-20 rounded-2xl glass border border-white/10 p-6 shadow-2xl">
          <div className="flex flex-col gap-4">
            {["About", "Skills", "Portfolio", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-white/70 transition-colors hover:text-white"
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Contact Me
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24"
    >
      {/* Background particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="particle h-64 w-64 -top-32 -left-32 bg-purple-500/10 blur-[100px]" />
        <div className="particle h-96 w-96 top-1/3 -right-48 bg-blue-500/10 blur-[120px]" />
        <div className="particle h-48 w-48 bottom-1/4 left-1/4 bg-cyan-500/10 blur-[80px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <ScrollReveal>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full glass-light px-5 py-2 text-sm text-white/70 border border-white/5">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for projects
          </div>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <h1 className="mb-4 text-5xl font-bold leading-tight tracking-tight md:text-7xl lg:text-8xl">
            <span className="text-white">Hi, I'm </span>
<span className="gradient-text glow-text">Arya</span>
        <br />
        <span className="text-white/80">Basgilano</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <p className="mx-auto mb-6 max-w-2xl text-lg text-white/50 md:text-xl">
            A multidisciplinary digital creator — crafting visuals, code, and content that captivate. 
            <span className="text-white/70"> CapCut • Alight Motion • Canva • Code • Content</span>
          </p>
        </ScrollReveal>

        <ScrollReveal delay={450}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-400 p-[2px] transition-all duration-300 hover:scale-105"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-dark-900 px-7 py-3 text-sm font-semibold text-white transition-all duration-300 group-hover:bg-transparent">
                Contact Me
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 rounded-full glass-light border border-white/10 px-7 py-3 text-sm font-semibold text-white/80 transition-all duration-300 hover:border-purple-500/40 hover:text-white hover:shadow-lg hover:shadow-purple-500/10"
            >
              View Portfolio
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={600}>
          <div className="mt-16 flex items-center justify-center gap-6 text-white/30">
            {[
              { label: "CapCut", icon: "🎬" },
              { label: "After Effects", icon: "✨" },
              { label: "Canva", icon: "🎨" },
              { label: "Code", icon: "💻" },
              { label: "Content", icon: "📱" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center gap-1.5 transition-all duration-300 hover:text-white/70 hover:scale-110"
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-[10px] font-medium tracking-wider uppercase">{item.label}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
        <div className="flex flex-col items-center gap-2 text-white/20">
          <span className="text-[10px] tracking-widest uppercase">Scroll</span>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}

// ─── About Section ────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="relative px-6 py-28 md:py-36">
      <div className="pointer-events-none absolute inset-0 bg-grid" />
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full glass-light px-4 py-1.5 text-xs font-medium text-purple-400 border border-purple-500/10">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
            About Me
          </div>
        </ScrollReveal>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <ScrollReveal delay={100}>
            <div>
              <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
                Turning ideas into{" "}
                <span className="gradient-text">digital reality</span>
              </h2>
              <div className="space-y-4 text-white/50 leading-relaxed">
                <p>
                  I'm a passionate digital creator with expertise across multiple creative disciplines.
                  From video editing with <span className="text-white/80 font-medium">CapCut</span> and{" "}
                  <span className="text-white/80 font-medium">Alight Motion</span> to graphic design
                  with <span className="text-white/80 font-medium">Canva</span>, I bring visual stories
                  to life.
                </p>
                <p>
                  Beyond design, I'm also a <span className="text-white/80 font-medium">programmer</span>{" "}
                  who builds clean, functional web applications, and a{" "}
                  <span className="text-white/80 font-medium">content creator</span> who understands
                  what resonates with audiences. This blend of technical and creative skills lets me
                  deliver work that's both beautiful and effective.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                {[
                  { label: "2+ Years", sub: "Experience" },
                  { label: "50+ Projects", sub: "Completed" },
                  { label: "5 Skills", sub: "Mastered" },
                ].map((s, i) => (
                  <div
                    key={i}
                    className="rounded-2xl glass-light border border-white/5 px-6 py-4 text-center transition-all duration-300 hover:border-purple-500/20 hover:shadow-lg hover:shadow-purple-500/5"
                  >
                    <div className="text-lg font-bold gradient-text">{s.label}</div>
                    <div className="text-xs text-white/40">{s.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={250}>
            <div className="relative flex items-center justify-center">
              <div className="relative h-72 w-72 md:h-96 md:w-96">
                {/* Decorative rings */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600/20 via-blue-500/10 to-cyan-400/20 animate-pulse-glow blur-2xl" />
                <div className="absolute inset-4 rounded-full border border-purple-500/20 animate-float" />
                <div className="absolute inset-8 rounded-full border border-blue-500/10" />
                <div className="absolute inset-12 rounded-full border border-cyan-400/5" />
                
                {/* Avatar placeholder */}
                <div className="absolute inset-16 flex items-center justify-center rounded-full glass border border-white/10 shadow-2xl">
                  <span className="text-6xl md:text-7xl">✨</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

// ─── Skills Section ──────────────────────────────────────────────────
const skills = [
  { name: "CapCut Editing", level: 95, icon: "🎬", color: "from-purple-500 to-purple-600" },
  { name: "Alight Motion", level: 90, icon: "✨", color: "from-pink-500 to-rose-500" },
  { name: "Canva Design", level: 92, icon: "🎨", color: "from-blue-500 to-cyan-400" },
  { name: "Programming", level: 80, icon: "💻", color: "from-emerald-500 to-teal-500" },
  { name: "Content Creation", level: 88, icon: "📱", color: "from-orange-500 to-amber-500" },
];

function SkillCard({
  skill,
  index,
}: {
  skill: (typeof skills)[0];
  index: number;
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 150);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className={`group rounded-2xl glass-light border border-white/5 p-6 transition-all duration-500 hover:border-purple-500/20 hover:shadow-xl hover:shadow-purple-500/5 hover:-translate-y-1 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="mb-4 flex items-center gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-dark-700 to-dark-600 text-xl shadow-inner">
          {skill.icon}
        </span>
        <div>
          <h3 className="font-semibold text-white">{skill.name}</h3>
          <span className="text-xs text-white/40">Expertise Level</span>
        </div>
        <span className="ml-auto text-lg font-bold gradient-text">{skill.level}%</span>
      </div>
      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-dark-700">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out ${
            visible ? "progress-animate" : ""
          }`}
          style={{ width: visible ? `${skill.level}%` : "0%" }}
        />
        <div
          className={`absolute inset-0 rounded-full bg-gradient-to-r ${skill.color} opacity-20 blur-md transition-all duration-1000 ${
            visible ? "opacity-20" : "opacity-0"
          }`}
          style={{ width: visible ? `${skill.level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="relative px-6 py-28 md:py-36">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-0 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/5 blur-[150px]" />
      </div>
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full glass-light px-4 py-1.5 text-xs font-medium text-blue-400 border border-blue-500/10">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            My Expertise
          </div>
        </ScrollReveal>

        <div className="mb-16">
          <ScrollReveal delay={100}>
            <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
              Skills &{" "}
              <span className="gradient-text">Proficiencies</span>
            </h2>
            <p className="mt-4 max-w-xl text-white/40">
              Years of hands-on experience across creative and technical disciplines, 
              refined through real projects and continuous learning.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>

        {/* Badge row */}
        <ScrollReveal delay={500}>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
            {[
              "Video Editor",
              "Motion Designer",
              "Graphic Designer",
              "Frontend Dev",
              "Content Strategist",
              "Creative Thinker",
            ].map((badge) => (
              <span
                key={badge}
                className="badge-glow relative rounded-full glass-light px-5 py-2.5 text-xs font-medium text-white/70 border border-white/5 transition-all duration-300 hover:border-purple-500/30 hover:text-white"
              >
                {badge}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// ─── Portfolio Section ────────────────────────────────────────────────
const projects = [
  {
    title: "Cinematic Travel Reel",
    category: "CapCut Edit",
    desc: "A high-energy travel montage with seamless transitions, color grading, and immersive sound design.",
    icon: "🎬",
    tags: ["CapCut", "Color Grading", "Transitions"],
  },
  {
    title: "Motion Graphics Intro",
    category: "Alight Motion",
    desc: "Animated logo reveal with particle effects, 3D text, and smooth keyframe animations.",
    icon: "✨",
    tags: ["Alight Motion", "Keyframes", "Particles"],
  },
  {
    title: "Brand Identity Suite",
    category: "Canva Design",
    desc: "Complete brand package including logo, social media templates, and presentation deck.",
    icon: "🎨",
    tags: ["Canva", "Branding", "Templates"],
  },
  {
    title: "Personal Portfolio Web",
    category: "Programming",
    desc: "Responsive, modern portfolio website built with React, Tailwind, and smooth animations.",
    icon: "💻",
    tags: ["React", "Tailwind", "TypeScript"],
  },
  {
    title: "TikTok Content Series",
    category: "Content Creation",
    desc: "Viral-ready short-form content strategy with trending edits, transitions, and hooks.",
    icon: "📱",
    tags: ["TikTok", "Editing", "Strategy"],
  },
  {
    title: "Music Visualizer",
    category: "Alight Motion",
    desc: "Audio-reactive visualizer with waveform animation and custom design elements.",
    icon: "🎵",
    tags: ["Alight Motion", "Audio", "Visuals"],
  },
];

function PortfolioCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 120);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden rounded-2xl glass-light border border-white/5 p-6 transition-all duration-700 hover:border-purple-500/20 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-2 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Hover gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-purple-600/0 via-transparent to-blue-500/0 opacity-0 transition-all duration-500 group-hover:from-purple-600/10 group-hover:to-blue-500/10 group-hover:opacity-100" />

      <div className="relative z-10">
        <div className="mb-4 flex items-center justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-dark-700 to-dark-600 text-xl shadow-inner">
            {project.icon}
          </span>
          <span className="rounded-full bg-purple-500/10 px-3 py-1 text-[10px] font-medium tracking-wider text-purple-400 uppercase">
            {project.category}
          </span>
        </div>
        <h3 className="mb-2 text-lg font-semibold text-white transition-colors group-hover:gradient-text">
          {project.title}
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-white/40">{project.desc}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/5 px-3 py-1 text-[10px] font-medium text-white/40 transition-all duration-300 group-hover:bg-purple-500/10 group-hover:text-purple-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="relative px-6 py-28 md:py-36">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 h-72 w-72 translate-x-1/3 -translate-y-1/3 rounded-full bg-blue-500/5 blur-[120px]" />
      </div>
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full glass-light px-4 py-1.5 text-xs font-medium text-cyan-400 border border-cyan-500/10">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
            Portfolio
          </div>
        </ScrollReveal>

        <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <ScrollReveal delay={100}>
            <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
              Featured{" "}
              <span className="gradient-text">Work</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="max-w-md text-sm text-white/40">
              A selection of projects showcasing my expertise across video editing, 
              motion design, graphic design, programming, and content creation.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <PortfolioCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" className="relative px-6 py-28 md:py-36">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 translate-y-1/2 rounded-full bg-purple-500/5 blur-[150px]" />
      </div>
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full glass-light px-4 py-1.5 text-xs font-medium text-pink-400 border border-pink-500/10">
            <span className="h-1.5 w-1.5 rounded-full bg-pink-500" />
            Get In Touch
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h2 className="mb-4 text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
            Let's{" "}
            <span className="gradient-text-alt">create</span>{" "}
            something amazing
          </h2>
          <p className="mb-12 max-w-xl text-white/40">
            Have a project in mind? Let's collaborate and bring your vision to life. 
            Reach out through any of the channels below.
          </p>
        </ScrollReveal>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Contact Card */}
          <ScrollReveal delay={200}>
            <div className="group relative overflow-hidden rounded-3xl glass border border-white/5 p-8 transition-all duration-500 hover:border-purple-500/20 hover:shadow-2xl hover:shadow-purple-500/10">
              {/* Decorative gradient */}
              <div className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-gradient-to-br from-purple-600/20 to-blue-500/20 blur-3xl transition-all duration-500 group-hover:from-purple-600/30 group-hover:to-blue-500/30" />
              
              <h3 className="relative mb-6 text-xl font-semibold text-white">
                📬 Email Me
              </h3>
              <div className="relative space-y-5">
                <a
                  href="mailto:aryabasgilano@gmail.com"
                  className="flex items-center gap-4 rounded-2xl bg-dark-700/50 px-5 py-4 text-sm text-white/70 transition-all duration-300 hover:bg-dark-700 hover:text-white hover:shadow-lg group/email"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600/20 to-blue-500/20 text-base">
                    ✉️
                  </span>
                  <span className="truncate font-mono text-sm tracking-tight group-hover/email:text-white">
                    aryabasgilano@gmail.com
                  </span>
                  <svg
                    className="ml-auto h-4 w-4 shrink-0 text-white/30 transition-all duration-300 group-hover/email:translate-x-1 group-hover/email:text-purple-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
                <a
                  href="mailto:aryabasgilano4@gmail.com"
                  className="flex items-center gap-4 rounded-2xl bg-dark-700/50 px-5 py-4 text-sm text-white/70 transition-all duration-300 hover:bg-dark-700 hover:text-white hover:shadow-lg group/email"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-600/20 to-rose-500/20 text-base">
                    ✉️
                  </span>
                  <span className="truncate font-mono text-sm tracking-tight group-hover/email:text-white">
                    aryabasgilano4@gmail.com
                  </span>
                  <svg
                    className="ml-auto h-4 w-4 shrink-0 text-white/30 transition-all duration-300 group-hover/email:translate-x-1 group-hover/email:text-pink-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>

              <div className="relative mt-8 border-t border-white/5 pt-6">
                <p className="text-xs text-white/30">
                  Response time: Usually within 24 hours
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Social & Info */}
          <ScrollReveal delay={300}>
            <div className="space-y-6">
              <div className="rounded-3xl glass border border-white/5 p-8 transition-all duration-500 hover:border-blue-500/20">
                <h3 className="mb-6 text-xl font-semibold text-white">
                  🌐 Connect With Me
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { name: "Instagram", icon: "📸", href: "#", color: "hover:border-pink-500/30 hover:shadow-pink-500/5" },
                    { name: "YouTube", icon: "▶️", href: "#", color: "hover:border-red-500/30 hover:shadow-red-500/5" },
                    { name: "TikTok", icon: "🎵", href: "#", color: "hover:border-cyan-500/30 hover:shadow-cyan-500/5" },
                    { name: "GitHub", icon: "💻", href: "#", color: "hover:border-purple-500/30 hover:shadow-purple-500/5" },
                  ].map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      className={`group/social flex items-center gap-3 rounded-xl bg-dark-700/50 px-4 py-3.5 text-sm text-white/60 transition-all duration-300 ${social.color} hover:bg-dark-700 hover:text-white`}
                    >
                      <span className="text-lg">{social.icon}</span>
                      <span className="font-medium">{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl glass border border-white/5 p-8 transition-all duration-500 hover:border-emerald-500/20">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 text-xl">
                    💬
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">Let's Work Together</h3>
                    <p className="text-sm text-white/40">
                      Open for freelance and collaboration
                    </p>
                  </div>
                </div>
                <a
                  href="mailto:aryabasgilano@gmail.com"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30 hover:scale-[1.02]"
                >
                  Start a Conversation
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="relative border-t border-white/5 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <a href="#hero" className="text-lg font-bold tracking-tight">
              <span className="gradient-text">Arya</span>
              <span className="text-white/40 font-normal">.dev</span>
            </a>
            <p className="mt-1 text-xs text-white/30">
              Crafting digital experiences with creativity & code.
            </p>
          </div>
          <div className="flex items-center gap-6">
            {["About", "Skills", "Portfolio", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xs font-medium text-white/40 transition-colors duration-300 hover:text-white/80"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 border-t border-white/5 pt-6 text-center text-xs text-white/20">
          &copy; {new Date().getFullYear()} Arya Basgilano. Crafted with passion.
        </div>
      </div>
    </footer>
  );
}

// ─── Floating CTA Button ──────────────────────────────────────────────
function FloatingCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#contact"
      className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-500 text-white shadow-xl shadow-purple-500/30 transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/40 ${
        show ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 pointer-events-none"
      }`}
      aria-label="Contact me"
    >
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    </a>
  );
}

// ─── App ──────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-dark-900 text-white selection:bg-purple-500/30 selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Portfolio />
      <Contact />
      <Footer />
      <FloatingCTA />
    </div>
  );
}
