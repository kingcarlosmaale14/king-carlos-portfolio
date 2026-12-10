import Image from "next/image";
import { ArrowDown, ArrowUpRight, CircuitBoard, Code2, Database, Github, Linkedin, Mail, MapPin } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "RICE-Q",
    subtitle: "AI-Based Rice Grain Quality Assessment and Pest Management System",
    status: "Ongoing",
    description:
      "Developing a system that combines acoustic sensing and AI-based image processing to detect pest activity and assess rice grain quality.",
    technologies: [],
  },
  {
    number: "02",
    title: "MediHaven",
    subtitle: "Smart Medication and Supplement Dispensing and Verification System",
    description:
      "Developed a medication and supplement dispensing system with scheduling, reminders, intake verification, and mobile app monitoring.",
    technologies: [],
  },
  {
    number: "03",
    title: "CLMAS",
    subtitle: "Computer Laboratory Monitoring and Attendance System",
    description:
      "Developed a desktop system using Python, Tkinter, and SQLite to record laboratory attendance through RFID and monitor computer usage.",
    technologies: ["Python", "Tkinter", "SQLite"],
  },
];

const skills = [
  { label: "Programming languages", items: ["C/C++", "Python", "Java"] },
  { label: "Development", items: ["HTML", "CSS"] },
  { label: "Database management", items: ["MySQL", "SQLite"] },
  { label: "Hardware and embedded systems", items: ["Arduino", "ESP32", "Sensors", "Circuits"] },
  { label: "Development tools", items: ["Arduino IDE", "Logisim", "ModelSim", "Visual Studio Code", "FlutterFlow"] },
];

const training = [
  {
    title: "Lightbox Bootcamp — Technology Fundamentals Program",
    organization: "Albrighton Academy",
    year: "2026",
    details: [
      "Technology fundamentals: RPA, RPA Automation Developer, Cybersecurity, IoT, AI and Prompt Engineering, Data Analytics and Power BI",
      "Software and project practices: Business Analysis and Requirements Engineering, Project Management, Agile and Scrum, Software Testing and QA",
    ],
  },
  {
    title: "Arduino Workshops — Facilitator",
    organization: "ICpEP.SE-DYCI · Taal National High School",
    year: "2026",
    details: [
      "Arduino Basics and Fundamentals (October 9)",
      "Arduino Intermediate Applications and Hands-On Activities (October 16)",
    ],
  },
  {
    title: "Ideation, Utilization and Adoption: Strengthening the Research-to-Practice Cycle in IT Education",
    organization: "Philippine Society of Information Technology Educators — Central Luzon",
    year: "2026",
    details: [],
  },
  {
    title: "FlutterFlow Fundamentals Training",
    organization: "DYCI",
    year: "2025",
    details: [],
  },
];

const tickerItems = ["C/C++", "Python", "Java", "Arduino", "ESP32", "MySQL", "SQLite"];

function SectionHeading({
  index,
  eyebrow,
  title,
  children,
}: {
  index: string;
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <span className="section-number">{index}</span>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <main className="grid-bg">
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#home" aria-label="King Carlos A. Maale, home">KC<span>.</span></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#about">about</a><a href="#projects">projects</a><a href="#skills">skills</a>
            <a href="#education">education</a><a href="#activities">activities</a><a href="#contact">contact</a>
          </nav>
          <details className="mobile-nav">
            <summary aria-label="Open navigation menu"><span></span><span></span></summary>
            <nav aria-label="Mobile navigation">
              <a href="#about">About</a><a href="#projects">Projects</a><a href="#skills">Skills</a>
              <a href="#education">Education</a><a href="#activities">Activities &amp; training</a><a href="#contact">Contact</a>
            </nav>
          </details>
        </div>
      </header>

      <section className="hero page-wrap" id="home">
        <div className="hero-copy">
          <h1>King Carlos<br /><em>A. Maale</em></h1>
          <p className="hero-summary">Bachelor of Science in Computer Engineering student at Dr. Yanga’s Colleges, Inc.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View academic projects <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="button button-secondary" href="#contact">Contact me <Mail size={16} aria-hidden="true" /></a>
          </div>
          <div className="hero-meta">
            <span><MapPin size={15} aria-hidden="true" /> Meycauayan City, Bulacan</span>
          </div>
        </div>

        <div className="portrait-wrap">
          <div className="portrait-frame">
            <Image src="/maalepic.png" alt="Portrait of King Carlos A. Maale" width={1293} height={1216} priority sizes="(max-width: 760px) 82vw, 38vw" />
          </div>
        </div>

        <div className="hero-ticker" aria-label="Technical skills">
          {tickerItems.map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>

      <section className="page-wrap section-block about-section" id="about">
        <p className="eyebrow">01 / About</p>
        <h2>I build things that connect the physical and digital world.</h2>
        <p className="about-intro">
          I am a fourth-year Computer Engineering student at Dr. Yanga’s Colleges, Inc. My academic
          projects include embedded hardware, programming, image processing, mobile app monitoring,
          and database systems.
        </p>
        <div className="about-cards">
          <article className="about-card">
            <CircuitBoard size={22} aria-hidden="true" />
            <h3>Hardware</h3>
            <p>Arduino · ESP32 · Sensors · Circuits</p>
          </article>
          <article className="about-card">
            <Code2 size={22} aria-hidden="true" />
            <h3>Software</h3>
            <p>C/C++ · Python · Java · HTML · CSS</p>
          </article>
          <article className="about-card">
            <Database size={22} aria-hidden="true" />
            <h3>Data</h3>
            <p>MySQL · SQLite</p>
          </article>
        </div>
      </section>

      <section className="page-wrap section-block" id="projects">
        <SectionHeading index="02" eyebrow="Academic projects" title="Selected projects">
          <p className="section-intro">Project descriptions and technologies are taken from my resume.</p>
        </SectionHeading>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-row" key={project.number}>
              <p className="project-number">{project.number}</p>
              <div className="project-main">
                <div className="project-title-line">
                  <h3>{project.title}</h3>
                  {project.status && <span className="project-status">{project.status}</span>}
                </div>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-description">{project.description}</p>
                {project.technologies.length > 0 && (
                  <ul className="tag-list" aria-label={`Technologies used for ${project.title}`}>
                    {project.technologies.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-wrap section-block" id="skills">
        <SectionHeading index="03" eyebrow="Technical skills" title="Tools and technologies">
          <p className="section-intro">Technical skills listed in my resume.</p>
        </SectionHeading>
        <div className="skills-list">
          {skills.map((group, index) => (
            <div className="skill-row" key={group.label}>
              <span className="skill-number">0{index + 1}</span>
              <h3>{group.label}</h3>
              <p>{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-wrap section-block" id="education">
        <SectionHeading index="04" eyebrow="Education" title="Education">
          <p className="section-intro">Academic background.</p>
        </SectionHeading>
        <div className="education-list">
          <article className="education-row">
            <p className="education-date">2023 — Present</p>
            <div><h3>Bachelor of Science in Computer Engineering</h3><p>Dr. Yanga’s Colleges, Inc. · Bocaue, Bulacan</p><span>4th year</span></div>
          </article>
          <article className="education-row">
            <p className="education-date">2023</p>
            <div><h3>Senior High School · STEM Strand</h3><p>Jesus Is Lord College Foundation, Inc. · Bocaue, Bulacan</p></div>
          </article>
          <article className="education-row">
            <p className="education-date">2016</p>
            <div><h3>Primary Education</h3><p>John Paul Benedict School of Meycauayan, Inc. · Meycauayan, Bulacan</p></div>
          </article>
        </div>
      </section>

      <section className="page-wrap section-block" id="activities">
        <SectionHeading index="05" eyebrow="Activities &amp; training" title="Activities and training">
          <p className="section-intro">Student involvement and training listed in my resume.</p>
        </SectionHeading>
        <div className="activity-column">
          <article className="activity-row">
            <p className="activity-date">2026</p>
            <div><h3>Institute of Computer Engineers of the Philippines (ICPEP) — DYCI Chapter</h3><p>Member</p></div>
          </article>
          {training.map((item) => (
            <article className="activity-row" key={item.title}>
              <p className="activity-date">{item.year}</p>
              <div>
                <h3>{item.title}</h3><p className="training-org">{item.organization}</p>
                {item.details.length > 0 && <ul className="training-details">{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-wrap contact-section" id="contact">
        <div className="contact-panel">
          <p className="eyebrow">06 / Contact</p>
          <h2>Get in touch.</h2>
          <p className="contact-intro">For inquiries or to connect, feel free to reach me through the links below.</p>
          <div className="contact-links">
            <a href="mailto:kingcarlosmaale@gmail.com"><Mail size={16} aria-hidden="true" /> Email <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href="https://github.com/kingcarlosmaale14/" target="_blank" rel="noreferrer noopener"><Github size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href="https://www.linkedin.com/in/kingcarlosmaale/" target="_blank" rel="noreferrer noopener"><Linkedin size={16} aria-hidden="true" /> LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <footer className="page-wrap site-footer">
        <a className="wordmark" href="#home">KC<span>.</span></a>
        <p>King Carlos A. Maale · BSCpE</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
