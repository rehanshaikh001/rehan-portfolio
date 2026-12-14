import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Sun, Moon, Code2, Database, Boxes, Workflow, BriefcaseBusiness, GraduationCap, MapPin, ExternalLink, Sparkles, Layers3 } from "lucide-react";

const profile = {
  name: "Rehan Shaikh",
  role: "Software Developer",
  location: "Mumbai, India",
  experience: "2+ years",
  github: "https://github.com/rehanshaikh001",
  email: "",
  linkedin: "",
  headline: "Building software. Solving logistics challenges. Exploring AI.",
  about: "I'm a software developer working on business applications for the logistics domain. I build and maintain web applications, translate operational workflows into software, and enjoy improving the way people work through thoughtful engineering.",
  focus: "Growing towards AI application engineering by combining practical software development with logistics-domain knowledge."
};

const skills = [
  { group: "Backend & platform", icon: Code2, items: ["C#", ".NET / ASP.NET Core", "ASP.NET MVC", "Classic ASP", "REST APIs", "Dapper", "Entity Framework"] },
  { group: "Data & infrastructure", icon: Database, items: ["SQL Server", "Stored Procedures", "User-Defined Types", "Firebase", "Git"] },
  { group: "Frontend", icon: Layers3, items: ["JavaScript", "jQuery", "React", "HTML5", "CSS3 / SCSS", "Bootstrap"] },
  { group: "Automation & AI", icon: Workflow, items: ["Playwright", "n8n", "AI integrations", "Workflow automation"] }
];

const projects = [
  { title: "Logistics ERP & Operations Platform", type: "Professional", tag: "Enterprise", description: "Contributed to enterprise logistics software supporting CRM, warehouse, transport and freight-forwarding workflows, alongside billing, operational reports and multi-company requirements.", stack: [".NET 8 MVC", "Dapper", "SQL Server"], points: ["Business workflow implementation", "Billing and reporting", "Multi-company operations"] },
  { title: "Account Packages — Billing", type: "Professional", tag: "Enterprise", description: "A billing and accounts workflow for logistics customers, covering sales and purchase bills, GST/TDS-related reporting, receipts, payments and outstanding views.", stack: [".NET", "SQL Server", "Stored Procedures"], points: ["Sales and purchase billing", "Receivable / payable tracking", "Financial reports"] },
  { title: "CRM & Container / Warehouse Workflows", type: "Professional", tag: "Enterprise", description: "Customer and operational workflows involving leased containers, inventory, and inward/outward movement visibility.", stack: [".NET MVC", "SQL Server", "JavaScript"], points: ["Customer workflows", "Inventory visibility", "Container movement"] },
  { title: "EDI Learning Suite", type: "Independent", tag: "Learning", description: "A learning-focused export/import EDI application concept exploring structured shipment data, master data, document-driven workflows and form validation.", stack: [".NET 8", "Dapper", "SQL Server"], points: ["Export workflow exploration", "Master-data design", "Document processing concepts"] },
  { title: "Playwright ERP Automation", type: "Independent", tag: "Automation", description: "A modular UI automation concept for repetitive logistics ERP workflows, with a separate automation worker and a dashboard for execution visibility.", stack: ["Playwright", ".NET", "Worker Service"], points: ["Module-based automation", "Visible execution steps", "Excel-driven test data"] },
  { title: "Developer Portfolio", type: "Independent", tag: "Frontend", description: "A responsive personal portfolio built with React, Vite and custom CSS, designed to present engineering work clearly without exposing confidential client information.", stack: ["React", "Vite", "CSS"], points: ["Responsive layout", "Theme switcher", "Project storytelling"] }
];

const experience = [
  { period: "2+ years", title: "Software Developer", company: "Private Software Company · Mumbai", description: "Working on logistics-focused business applications for Indian logistics clients across CRM, ERP, WMS, TMS and freight-forwarding workflows.", bullets: ["Developing and maintaining .NET MVC applications backed by SQL Server.", "Building business modules, billing workflows, dashboards and reports.", "Working with Dapper, stored procedures, JavaScript and jQuery.", "Learning enterprise architecture, logging, automation and AI integration patterns."] }
];

function SectionTitle({ eyebrow, title, detail }) {
  return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{detail && <p>{detail}</p>}</div>;
}


function IntroScreen({ onComplete }) {
  return <div className="intro-screen" role="dialog" aria-label="Portfolio introduction">
    <div className="intro-grid" />
    <div className="intro-glow intro-glow-one" />
    <div className="intro-glow intro-glow-two" />
    <div className="intro-orbit orbit-one" />
    <div className="intro-orbit orbit-two" />
    <div className="intro-content">
      <div className="intro-topline"><span>RS <b> / </b> DIGITAL PORTFOLIO</span><span>INDEPENDENT DEVELOPER · 2026</span></div>
      <div className="intro-symbol"><Code2 size={29}/><span /></div>
      <p className="intro-kicker">A DIGITAL SPACE BY</p>
      <h1>REHAN <span>SHAIKH</span><i>.</i></h1>
      <p className="intro-subtitle">SOFTWARE DEVELOPER <b>·</b> LOGISTICS TECHNOLOGY <b>·</b> AI</p>
      <div className="intro-console">
        <p><i/> <span>initializing portfolio environment</span><em>OK</em></p>
        <p><i/> <span>loading engineering experience</span><em>OK</em></p>
        <p><i/> <span>preparing selected work</span><em>OK</em></p>
      </div>
      <div className="intro-progress"><span /></div>
      <div className="intro-footer"><span>BUILD <b>·</b> LEARN <b>·</b> IMPROVE</span><button onClick={onComplete}>SKIP INTRO <ArrowUpRight size={13}/></button></div>
    </div>
    <div className="intro-corner intro-corner-left">MUMBAI, INDIA<br/>19°04' N / 72°52' E</div>
    <div className="intro-corner intro-corner-right">PERSONAL PORTFOLIO<br/>VERSION 01.0</div>
  </div>;
}

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [introVisible, setIntroVisible] = useState(() => {
    try { return sessionStorage.getItem("rehan-portfolio-intro-seen") !== "1"; }
    catch { return true; }
  });
  useEffect(() => {
    if (!introVisible) return undefined;
    const timer = window.setTimeout(() => {
      try { sessionStorage.setItem("rehan-portfolio-intro-seen", "1"); } catch {}
      setIntroVisible(false);
    }, 4300);
    return () => window.clearTimeout(timer);
  }, [introVisible]);
  const finishIntro = () => {
    try { sessionStorage.setItem("rehan-portfolio-intro-seen", "1"); } catch {}
    setIntroVisible(false);
  };
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const shownProjects = useMemo(() => filter === "All" ? projects : projects.filter(p => p.type === filter), [filter]);
  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"], ["Contact", "#contact"]];
  return <div className="app" data-theme={theme}>{introVisible && <IntroScreen onComplete={finishIntro} />}
    <header className="header"><div className="nav-wrap">
      <a className="brand" href="#home"><span className="brand-icon"><Code2 size={19}/></span>rehan<span className="brand-dot">.dev</span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <div className="nav-actions"><button className="icon-btn theme-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">{theme === "dark" ? <Sun size={17}/> : <Moon size={17}/>}</button><a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a><button className="icon-btn menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button></div>
    </div></header>
    <main>
      <section className="hero wrap" id="home">
        <div className="hero-copy"><div className="availability"><i/> AVAILABLE FOR GOOD CONVERSATIONS <span>· {profile.location}</span></div><p className="hero-kicker">HELLO, I'M</p><h1>Rehan <span>Shaikh.</span></h1><h2>Software Developer</h2><p className="hero-lead">{profile.headline}</p><p className="hero-description">I turn real business workflows into useful software — from logistics operations and enterprise applications to automation and modern web experiences.</p><div className="hero-buttons"><a className="btn primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="btn secondary" href="#contact">Get in touch <ArrowDown size={16}/></a></div><div className="social-row"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>{profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>}</div></div>
        <div className="hero-visual"><div className="visual-glow"/><div className="visual-grid"/><div className="terminal-card"><div className="terminal-top"><span/><span/><span/><small>workflow.cs</small></div><pre><b>public class</b> LogisticsApp{"\n"}&#123;{"\n"}  <b>public void</b> Build(){"\n"}  &#123;{"\n"}    <em>Understand</em>();{"\n"}    <em>Design</em>();{"\n"}    <em>Deliver</em>();{"\n"}  &#125;{"\n"}&#125;</pre><div className="terminal-status"><i/> build completed · ready to improve</div></div><div className="float-chip chip-a"><Database size={16}/> Business-first data</div><div className="float-chip chip-b"><Boxes size={16}/> Logistics systems</div><div className="visual-caption"><Sparkles size={14}/> BUILD · LEARN · IMPROVE</div></div>
        <div className="hero-stats"><div><strong>2+ years</strong><span>Professional experience</span></div><div><strong>Logistics</strong><span>Domain knowledge</span></div><div><strong>.NET + SQL</strong><span>Core development stack</span></div><div><strong>AI & automation</strong><span>Growing focus</span></div></div>
      </section>
      <section className="section wrap" id="about"><SectionTitle eyebrow="A LITTLE ABOUT ME" title="Engineering with business context." detail="I enjoy understanding how a business works, then building software that makes those workflows clearer and more reliable."/><div className="about-grid"><article className="panel about-main"><div className="icon-tile"><BriefcaseBusiness/></div><h3>Developer by craft. Problem-solver by mindset.</h3><p>{profile.about}</p><p>My day-to-day experience is rooted in the logistics software ecosystem, where operational accuracy, billing rules, reporting and multi-company workflows matter. That domain exposure helps me think beyond screens and CRUD operations.</p><div className="meta-line"><span><MapPin size={15}/> {profile.location}</span><span><BriefcaseBusiness size={15}/> {profile.experience} experience</span></div></article><article className="panel focus-card"><span className="eyebrow">CURRENT DIRECTION</span><div className="focus-orb"><Sparkles size={29}/></div><h3>Where I'm heading</h3><p>{profile.focus}</p><div className="focus-tags"><span>AI applications</span><span>Automation</span><span>Modern frontend</span></div></article></div></section>
      <section className="section wrap" id="skills"><SectionTitle eyebrow="TOOLS OF THE TRADE" title="My technical toolkit." detail="Technologies I've worked with or am actively developing through practical projects."/><div className="skill-grid">{skills.map(group => <article className="panel skill-card" key={group.group}><div className="skill-icon"><group.icon size={20}/></div><h3>{group.group}</h3><div className="tag-list">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div></section>
      <section className="section wrap" id="projects"><SectionTitle eyebrow="SELECTED WORK" title="Projects & experience." detail="A mix of professional product work and independent learning projects. Confidential company and client details are intentionally excluded."/><div className="project-filters">{["All","Professional","Independent"].map(v => <button key={v} className={filter === v ? "active" : ""} onClick={() => setFilter(v)}>{v}</button>)}</div><div className="project-grid">{shownProjects.map((p,i) => <article className="panel project-card" key={p.title}><div className="project-top"><span className="project-count">0{i+1}</span><span className="project-tag">{p.tag}</span></div><h3>{p.title}</h3><p>{p.description}</p><ul>{p.points.map(point => <li key={point}>{point}</li>)}</ul><div className="stack-list">{p.stack.map(s => <span key={s}>{s}</span>)}</div><div className="project-type">{p.type} work <ArrowUpRight size={14}/></div></article>)}</div></section>
      <section className="section wrap" id="experience"><SectionTitle eyebrow="THE JOURNEY SO FAR" title="Professional experience." detail="Learning by building, shipping and improving real business applications."/><div className="journey-grid"><article className="panel experience-card"><div className="timeline-label">{experience[0].period}</div><h3>{experience[0].title}</h3><div className="company">{experience[0].company}</div><p>{experience[0].description}</p><ul>{experience[0].bullets.map(b => <li key={b}>{b}</li>)}</ul></article><article className="panel learning-card"><div className="icon-tile"><GraduationCap/></div><span className="eyebrow">ALWAYS LEARNING</span><h3>Curiosity keeps the work moving.</h3><p>Currently strengthening my foundations in React, AI application engineering, EDI workflows, browser automation and production-minded software architecture.</p><div className="learning-stack"><span>React</span><span>AI integration</span><span>Playwright</span><span>EDI</span><span>System design</span></div></article></div></section>
      <section className="section wrap contact-section" id="contact"><SectionTitle eyebrow="GET IN TOUCH" title="Have a problem worth solving?" detail="I'm interested in thoughtful engineering, useful products and opportunities to keep growing."/><div className="panel contact-panel"><div><span className="eyebrow">LET'S CONNECT</span><h3>Let's build something <span>meaningful.</span></h3><p>Have an opportunity, a project idea, or want to talk about logistics software and application development? I'd be glad to connect.</p><a className="btn primary" href={profile.email ? "mailto:"+profile.email : profile.github}>{profile.email ? <><Mail size={16}/> Send an email</> : <><Github size={16}/> Visit my GitHub</>} <ArrowUpRight size={16}/></a></div><div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github/><span><small>GITHUB</small><b>github.com/rehanshaikh001</b></span><ExternalLink size={15}/></a>{profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/><span><small>LINKEDIN</small><b>Connect professionally</b></span><ExternalLink size={15}/></a>}{profile.email && <a href={"mailto:"+profile.email}><Mail/><span><small>EMAIL</small><b>{profile.email}</b></span><ExternalLink size={15}/></a>}</div></div></section>
    </main>
    <footer className="footer"><div className="wrap footer-inner"><a className="brand" href="#home"><span className="brand-icon"><Code2 size={17}/></span>rehan<span className="brand-dot">.dev</span></a><p>Designed & built with curiosity. © {new Date().getFullYear()} Rehan Shaikh.</p><a href="#home" className="back-top" aria-label="Back to top"><ArrowDown className="up-arrow" size={17}/></a></div></footer>
  </div>;
}