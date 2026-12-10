import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, CalendarDays, Check, Code2, Flag, Github, GraduationCap, Layers, Linkedin, Mail, Menu, Network, Shield, ShieldCheck, Sparkles, Terminal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GuardianPreview, MonitoringPreview, ProfileVisual } from "@/components/portfolio-visuals";
import { contact, education, projects } from "@/lib/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Harish Deishmuk | Cybersecurity & Developer Portfolio" },
    { name: "description", content: "Explore Harish Deishmuk’s cybersecurity portfolio, technical skills and Java projects. B.Tech CSE (Cybersecurity) student at SRM IST, Tiruchirappalli." },
    { property: "og:title", content: "Harish Deishmuk | Cybersecurity Portfolio" },
    { property: "og:description", content: "A security-first mindset. Explore Harish’s education, hands-on learning and application monitoring projects." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Portfolio,
});

const navigation = ["Home", "About", "Education", "Skills", "Projects", "Contact"];
const highlights = [
  { icon: ShieldCheck, title: "Cybersecurity Enthusiast", detail: "Curiosity driven. Security focused." },
  { icon: BookOpen, title: "Continuous Learner", detail: "Exploring, experimenting, evolving." },
  { icon: Code2, title: "Project-Oriented Developer", detail: "Turning knowledge into practical solutions." },
];
const skillGroups = [
  { icon: Code2, title: "Programming Languages", skills: [{ symbol: "Py", name: "Python" }, { symbol: "Ja", name: "Java" }, { symbol: "C", name: "C" }, { symbol: "C++", name: "C++" }] },
  { icon: Terminal, title: "Development & Technical Tools", skills: [{ symbol: "git", name: "Git" }, { symbol: "<> ", name: "GitHub" }, { symbol: "~", name: "Linux" }, { symbol: "▤", name: "Docker" }] },
  { icon: Shield, title: "Practical Cybersecurity", skills: [{ symbol: ">_", name: "Capture The Flag (CTF) Challenges" }, { symbol: "#", name: "Hands-on Cybersecurity Learning" }] },
];

function SocialLinks({ className = "" }: { className?: string }) {
  return <div className={className}>
    <Button variant="ghost" size="icon" asChild><a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Github size={17} /></a></Button>
    <Button variant="ghost" size="icon" asChild><a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Linkedin size={17} /></a></Button>
    <Button variant="ghost" size="icon" asChild><a href={`mailto:${contact.email}`} aria-label="Email Harish"><Mail size={17} /></a></Button>
  </div>;
}

function Wordmark() {
  return <a className="wordmark" href="#home" aria-label="Harish Deishmuk home"><Terminal size={20} /><div>HARISH<span>.</span>DEISHMUK</div></a>;
}

function SectionHeading({ number, label, first, accent, description }: { number: string; label: string; first: string; accent: string; description?: string }) {
  return <div className="section-heading"><div className="eyebrow">{number} / {label}</div><h2>{first} <span>{accent}</span></h2>{description && <p>{description}</p>}</div>;
}

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [year, setYear] = useState(2026);
  useEffect(() => {
    setYear(new Date().getFullYear());
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-20% 0px -55% 0px", threshold: 0 });
    for (const name of navigation) {
      const element = document.getElementById(name.toLowerCase());
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return <>
    <header className="site-header"><div className="shell header-inner"><Wordmark /><nav className="desktop-nav" aria-label="Main navigation">{navigation.map((name) => <a key={name} className={`nav-link ${active === name.toLowerCase() ? "active" : ""}`} href={`#${name.toLowerCase()}`}>{name}</a>)}</nav><Button className="header-connect" variant="glass" size="sm" asChild><a href="#contact">Let’s Connect <ArrowUpRight size={13} /></a></Button><Button className="mobile-menu-button" variant="ghost" size="icon" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button></div>{menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{navigation.map((name) => <a key={name} href={`#${name.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{name}</a>)}</nav>}</header>
    <main>
      <section id="home" className="hero"><div className="shell"><div className="hero-layout"><div className="hero-copy"><div className="eyebrow">Curiosity. Code. Cybersecurity.</div><p className="intro-greeting">Hi, I’m</p><h1>Harish<br />Deishmuk<span className="text-lavender">.</span></h1><div className="hero-role">Cybersecurity Student <span>|</span> Tech Enthusiast<br className="hidden" /><span>|</span> Aspiring Security Professional</div><p className="hero-description">I’m passionate about cybersecurity, technology, and exploring innovative solutions to real-world problems. I continuously develop my technical knowledge through hands-on projects, programming, and cybersecurity challenges.</p><div className="hero-actions"><Button variant="portfolio" size="lg" asChild><a href="#projects">Explore My Projects <ArrowUpRight /></a></Button><Button variant="glass" size="lg" asChild><a href="#contact">Contact Me <ArrowRight /></a></Button></div><div className="hero-socials"><span className="social-label">FIND ME ON</span><span className="social-line" /><SocialLinks className="flex gap-1 text-muted-foreground" /></div></div><ProfileVisual /></div><div className="hero-bottom"><span className="student-note"><GraduationCap size={15} /> B.Tech CSE (Cybersecurity) · SRM IST</span><a className="scroll-note" href="#about">SCROLL TO EXPLORE <ArrowDown size={13} /></a></div></div></section>
      <div className="interest-strip"><div className="shell interest-inner"><span className="interest-item"><ShieldCheck size={18} /> Cybersecurity</span><span className="strip-divider" /><span className="interest-item"><Terminal size={18} /> Ethical Hacking</span><span className="strip-divider" /><span className="interest-item"><Network size={18} /> Network Security</span><span className="strip-divider" /><span className="interest-item"><Code2 size={18} /> Software Development</span></div></div>
      <section id="about" className="content-section"><div className="shell"><SectionHeading number="01" label="The person behind the code" first="About" accent="Me" /><div className="about-layout"><div className="about-copy"><p>I’m <strong>Harish Deishmuk</strong>, a second-year Cybersecurity student at <strong>SRM Institute of Science and Technology, Tiruchirappalli.</strong></p><p>I’m passionate about cybersecurity, technology, and exploring innovative solutions to real-world problems. I have a strong interest in ethical hacking, network security, and software development.</p><p>I continuously work on improving my technical skills through hands-on projects, learning, and practical experiences.</p><p>I’m a creative, career-focused individual who believes in continuous learning, personal growth, and building a successful career in the cybersecurity field.</p></div><div className="highlight-list">{highlights.map(({ icon: Icon, title, detail }) => <div className="highlight-card" key={title}><span className="highlight-icon"><Icon size={21} /></span><div><h3>{title}</h3><p>{detail}</p></div></div>)}</div></div></div></section>
      <section id="education" className="content-section"><div className="shell"><SectionHeading number="02" label="Building my foundation" first="My" accent="Education" /><div className="education-row"><span className="education-icon"><GraduationCap size={28} /></span><div className="education-main"><h3>{education.degree}</h3><p>{education.institution}</p><span className="education-period"><CalendarDays size={14} /> {education.period}</span></div><span className="status"><i />{education.status}</span></div></div></section>
      <section id="skills" className="content-section"><div className="shell"><SectionHeading number="03" label="My technical toolkit" first="Technical" accent="Skills" description="The languages, tools, and practical skills I’m building with." /><div className="skills-grid">{skillGroups.map(({ icon: Icon, title, skills }) => <div className="skill-card" key={title}><Icon className="skill-category-icon" size={26} strokeWidth={1.5} /><h3>{title}</h3>{skills.map((skill) => <div className="skill-item" key={skill.name}><span className="skill-letter">{skill.symbol}</span>{skill.name}</div>)}</div>)}</div></div></section>
      <section id="projects" className="content-section"><div className="shell"><SectionHeading number="04" label="Learning through building" first="My" accent="Projects" description="From practical applications to ideas for a more secure digital world." /><div className="projects-grid">{projects.map((project) => <article className="project-card" key={project.number}>{project.started ? <MonitoringPreview /> : <GuardianPreview />}<div className="project-content"><div className="project-meta"><span className="project-number">PROJECT / {project.number}</span><span className={`status ${project.started ? "status-completed" : ""}`}><i />{project.status}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-footnote">{project.started ? <><Check size={13} /> Completed academic project</> : <><BookOpen size={13} /> Research & planning · Development has not started</>}</div></div></article>)}</div></div></section>
      <section className="content-section"><div className="shell learning-band"><div><div className="eyebrow">Always moving forward</div><h2>A learning-first mindset.</h2></div><div className="learning-items"><span className="learning-item"><BookOpen size={17} /> Independent technical learning</span><span className="learning-item"><Flag size={17} /> Hands-on CTF challenges</span><span className="learning-item"><Layers size={17} /> Academic project development</span><span className="learning-item"><Sparkles size={17} /> Cybersecurity exploration</span></div></div></section>
      <section id="contact" className="contact-section"><div className="shell contact-layout"><div><div className="eyebrow">05 / Start a conversation</div><h2>Let’s <span>Connect.</span></h2><p>I’m always interested in connecting with technology enthusiasts, cybersecurity learners, developers, and people who love exploring innovative ideas.</p><Button variant="portfolio" size="lg" className="mt-6" asChild><a href={`mailto:${contact.email}`}><Mail size={16} /> Email Me <ArrowUpRight size={16} /></a></Button></div><div className="contact-links"><a className="contact-link" href={`mailto:${contact.email}`}><Mail size={21} /><div><small>EMAIL</small><span>{contact.email}</span></div><ArrowUpRight size={17} /></a><a className="contact-link" href={contact.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={21} /><div><small>LINKEDIN</small><span>Harish Deishmuk</span></div><ArrowUpRight size={17} /></a><a className="contact-link" href={contact.github} target="_blank" rel="noopener noreferrer"><Github size={21} /><div><small>GITHUB</small><span>HarishDeishmuk</span></div><ArrowUpRight size={17} /></a></div></div></section>
    </main>
    <footer className="footer"><div className="shell footer-inner"><Wordmark /><p>© {year} · Designed & Developed by <span>Harish Deishmuk</span></p><SocialLinks className="footer-socials text-muted-foreground" /></div></footer>
  </>;
}
