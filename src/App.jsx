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
  {
    "title": "Logistics ERP & Operations Platform",
    "type": "Professional",
    "tag": "Enterprise .NET",
    "description": "Developed new modules and maintained existing functionality in a production logistics platform supporting CRM, warehouse, transport and freight-forwarding operations.",
    "stack": [
      ".NET 8 MVC",
      "C#",
      "Dapper",
      "SQL Server",
      "Onion Architecture"
    ],
    "points": [
      "Module development and maintenance",
      "Multi-company / branch workflows",
      "Dashboards and operational reports"
    ],
    "overview": "A production logistics business application supporting multiple operational areas for Indian logistics clients. My work spans both new module development and ongoing maintenance of established functionality.",
    "challenge": "The platform contains interconnected workflows and existing business rules. New features and fixes need to fit the established architecture, preserve expected behaviour and respect company and branch context.",
    "contribution": [
      "Developed new application modules based on business requirements.",
      "Maintained and enhanced existing modules as requirements and operational needs evolved.",
      "Implemented CRUD workflows, validations and data operations.",
      "Worked across MVC controllers, application services and repository layers within an Onion Architecture.",
      "Used Dapper and SQL Server stored procedures for data access.",
      "Contributed to dashboards, reports and multi-company / multi-branch functionality."
    ],
    "architecture": [
      "ASP.NET Core MVC presentation layer",
      ".NET application and service layer",
      "Repository abstractions and implementations",
      "Dapper data access with SQL Server stored procedures",
      "Dependency registration through the application's service extension"
    ],
    "learning": "Working in a live logistics ERP strengthened my ability to understand business processes before changing code, navigate an established architecture and consider the impact of changes on connected modules and reports."
  },
  {
    "title": "Account Packages — Logistics Billing Application",
    "type": "Professional",
    "tag": "Individual application development",
    "description": "Built the billing application substantially independently, covering sales and purchase bills, tax reports, receipts, payments and outstanding balances.",
    "stack": [
      ".NET",
      "C#",
      "SQL Server",
      "Billing workflows",
      "Financial reporting"
    ],
    "points": [
      "Sales and purchase billing",
      "GST / TDS reporting",
      "Receivable and payable tracking"
    ],
    "overview": "A billing application designed for logistics businesses to manage sales and purchase transactions alongside related financial activities and reporting. This is a substantial individual development contribution.",
    "challenge": "Billing workflows are connected: invoices, receipts, payments and outstanding balances need to present consistent financial information. Tax and outstanding reports also need to reflect the underlying transaction records.",
    "contribution": [
      "Built the billing application substantially myself.",
      "Developed sales bill and purchase bill functionality.",
      "Implemented receipt and payment workflows.",
      "Worked on GST and TDS reports.",
      "Implemented receivable outstanding and payable outstanding views.",
      "Connected transaction workflows with the application's financial reporting requirements."
    ],
    "architecture": [
      "Application workflows for sales and purchase billing",
      "SQL Server-backed transaction and reporting data",
      "Business logic connecting bills, receipts, payments and outstanding balances"
    ],
    "learning": "This project developed my understanding of financial workflows in logistics businesses and how billing transactions connect to payment activity, receivables, payables and tax reporting."
  },
  {
    "title": "Container & Warehouse CRM",
    "type": "Professional",
    "tag": "Logistics CRM",
    "description": "Developed major CRM functionality for container and warehouse clients, including container leasing, inventory and inward / outward operations.",
    "stack": [
      "CRM workflows",
      ".NET / MVC",
      "SQL Server",
      "JavaScript / jQuery"
    ],
    "points": [
      "Container-on-lease workflows",
      "Inventory tracking",
      "Container in / out operations"
    ],
    "overview": "A CRM and operations solution for logistics businesses that manage containers on lease and need to track inventory and container movement.",
    "challenge": "Container and warehouse operations require accurate visibility into container availability, customer or lease context, and inward and outward movement. The application needs to reflect these operational relationships clearly.",
    "contribution": [
      "Developed major CRM functionality for the application.",
      "Worked on container-on-lease business workflows.",
      "Implemented inventory-related functionality.",
      "Developed container inward and outward operational workflows.",
      "Translated logistics client requirements into application functionality."
    ],
    "architecture": [
      "CRM and operational application screens",
      "Business workflows for container and inventory activity",
      "Database-backed records and movement tracking"
    ],
    "learning": "This work strengthened my logistics-domain knowledge, particularly around leased containers, inventory visibility and the operational importance of tracking inward and outward movements."
  },
  {
    "title": "Freight Forwarding & Logistics Operations Platform",
    "type": "Professional",
    "tag": "Team collaboration",
    "description": "Contributed across multiple areas of a team-developed MVC platform covering booking, job management, billing, forwarding and NVOCC workflows.",
    "stack": [
      "ASP.NET MVC",
      "C#",
      "SQL Server",
      "JavaScript / jQuery"
    ],
    "points": [
      "Booking and job workflows",
      "Sales / purchase billing",
      "KPI dashboards and charts"
    ],
    "overview": "A multi-area logistics operations platform developed collaboratively to support freight-forwarding and related business processes. The platform includes booking, job book, billing, e-invoicing, forwarding and NVOCC-related functionality.",
    "challenge": "A broad logistics platform must connect operational records, job workflows, financial transactions and client-specific requirements. Multiple developers need to coordinate changes across related areas while keeping the user experience consistent.",
    "contribution": [
      "Contributed to multiple areas of the MVC application as part of a development team.",
      "Worked on logistics workflows including booking, job book and billing-related areas.",
      "Contributed to forwarding and NVOCC-related functionality.",
      "Worked with role / designation and client-specific requirements.",
      "Contributed to dashboard interfaces featuring KPI cards, charts and tabs."
    ],
    "architecture": [
      "ASP.NET MVC application",
      "Modular business functionality across logistics workflows",
      "SQL Server-backed application data",
      "Team-based implementation and integration"
    ],
    "learning": "This project provided experience collaborating across a wider product surface and understanding how bookings, jobs, billing and forwarding workflows fit together."
  },
  {
    "title": "Centralised Logging & Audit Engineering",
    "type": "Professional",
    "tag": "Architecture & reliability",
    "description": "Designed and implemented a decorator-based logging flow around controller-to-service calls, with Serilog outputs to SQL Server and files.",
    "stack": [
      "C#",
      ".NET",
      "Serilog",
      "Decorator Pattern",
      "Dependency Injection",
      "SQL Server"
    ],
    "points": [
      "LogAddDecorators implementation",
      "SQL AppLogs and file logging",
      "User / company / branch context"
    ],
    "overview": "A logging and audit implementation for a .NET logistics application. I designed and implemented a decorator-based flow to centralise logging around service execution instead of repeating try/catch logging code throughout controllers and services.",
    "challenge": "Scattering exception-handling and logging code across many controllers and services creates duplication and makes consistent logging harder to maintain. The implementation needed to fit the existing dependency-injection and layered application structure.",
    "contribution": [
      "Designed and implemented the complete LogAddDecorators flow around controller-to-service calls.",
      "Used the decorator approach to centralise logging around service execution and reduce repetitive try/catch code.",
      "Integrated Serilog across the relevant UI, Application and Infrastructure layers.",
      "Configured SQL Server and file logging sinks.",
      "Implemented UI audit output to text files and SQL AppLogs.",
      "Captured contextual fields including user ID, company ID, company name and branch ID.",
      "Tested an error scenario and verified that the SQL AppLogs record was created."
    ],
    "architecture": [
      "MVC controller invokes the application service",
      "LogAddDecorators wraps the service call",
      "Service executes the application operation",
      "Serilog routes configured events to SQL Server and file sinks",
      "Audit records retain relevant user, company and branch context"
    ],
    "learning": "This work strengthened my understanding of cross-cutting concerns, decorators, dependency injection and how to make application logging reusable without spreading infrastructure concerns throughout business code."
  },
  {
    "title": "Classic ASP Development & Modernization",
    "type": "Professional",
    "tag": "Legacy application engineering",
    "description": "Worked on legacy logistics applications through both feature development and modernization of dashboards, reports and client-specific UI.",
    "stack": [
      "Classic ASP",
      "HTML",
      "CSS",
      "JavaScript / jQuery",
      "SQL Server"
    ],
    "points": [
      "Legacy page development",
      "Dashboard and report improvements",
      "Theme and client branding updates"
    ],
    "overview": "Worked on logistics business applications built with Classic ASP. My contribution included both developing and modifying application functionality and modernising existing dashboards and reporting interfaces.",
    "challenge": "Legacy applications often contain established workflows that clients rely on. Improvements need to preserve expected functionality while making screens and reports easier to use and better aligned with client requirements.",
    "contribution": [
      "Developed and modified Classic ASP application pages.",
      "Worked on dashboards and reporting screens.",
      "Modernised the UI of existing pages and reports.",
      "Implemented theme-switching functionality.",
      "Updated client-specific branding, including company logos.",
      "Delivered functional changes and presentation improvements based on client requirements."
    ],
    "architecture": [
      "Classic ASP application pages",
      "Existing business workflows and data interactions",
      "Client-specific UI, theme and branding customisation"
    ],
    "learning": "Working with Classic ASP taught me to adapt to an existing codebase, maintain legacy functionality and modernise user experiences without assuming that a full platform rewrite is possible."
  },
  {
    "title": "EDI Learning Suite",
    "type": "Independent",
    "tag": "Learning prototype",
    "description": "A learning-focused export / import EDI application concept exploring structured shipment data, master data, document-driven workflows and form validation.",
    "stack": [
      ".NET 8 target",
      "Dapper target",
      "SQL Server target"
    ],
    "points": [
      "Export workflow exploration",
      "Master-data design",
      "Document processing concepts"
    ],
    "overview": "An independent learning project to understand export documentation workflows and how an EDI application can model structured shipment and declaration data.",
    "challenge": "The domain includes master data, linked documents, conditional fields and validations. The first challenge is understanding the business form and its data dependencies before implementing persistence and processing.",
    "contribution": [
      "Studying export-oriented forms and their field relationships.",
      "Designing master data such as ports, country, currency, licence and related references.",
      "Exploring a staged implementation beginning with the shipping bill main form.",
      "Separating UI exploration from later database and backend implementation."
    ],
    "architecture": [
      "UI-first learning prototype",
      ".NET 8 MVC as the intended backend",
      "Dapper and SQL Server as planned data technologies",
      "Document-processing integration concepts"
    ],
    "learning": "The project is helping me learn EDI terminology and export workflow structure by modelling the domain step by step. It is a learning prototype, not a production customs filing system."
  },
  {
    "title": "Playwright ERP Automation",
    "type": "Independent",
    "tag": "Automation concept",
    "description": "A modular UI automation concept for repetitive logistics ERP workflows, with a separate automation worker and a dashboard for execution visibility.",
    "stack": [
      "Playwright",
      ".NET Worker Service",
      "MVC dashboard"
    ],
    "points": [
      "Module-based automation plan",
      "Visible execution steps",
      "Excel-driven test data concept"
    ],
    "overview": "A modular automation concept for carrying out repetitive workflows in an existing published logistics ERP through its visible browser interface.",
    "challenge": "The target application is treated as a black box: automation must work through the UI, respect the application's own validation and provide understandable run progress rather than bypassing business rules.",
    "contribution": [
      "Planned a separate Playwright automation layer and Worker Service.",
      "Designed module-oriented progression from masters to bookings and billing.",
      "Explored Excel-driven input and reusable execution steps.",
      "Planned a dashboard for run history, visible step logs and failure review."
    ],
    "architecture": [
      "Separate .NET Worker Service",
      "Playwright browser automation",
      "MVC dashboard concept for run control and monitoring",
      "Excel-based input and execution reporting concept"
    ],
    "learning": "This project explores maintainable UI automation, reliable selectors, visible execution and how to separate automation concerns from an existing business application."
  },
  {
    "title": "Developer Portfolio",
    "type": "Independent",
    "tag": "Frontend",
    "description": "A responsive personal portfolio built with React, Vite and custom CSS, designed to present engineering work clearly without exposing confidential client information.",
    "stack": [
      "React",
      "Vite",
      "CSS"
    ],
    "points": [
      "Responsive layout",
      "Theme switcher",
      "Project storytelling"
    ],
    "overview": "This portfolio is a small product in its own right: a fast, responsive place to explain my engineering background, selected work and current direction.",
    "challenge": "The goal is to make a developer's real work understandable without relying on generic skill bars, inflated claims or confidential screenshots.",
    "contribution": [
      "Built the site with React and Vite.",
      "Created a custom responsive design system and cinematic entry sequence.",
      "Structured professional work separately from independent learning projects.",
      "Prepared the project for automatic deployment through Vercel and GitHub."
    ],
    "architecture": [
      "React component-based UI",
      "Vite build tooling",
      "Custom CSS design system",
      "Vercel deployment"
    ],
    "learning": "The portfolio gives me a practical place to improve frontend engineering, accessibility, performance and technical storytelling."
  }
];

const experience = [
  { period: "2+ years", title: "Software Developer", company: "Private Software Company · Mumbai", description: "Working on logistics-focused business applications for Indian logistics clients across CRM, ERP, WMS, TMS and freight-forwarding workflows.", bullets: ["Developing and maintaining .NET MVC applications backed by SQL Server.", "Building business modules, billing workflows, dashboards and reports.", "Working with Dapper, stored procedures, JavaScript and jQuery.", "Learning enterprise architecture, logging, automation and AI integration patterns."] }
];


const caseDiagrams = {
  "Logistics ERP & Operations Platform": {
    label: "APPLICATION LAYERS",
    flow: ["MVC UI", "Application Services", "Repository Layer", "Dapper", "SQL Server"],
    note: "A layered request path within the existing Onion Architecture.",
    outputs: ["CRM", "WMS", "TMS", "Reports"]
  },
  "Account Packages — Logistics Billing Application": {
    label: "BILLING WORKFLOW",
    flow: ["Sales / Purchase Bills", "Receipts & Payments", "Outstanding Balances"],
    note: "Connected transaction workflows support financial visibility.",
    outputs: ["GST / TDS Reports", "Receivables", "Payables"]
  },
  "Container & Warehouse CRM": {
    label: "CONTAINER OPERATIONS",
    flow: ["Customer / Lease", "Container Inventory", "Inward / Outward Movement"],
    note: "Operational records connect lease context, stock visibility and movement.",
    outputs: ["Lease tracking", "Inventory visibility", "Movement history"]
  },
  "Freight Forwarding & Logistics Operations Platform": {
    label: "LOGISTICS WORKFLOW AREAS",
    flow: ["Booking", "Job Book", "Billing & E-invoicing"],
    note: "A simplified view of connected areas in a team-developed platform.",
    outputs: ["Forwarding", "NVOCC", "KPI dashboards"]
  },
  "Centralised Logging & Audit Engineering": {
    label: "DECORATOR-BASED LOGGING FLOW",
    flow: ["MVC Controller", "LogAddDecorators", "Application Service"],
    note: "The decorator wraps service execution; configured Serilog sinks handle log output.",
    outputs: ["SQL Server · AppLogs", "File sink", "User / Company / Branch context"]
  },
  "Classic ASP Development & Modernization": {
    label: "LEGACY UI MODERNIZATION",
    flow: ["Classic ASP Pages", "Dashboard & Reports", "Client-specific UI"],
    note: "Enhancements were made while retaining established application workflows.",
    outputs: ["Theme switching", "Branding / logos", "Report improvements"]
  }
};

function LoggingArchitectureDiagram() {
  return <div className="logging-architecture" role="img" aria-label="Logging architecture: MVC controller calls LogAddDecorators, which wraps application service execution. Serilog sends configured log events to SQL Server AppLogs and a file sink with user, company and branch context.">
    <div className="logging-lane-label"><span>01 / EXECUTION PATH</span><small>CONTROLLER → DECORATOR → SERVICE</small></div>
    <div className="logging-execution">
      <div className="logging-node"><i>01</i><b>MVC Controller</b><small>Incoming application call</small></div>
      <div className="logging-link"><span>service call</span><i/></div>
      <div className="logging-node logging-node-accent"><i>02</i><b>LogAddDecorators</b><small>Wraps service execution</small><em>DECORATOR</em></div>
      <div className="logging-link"><span>invokes</span><i/></div>
      <div className="logging-node"><i>03</i><b>Application Service</b><small>Business operation</small></div>
    </div>
    <div className="logging-observe"><span className="logging-branch-line"/><div className="logging-serilog"><span className="logging-serilog-icon">S</span><div><b>Serilog</b><small>Configured logging pipeline</small></div><em>LOG EVENTS</em></div></div>
    <div className="logging-lane-label logging-sink-label"><span>02 / CONFIGURED DESTINATIONS</span><small>OUTPUTS</small></div>
    <div className="logging-sinks">
      <div className="logging-sink"><span className="logging-sink-icon">DB</span><div><b>SQL Server</b><small>AppLogs table</small></div><i>DATABASE</i></div>
      <div className="logging-sink"><span className="logging-sink-icon">TXT</span><div><b>File sink</b><small>Text-based log output</small></div><i>FILE</i></div>
    </div>
    <div className="logging-context"><span>CONTEXT FIELDS</span><div><b>User ID</b><b>Company ID</b><b>Company name</b><b>Branch ID</b></div></div>
    <p className="logging-caveat">An error-path test confirmed an AppLogs record was written to SQL Server. Destinations shown are configured sinks.</p>
  </div>;
}

function CaseDiagram({ project }) {
  const diagram = caseDiagrams[project.title];
  if (!diagram) return null;
  const isLogging = project.title === "Centralised Logging & Audit Engineering";
  const count = diagram.flow.length;
  const nodeWidth = count > 3 ? 146 : 205;
  const gap = count > 3 ? 22 : 70;
  const totalWidth = count * nodeWidth + (count - 1) * gap;
  const startX = (900 - totalWidth) / 2;
  const arrowId = "case-arrow-" + project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const mobileHeight = 30 + count * 104;
  return <section className={"case-diagram" + (isLogging ? " case-diagram-signature" : "")} aria-label={diagram.label}>
    <div className="case-diagram-head"><span>{isLogging ? "SIGNATURE ENGINEERING BREAKDOWN" : "VISUAL BREAKDOWN"}</span><b>{diagram.label}</b></div>
    {isLogging ? <LoggingArchitectureDiagram/> : <div className="diagram-canvas">
      <svg className="diagram-svg diagram-svg-desktop" viewBox="0 0 900 190" role="img" aria-label={diagram.flow.join(" then ")}>
        <defs><linearGradient id={arrowId} x1="0" x2="1"><stop offset="0%" stopColor="#397e8d"/><stop offset="100%" stopColor="#5ce4d3"/></linearGradient></defs>
        {diagram.flow.map((step, index) => {
          const x = startX + index * (nodeWidth + gap);
          const y = 51;
          const nextX = x + nodeWidth + gap;
          const midY = y + 43;
          return <g className="svg-node-group" key={step} style={{"--node-delay": index * 110 + "ms"}}>
            {index < count - 1 && <g className="svg-connector"><path d={`M ${x + nodeWidth} ${midY} H ${nextX - 10}`} stroke={`url(#${arrowId})`} strokeWidth="2" fill="none" strokeLinecap="round"/><path d={`M ${nextX - 17} ${midY - 6} L ${nextX - 8} ${midY} L ${nextX - 17} ${midY + 6}`} stroke="#5ce4d3" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/><circle className="svg-flow-dot" r="3.5" fill="#7bf2df"><animateMotion dur="2.2s" repeatCount="indefinite" begin={index * .25 + "s"} path={`M ${x + nodeWidth + 2} ${midY} H ${nextX - 13}`}/></circle></g>}
            <rect className={index === 1 ? "svg-node svg-node-focus" : "svg-node"} x={x} y={y} width={nodeWidth} height="86" rx="11"/>
            <circle className="svg-node-halo" cx={x + 19} cy={y + 19} r="5"/>
            <text className="svg-node-index" x={x + 15} y={y + 43}>0{index + 1}</text>
            <text className="svg-node-label" x={x + nodeWidth / 2} y={y + 63} textAnchor="middle">{step}</text>
          </g>;
        })}
        <text className="svg-baseline" x="450" y="171" textAnchor="middle">REQUEST / WORKFLOW DIRECTION</text>
      </svg>
      <svg className="diagram-svg diagram-svg-mobile" viewBox={`0 0 360 ${mobileHeight}`} role="img" aria-label={diagram.flow.join(" then ")}>
        {diagram.flow.map((step, index) => {
          const y = 12 + index * 104;
          return <g className="svg-node-group" key={step} style={{"--node-delay": index * 110 + "ms"}}>
            {index < count - 1 && <g className="svg-connector"><path d={`M 180 ${y + 70} V ${y + 98}`} stroke="#4bcfc4" strokeWidth="2" strokeLinecap="round"/><path d={`M 174 ${y + 91} L 180 ${y + 99} L 186 ${y + 91}`} stroke="#5ce4d3" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/><circle className="svg-flow-dot" r="3.5" fill="#7bf2df"><animateMotion dur="1.8s" repeatCount="indefinite" begin={index * .2 + "s"} path={`M 180 ${y + 72} V ${y + 96}`}/></circle></g>}
            <rect className={index === 1 ? "svg-node svg-node-focus" : "svg-node"} x="25" y={y} width="310" height="70" rx="11"/>
            <circle className="svg-node-halo" cx="47" cy={y + 21} r="5"/>
            <text className="svg-node-index" x="43" y={y + 49}>0{index + 1}</text>
            <text className="svg-node-label" x="180" y={y + 43} textAnchor="middle">{step}</text>
          </g>;
        })}
      </svg>
    </div>}
    {!isLogging && <><p className="diagram-note">{diagram.note}</p><div className="diagram-output-label">RELATED AREAS / OUTPUTS</div><div className="diagram-outputs">{diagram.outputs.map(item => <span key={item}>{item}</span>)}</div></>}
  </section>;
}
function SectionTitle({ eyebrow, title, detail }) {
  return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{detail && <p>{detail}</p>}</div>;
}


const editorSource = [
  "using System.Threading.Tasks;",
  "namespace Logistics.Core;",
  "",
  "public class WorkflowEngine",
  "{",
  "    public async Task Execute()",
  "    {",
  "        var shipment = await LoadAsync();",
  "        var route = Analyze(shipment);",
  "        await Optimize(route);",
  "        return Result.Success;",
  "    }",
  "}"
].join("\n");

function LiveCodeEditor() {
  const [visibleChars, setVisibleChars] = useState(0);
  useEffect(() => {
    const typing = window.setInterval(() => {
      setVisibleChars(current => {
        if (current >= editorSource.length) return current;
        return current + 1;
      });
    }, 34);
    return () => window.clearInterval(typing);
  }, []);
  useEffect(() => {
    if (visibleChars < editorSource.length) return undefined;
    const restart = window.setTimeout(() => setVisibleChars(0), 5200);
    return () => window.clearTimeout(restart);
  }, [visibleChars]);
  const visibleText = editorSource.slice(0, visibleChars);
  const lines = visibleText.split("\n");
  return <div className="editor-code live-editor" aria-label="Live typing C sharp code editor" aria-live="off">
    {lines.map((line, index) => <div className="editor-row typed-row" key={index}>
      <small>{String(index + 1).padStart(2, "0")}</small>
      <code className={line.trim().startsWith("public") ? "code-type" : line.trim().startsWith("using") || line.trim().startsWith("namespace") ? "code-keyword" : line.includes("await") || line.includes("var ") ? "code-statement" : ""}>{line || "\u00a0"}{index === lines.length - 1 && <i className="typing-caret live-caret"/>}</code>
    </div>)}
  </div>;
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
  const [activeCase, setActiveCase] = useState(null);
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
        <div className="hero-visual midnight-visual"><div className="visual-glow"/><div className="visual-grid"/><div className="workspace-screen"><div className="workspace-top"><div className="workspace-brand"><span className="workspace-logo">⌘</span><b>DEV<span>_</span>WORKSPACE</b></div><div className="workspace-tabs"><span className="tab-active">logistics-engine.cs</span><span>terminal</span></div><div className="workspace-live"><i/> SESSION ACTIVE</div></div><div className="workspace-body"><aside className="workspace-sidebar"><small>EXPLORER</small><span className="folder-label">⌄  LOGISTICS-CORE</span><span className="file-active">▣  LogisticsEngine.cs</span><span>▤  ShipmentService.cs</span><span>▤  RateCalculator.cs</span><span>▤  WorkflowAgent.cs</span><span>▸  Infrastructure</span><span>▸  Database</span><div className="sidebar-runtime"><i/> .NET 8<br/><i/> SQL SERVER<br/><i/> AI WORKER</div></aside><main className="workspace-editor"><div className="editor-path">src / application / <b>LogisticsEngine.cs</b></div><LiveCodeEditor/><div className="workspace-terminal"><div className="terminal-label"><span>TERMINAL</span><span>PROBLEMS&nbsp; 0 &nbsp; OUTPUT &nbsp; DEBUG CONSOLE</span></div><div className="terminal-output"><p><b>PS</b> C:\Projects\Logistics.Core&gt; dotnet build</p><p className="log-muted">Restoring packages... done</p><p className="log-success">Build succeeded. 0 Error(s) · 0 Warning(s)</p><p><b>PS</b> C:\Projects\Logistics.Core&gt; <span className="terminal-cursor"/></p></div></div></main></div><div className="workspace-footer"><span><i/> main*</span><span>UTF-8&nbsp; · &nbsp;C#&nbsp; · &nbsp;Ln 12, Col 8</span><span className="footer-ai"><Sparkles size={11}/> AI COPILOT READY</span></div></div><div className="float-chip chip-a"><Database size={15}/> SQL Server · Connected</div><div className="float-chip chip-b"><Workflow size={15}/> Workflow engine · Running</div><div className="visual-caption"><span className="caption-signal"/> REAL WORK. REAL SYSTEMS. REAL CODE.</div></div><div className="hero-stats"><div><strong>2+ years</strong><span>Professional experience</span></div><div><strong>Logistics</strong><span>Domain knowledge</span></div><div><strong>.NET + SQL</strong><span>Core development stack</span></div><div><strong>AI & automation</strong><span>Growing focus</span></div></div>
      </section>
      <section className="section wrap" id="about"><SectionTitle eyebrow="A LITTLE ABOUT ME" title="Engineering with business context." detail="I enjoy understanding how a business works, then building software that makes those workflows clearer and more reliable."/><div className="about-grid"><article className="panel about-main"><div className="about-profile"><div className="about-monogram" aria-hidden="true"><Code2 size={30}/><span>RS</span></div><div><span className="eyebrow">THE PERSON BEHIND THE CODE</span><h3>Rehan Shaikh</h3><p>Software Developer · Mumbai, India</p></div></div><h3>Developer by craft. Problem-solver by mindset.</h3><p>{profile.about}</p><p>My day-to-day experience is rooted in the logistics software ecosystem, where operational accuracy, billing rules, reporting and multi-company workflows matter. That domain exposure helps me think beyond screens and CRUD operations.</p><div className="meta-line"><span><MapPin size={15}/> {profile.location}</span><span><BriefcaseBusiness size={15}/> {profile.experience} experience</span></div></article><article className="panel focus-card"><span className="eyebrow">CURRENT DIRECTION</span><div className="focus-orb"><Sparkles size={29}/></div><h3>Where I'm heading</h3><p>{profile.focus}</p><div className="focus-tags"><span>AI applications</span><span>Automation</span><span>Modern frontend</span></div></article></div></section>
      <section className="section wrap" id="skills"><SectionTitle eyebrow="TOOLS OF THE TRADE" title="My technical toolkit." detail="Technologies I've worked with or am actively developing through practical projects."/><div className="skill-grid">{skills.map(group => <article className="panel skill-card" key={group.group}><div className="skill-icon"><group.icon size={20}/></div><h3>{group.group}</h3><div className="tag-list">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div></section>
      <section className="section wrap" id="projects"><SectionTitle eyebrow="SELECTED WORK" title="Projects & experience." detail="A mix of professional product work and independent learning projects. Confidential company and client details are intentionally excluded."/><div className="project-filters">{["All","Professional","Independent"].map(v => <button key={v} className={filter === v ? "active" : ""} onClick={() => setFilter(v)}>{v}</button>)}</div><div className="project-grid">{shownProjects.map((p,i) => <article className="panel project-card" key={p.title}><div className="project-top"><span className="project-count">0{i+1}</span><span className="project-tag">{p.tag}</span></div><h3>{p.title}</h3><p>{p.description}</p><ul>{p.points.map(point => <li key={point}>{point}</li>)}</ul><div className="stack-list">{p.stack.map(s => <span key={s}>{s}</span>)}</div><button className="case-open" onClick={() => setActiveCase(p)}>Explore case study <ArrowUpRight size={15}/></button><div className="project-type">{p.type} work <span>{p.type === "Professional" ? "Experience" : "Independent"}</span></div></article>)}</div></section>
      <section className="section wrap" id="experience"><SectionTitle eyebrow="THE JOURNEY SO FAR" title="Professional experience." detail="Learning by building, shipping and improving real business applications."/><div className="journey-grid"><article className="panel experience-card"><div className="timeline-label">{experience[0].period}</div><h3>{experience[0].title}</h3><div className="company">{experience[0].company}</div><p>{experience[0].description}</p><ul>{experience[0].bullets.map(b => <li key={b}>{b}</li>)}</ul></article><article className="panel learning-card"><div className="icon-tile"><GraduationCap/></div><span className="eyebrow">ALWAYS LEARNING</span><h3>Curiosity keeps the work moving.</h3><p>Currently strengthening my foundations in React, AI application engineering, EDI workflows, browser automation and production-minded software architecture.</p><div className="learning-stack"><span>React</span><span>AI integration</span><span>Playwright</span><span>EDI</span><span>System design</span></div></article></div></section>
      <section className="section wrap contact-section" id="contact"><SectionTitle eyebrow="GET IN TOUCH" title="Have a problem worth solving?" detail="I'm interested in thoughtful engineering, useful products and opportunities to keep growing."/><div className="panel contact-panel"><div><span className="eyebrow">LET'S CONNECT</span><h3>Let's build something <span>meaningful.</span></h3><p>Have an opportunity, a project idea, or want to talk about logistics software and application development? I'd be glad to connect.</p><a className="btn primary" href={profile.email ? "mailto:"+profile.email : profile.github}>{profile.email ? <><Mail size={16}/> Send an email</> : <><Github size={16}/> Visit my GitHub</>} <ArrowUpRight size={16}/></a></div><div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github/><span><small>GITHUB</small><b>github.com/rehanshaikh001</b></span><ExternalLink size={15}/></a>{profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/><span><small>LINKEDIN</small><b>Connect professionally</b></span><ExternalLink size={15}/></a>}{profile.email && <a href={"mailto:"+profile.email}><Mail/><span><small>EMAIL</small><b>{profile.email}</b></span><ExternalLink size={15}/></a>}</div></div></section>
    </main>
    {activeCase && <div className="case-modal-backdrop" role="presentation" onClick={() => setActiveCase(null)}><section className="case-modal panel" role="dialog" aria-modal="true" aria-labelledby="case-title" onClick={e => e.stopPropagation()}><div className="case-modal-head"><div><span className="eyebrow">CASE STUDY / {activeCase.type.toUpperCase()}</span><h2 id="case-title">{activeCase.title}</h2></div><button className="icon-btn" onClick={() => setActiveCase(null)} aria-label="Close case study"><X size={19}/></button></div><div className="case-modal-body"><div className="case-highlight"><span>PROJECT OVERVIEW</span><p>{activeCase.overview}</p></div><CaseDiagram project={activeCase}/><div className="case-detail-grid"><div><h3>Challenge & context</h3><p>{activeCase.challenge}</p></div><div><h3>My contribution</h3><ul>{activeCase.contribution.map((v,i)=><li key={i}>{v}</li>)}</ul></div><div><h3>Technical approach</h3><ul>{activeCase.architecture.map((v,i)=><li key={i}>{v}</li>)}</ul></div><div><h3>What I learned</h3><p>{activeCase.learning}</p></div></div><div className="case-tech"><span>TECHNOLOGY</span><div className="stack-list">{activeCase.stack.map(v=><span key={v}>{v}</span>)}</div></div><p className="case-disclaimer">Professional case studies are intentionally generalized to protect employer and client confidentiality. Details describe the nature of my work, not proprietary implementation specifics.</p></div></section></div>}
    <footer className="footer"><div className="wrap footer-inner"><a className="brand" href="#home"><span className="brand-icon"><Code2 size={17}/></span>rehan<span className="brand-dot">.dev</span></a><p>Designed & built with curiosity. © {new Date().getFullYear()} Rehan Shaikh.</p><a href="#home" className="back-top" aria-label="Back to top"><ArrowDown className="up-arrow" size={17}/></a></div></footer>
  </div>;
}