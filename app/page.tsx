'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, AnimatePresence, useInView } from 'framer-motion';
import {
  Code, Server, Database, Cpu, Mail, Github, Linkedin,
  ExternalLink, Terminal, Menu, X, Sun, Moon,
  ArrowUpRight, Download, MapPin, Coffee
} from 'lucide-react';

/* ─────────────────────────────────────────────
   TYPES & CONSTANTS
───────────────────────────────────────────── */
type Theme = 'dark' | 'light';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
];

/* ─────────────────────────────────────────────
   TYPEWRITER HOOK
───────────────────────────────────────────── */

function useTypewriter(words: string[], speed = 70, pause = 2200) {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[index % words.length];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.slice(0, text.length + 1));
        if (text.length + 1 === currentWord.length) {
          setTimeout(() => setIsDeleting(true), pause);
        }
      } else {
        setText(currentWord.slice(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setIndex((prev) => prev + 1);
        }
      }
    }, isDeleting ? speed / 1.5 : speed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, index, words, speed, pause]);

  return text;
}

/* ─────────────────────────────────────────────
   SHARED COMPONENTS
───────────────────────────────────────────── */

function SectionLabel({ children, theme }: { children: React.ReactNode; theme: Theme }) {
  const isDark = theme === 'dark';
  return (
    <div className="flex items-center gap-5 mb-12">
      <motion.span
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className={`font-mono text-sm tracking-[0.35em] uppercase font-semibold ${isDark ? 'text-sky-400' : 'text-sky-600'}`}
      >
        {children}
      </motion.span>
      <div className={`h-px flex-1 ${isDark ? 'bg-gradient-to-r from-sky-500/30 to-transparent' : 'bg-gradient-to-r from-sky-400/40 to-transparent'}`} />
    </div>
  );
}

function SkillBar({ label, pct, delay, theme }: { label: string; pct: number; delay: number; theme: Theme }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const isDark = theme === 'dark';

  return (
    <div ref={ref} className="mb-6">
      <div className={`flex justify-between text-sm font-mono mb-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
        <span className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
          {label}
        </span>
        <span className="font-semibold text-sky-400">{pct}%</span>
      </div>
      <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-white/8' : 'bg-slate-200/70'}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${pct}%` } : {}}
          transition={{ duration: 1.6, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] }}
          className="h-full bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400 shadow-lg shadow-sky-500/30"
        />
      </div>
    </div>
  );
}

function TerminalCard({ lines, theme }: { lines: { p: string; t: string; color?: string }[]; theme: Theme }) {
  const isDark = theme === 'dark';
  return (
    <div className={`rounded-3xl border overflow-hidden font-mono text-sm shadow-2xl transition-all duration-500 ${
      isDark 
        ? 'border-white/10 bg-slate-950/90 shadow-black/50 backdrop-blur-sm' 
        : 'border-slate-200/70 bg-white/90 shadow-slate-300/40 backdrop-blur-sm'
    }`}>
      <div className={`flex items-center gap-3 px-5 py-4 border-b ${isDark ? 'border-white/8 bg-white/5' : 'border-slate-100 bg-slate-50'}`}>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/40 border border-red-500/30" />
          <div className="w-3 h-3 rounded-full bg-amber-500/40 border border-amber-500/30" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/40 border border-emerald-500/30" />
        </div>
        <span className={`ml-3 text-xs uppercase tracking-tight ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
          zsh — 90×24
        </span>
      </div>
      <div className="p-7 space-y-4">
        {lines.map((l, i) => (
          <div key={i} className="flex gap-4">
            <span className="text-sky-500 select-none">❯</span>
            <div className="flex flex-wrap gap-x-3">
              <span className={isDark ? 'text-slate-500' : 'text-slate-500'}>{l.p}</span>
              <span className={l.color || (isDark ? 'text-slate-200' : 'text-slate-800 font-medium')}>{l.t}</span>
            </div>
          </div>
        ))}
        <div className="flex gap-4 items-center mt-5">
          <span className="text-sky-500">❯</span>
          <div className="w-3 h-5 bg-sky-500/70 rounded-sm animate-pulse" />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */

export default function Portfolio() {
  const [theme, setTheme] = useState<Theme>('dark');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const isDark = theme === 'dark';

  const roleText = useTypewriter([
    'Full-Stack Developer',
    'JavaScript & TypeScript',
    'PHP • Python • APIs',
    'Database & Backend',
    'Building for Production',
    'Always Learning'
  ]);

  // Active section observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.4, rootMargin: '0px 0px -40% 0px' }
    );
    document.querySelectorAll('section[id]').forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* ── DATA ── */
  const skillGroups = [
    { 
      title: 'Frontend', 
      items: [
        { l: 'JavaScript / TypeScript', p: 78 },
        { l: 'React • Next.js', p: 72 },
        { l: 'Tailwind CSS • UI Design', p: 80 },
        { l: 'Responsive • Accessibility', p: 75 }
      ]
    },
    { 
      title: 'Backend', 
      items: [
        { l: 'PHP (Laravel / Core)', p: 70 },
        { l: 'Python (Flask / FastAPI)', p: 68 },
        { l: 'REST & GraphQL APIs', p: 72 },
        { l: 'Authentication & Security', p: 65 }
      ]
    },
    { 
      title: 'Database', 
      items: [
        { l: 'MySQL • PostgreSQL', p: 74 },
        { l: 'Schema Design & Normalization', p: 70 },
        { l: 'Query Optimization', p: 68 },
        { l: 'Migrations & Seeding', p: 72 }
      ]
    },
    { 
      title: 'Tools & Practices', 
      items: [
        { l: 'Git • GitHub Workflows', p: 80 },
        { l: 'Docker Basics', p: 55 },
        { l: 'Linux / CLI', p: 75 },
        { l: 'Testing & Debugging', p: 65 }
      ]
    }
  ];

  const projects = [
    {
      title: 'TaskFlow – Advanced Task Manager',
      desc: 'Full-featured task application with priority sorting, due dates, categories, dark mode, and PostgreSQL persistence.',
      tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind'],
      status: 'In Development',
      img: 'https://images.unsplash.com/photo-1587620962725-abab19836100?w=800&q=80'
    },
    {
      title: 'DevJournal – Developer Blog',
      desc: 'Personal blog platform with markdown support, syntax highlighting, search, tags, and admin dashboard.',
      tags: ['Next.js', 'MDX', 'PostgreSQL', 'Tailwind'],
      status: 'In Development',
      img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80'
    },
    {
      title: 'GradeSync – Student Results System',
      desc: 'Complete student management system: input grades, calculate averages, generate reports, export to PDF.',
      tags: ['PHP', 'MySQL', 'Bootstrap', 'PDF Generation'],
      status: 'Completed',
      img: 'https://images.unsplash.com/photo-1551288049-b1f4d2e39e6b?w=800&q=80'
    }
  ];

  return (
    <div className={`min-h-screen selection:bg-sky-600/20 transition-colors duration-700 font-sans ${isDark ? 'bg-[#030712] text-slate-200' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Scroll Progress Bar */}
      <motion.div 
        style={{ scaleX }} 
        className="fixed top-0 left-0 right-0 h-1 z-[999] bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400 origin-left" 
      />

      {/* Navigation */}
      <nav className="fixed top-5 left-1/2 -translate-x-1/2 z-[200] w-[94%] max-w-6xl">
        <div className={`backdrop-blur-2xl border px-6 py-4 rounded-2xl flex items-center justify-between shadow-xl transition-all duration-500 ${
          isDark 
            ? 'bg-slate-900/70 border-white/8 shadow-black/40' 
            : 'bg-white/85 border-slate-200/80 shadow-slate-300/40'
        }`}>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center gap-3 font-mono font-bold text-sky-500 hover:text-sky-400 transition-colors group"
          >
            <Terminal size={20} className="group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-lg">MR_Q</span>
          </button>

          <div className="hidden md:flex items-center gap-2">
            {NAV_LINKS.map(link => (
              <button
                key={link.id}
                onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
                className={`px-5 py-2.5 rounded-xl text-sm font-mono transition-all duration-300 ${
                  activeSection === link.id
                    ? isDark 
                      ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30' 
                      : 'bg-sky-100 text-sky-700 border border-sky-200'
                    : isDark
                      ? 'text-slate-400 hover:text-white hover:bg-white/5'
                      : 'text-slate-600 hover:text-gray-900 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
              className={`p-3 rounded-full transition-all ${isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100'}`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-sky-600" />}
            </button>

            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

            <a 
              href="/cv.pdf" 
              download 
              className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-500 hover:to-cyan-500 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-lg shadow-sky-600/25 active:scale-95"
            >
              <Download size={16} /> Download CV
            </a>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className={`mt-4 p-6 rounded-2xl border md:hidden backdrop-blur-2xl shadow-2xl ${
                isDark ? 'bg-slate-900/95 border-white/10' : 'bg-white/95 border-slate-200'
              }`}
            >
              {NAV_LINKS.map(link => (
                <button
                  key={link.id}
                  onClick={() => {
                    document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' });
                    setIsMenuOpen(false);
                  }}
                  className={`w-full text-left p-5 rounded-xl text-base font-medium border-b last:border-0 transition-colors ${
                    isDark ? 'hover:bg-white/5' : 'hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="relative z-10 pt-28">
        
        {/* HERO */}
        <section className="min-h-screen flex items-center justify-center px-6 pt-10 pb-20">
          <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1 }}
              className="space-y-10 order-2 lg:order-1"
            >
              <div className={`inline-flex items-center gap-3 px-5 py-2.5 rounded-full border font-mono text-sm tracking-wider uppercase ${
                isDark ? 'bg-sky-500/10 border-sky-500/20 text-sky-400' : 'bg-sky-50 border-sky-200 text-sky-700'
              }`}>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Lagos, Nigeria • Open to Work
              </div>

              <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter leading-none">
                OLAGUNJU<br/>
                <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">ABDULQADRI</span>
              </h1>

              <div className="h-10 flex items-center font-mono text-2xl md:text-3xl text-sky-400">
                <span className="text-sky-600 opacity-60 mr-3">{'>'}</span>
                {roleText}
                <span className="w-3 h-8 bg-sky-500 ml-3 animate-pulse rounded-sm" />
              </div>

              <p className={`text-lg md:text-xl leading-relaxed max-w-xl ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                Full-stack developer focused on building reliable, performant web applications with clean architecture and modern tooling.
              </p>

              <div className="flex flex-wrap gap-5 pt-4">
                <button 
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-9 py-5 bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-500 hover:to-cyan-500 text-white rounded-2xl font-bold flex items-center gap-3 shadow-xl shadow-sky-700/25 hover:shadow-2xl hover:shadow-sky-600/40 transition-all active:scale-[0.98]"
                >
                  Explore Projects <ArrowUpRight size={20} />
                </button>

                <div className="flex items-center gap-5 px-6 border-l border-white/10">
                  <a href="https://github.com/goldenprince4u" target="_blank" className="text-slate-400 hover:text-sky-400 transition-colors hover:-translate-y-1">
                    <Github size={28} />
                  </a>
                  <a href="https://linkedin.com/in/YOUR_LINKEDIN" target="_blank" className="text-slate-400 hover:text-sky-400 transition-colors hover:-translate-y-1">
                    <Linkedin size={28} />
                  </a>
                  <a href="https://x.com/Quadri10717433" target="_blank" className="text-slate-400 hover:text-sky-400 transition-colors hover:-translate-y-1">
                    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.3, delay: 0.2 }}
              className="relative order-1 lg:order-2 flex justify-center lg:justify-end"
            >
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-tr from-sky-500/20 via-cyan-500/10 to-emerald-500/20 rounded-full blur-3xl opacity-40 group-hover:opacity-70 transition-opacity duration-1000" />
                <div className={`relative w-72 sm:w-80 md:w-96 aspect-[4/5] rounded-3xl overflow-hidden border-2 transition-all duration-700 group-hover:scale-[1.03] group-hover:rotate-[1deg] ${
                  isDark ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-white'
                }`}>
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80" 
                    alt="Abdulqadri" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-32 px-6 bg-gradient-to-b from-transparent via-slate-950/5 to-transparent">
          <div className="max-w-6xl mx-auto">
            <SectionLabel theme={theme}>01 — Biography</SectionLabel>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
              <div className="lg:col-span-7 space-y-10">
                <h2 className="text-5xl md:text-6xl font-black tracking-tight leading-tight">
                  Purpose-driven development.<br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">Clean code. Fast delivery.</span>
                </h2>

                <div className={`space-y-8 text-lg leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  <p>
                    I'm Abdulqadri — a full-stack developer from Lagos who believes software should be reliable, maintainable, and genuinely useful.
                  </p>
                  <p>
                    I specialize in building end-to-end web applications with strong focus on clean architecture, performance, and developer experience.
                    Currently expanding into data pipelines and infrastructure fundamentals.
                  </p>
                  <p>
                    Every line of code I write is intentional. I ship early, iterate fast, and continuously improve.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 pt-6">
                  {['TypeScript', 'Next.js', 'PostgreSQL', 'API Design', 'Clean Architecture', 'Performance'].map(tag => (
                    <span 
                      key={tag} 
                      className={`px-5 py-2.5 rounded-2xl text-sm font-medium border transition-colors ${
                        isDark 
                          ? 'border-sky-500/20 bg-sky-500/5 text-sky-300 hover:bg-sky-500/10' 
                          : 'border-sky-600/30 bg-sky-50 text-sky-700 hover:bg-sky-100'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <TerminalCard 
                  theme={theme} 
                  lines={[
                    { p: 'whoami', t: 'Abdulqadri (Mr_Q)', color: 'text-emerald-400' },
                    { p: 'location', t: 'Lagos, Nigeria' },
                    { p: 'stack', t: 'TypeScript • Next.js • PHP • Python • PostgreSQL' },
                    { p: 'focus', t: 'Reliable full-stack applications' },
                    { p: 'status', t: 'Available for full-time & freelance' }
                  ]} 
                />
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionLabel theme={theme}>02 — Technical Skills</SectionLabel>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
              {skillGroups.map((group, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.15 }}
                  className="space-y-8"
                >
                  <h3 className="font-mono text-lg font-bold text-sky-400 flex items-center gap-3">
                    <span className="opacity-40">0{i+1}</span>
                    {group.title}
                  </h3>
                  
                  <div className="space-y-7">
                    {group.items.map((skill, j) => (
                      <SkillBar 
                        key={j} 
                        label={skill.l} 
                        pct={skill.p} 
                        delay={j * 200} 
                        theme={theme} 
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-32 px-6 bg-gradient-to-b from-transparent via-slate-950/5 to-transparent">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
              <div>
                <SectionLabel theme={theme}>03 — Portfolio</SectionLabel>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter">Selected Work</h2>
              </div>
              <p className={`max-w-md text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Production-grade applications focused on usability, performance, and maintainability.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {projects.map((proj, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: i * 0.15 }}
                  className={`group relative rounded-3xl border overflow-hidden transition-all duration-500 ${
                    isDark 
                      ? 'bg-slate-900/40 border-white/8 hover:border-sky-500/40' 
                      : 'bg-white border-slate-200 hover:shadow-2xl hover:border-sky-400/40'
                  }`}
                >
                  <div className="h-64 overflow-hidden relative">
                    <img 
                      src={proj.img} 
                      alt={proj.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                    <div className={`absolute top-5 right-5 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md border ${
                      proj.status === 'Live' 
                        ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' 
                        : 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                    }`}>
                      {proj.status}
                    </div>
                  </div>

                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-sky-400 transition-colors">
                      {proj.title}
                    </h3>
                    <p className={`text-base leading-relaxed mb-6 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {proj.desc}
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {proj.tags.map(tag => (
                        <span 
                          key={tag} 
                          className={`text-xs font-mono px-3 py-1.5 rounded-xl ${
                            isDark ? 'bg-white/5 text-slate-300' : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-32 px-6">
          <div className="max-w-5xl mx-auto text-center space-y-12">
            <SectionLabel theme={theme}>04 — Let's Connect</SectionLabel>
            
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
              Ready to build <span className="text-sky-400">something</span> great?
            </h2>

            <p className={`text-xl max-w-3xl mx-auto ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Open to full-time roles, freelance projects, or technical discussions. I respond within 24 hours.
            </p>

            <div className="flex flex-wrap justify-center gap-6 pt-8">
              <a 
                href="mailto:quadridaboss4u@gmail.com" 
                className="group flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-500 hover:to-cyan-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-sky-700/30 hover:shadow-2xl transition-all hover:-translate-y-1"
              >
                <Mail size={22} />
                <span>Email Me</span>
              </a>

              <a 
                href="https://github.com/goldenprince4u" 
                target="_blank"
                className="group flex items-center gap-3 px-10 py-5 border-2 border-sky-600 text-sky-400 rounded-2xl font-bold text-lg hover:bg-sky-950/30 transition-all hover:-translate-y-1"
              >
                <Github size={22} />
                <span>GitHub</span>
              </a>

              <a 
                href="https://linkedin.com/in/YOUR_PROFILE" 
                target="_blank"
                className="group flex items-center gap-3 px-10 py-5 border-2 border-sky-600 text-sky-400 rounded-2xl font-bold text-lg hover:bg-sky-950/30 transition-all hover:-translate-y-1"
              >
                <Linkedin size={22} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className={`py-16 border-t px-6 text-center ${isDark ? 'border-white/5 bg-slate-950/30' : 'border-slate-200 bg-white'}`}>
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3 font-mono text-sky-500 opacity-70">
              <Terminal size={16} /> MR_Q © {new Date().getFullYear()}
            </div>
            
            <div className="flex gap-8">
              {['GitHub', 'LinkedIn', 'X'].map((platform, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className={`text-sm font-mono tracking-wider uppercase hover:text-sky-400 transition-colors ${
                    isDark ? 'text-slate-500' : 'text-slate-500'
                  }`}
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </main>

      {/* Global Styles */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');

        :root {
          --font-sans: 'Inter', system-ui, sans-serif;
          --font-mono: 'JetBrains Mono', ui-monospace, monospace;
        }

        body {
          font-family: var(--font-sans);
          scroll-behavior: smooth;
        }

        .font-mono {
          font-family: var(--font-mono);
        }

        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: transparent;
        }

        ::-webkit-scrollbar-thumb {
          background: ${isDark ? '#334155' : '#cbd5e1'};
          border-radius: 10px;
          border: 3px solid ${isDark ? '#030712' : 'white'};
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #0ea5e9;
        }
      `}</style>
    </div>
  );
}