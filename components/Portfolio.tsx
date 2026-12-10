import Image from "next/image";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";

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
      "Developed a desktop system to record laboratory attendance through RFID and monitor computer usage.",
    technologies: ["Python", "Tkinter", "SQLite"],
  },
];

const skills = [
  { label: "Programming languages", items: ["C/C++", "Python", "Java"] },
  { label: "Web development", items: ["HTML", "CSS"] },
  { label: "Database management", items: ["MySQL", "SQLite"] },
  { label: "Hardware and embedded systems", items: ["Arduino", "ESP32", "Sensors", "Circuits"] },
  {
    label: "Development tools",
    items: ["Arduino IDE", "Logisim", "ModelSim", "Visual Studio Code", "FlutterFlow"],
  },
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
      <p className="section-index">{index}<span> / 06</span></p>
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
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="King Carlos A. Maale, home">
          KC<span>.</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#activities">Activities</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-contact" href="mailto:kingcarlosmaale@gmail.com">
          Say hello <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu"><span></span><span></span></summary>
          <nav aria-label="Mobile navigation">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <a href="#activities">Activities &amp; training</a>
            <a href="#contact">Contact</a>
          </nav>
        </details>
      </header>

      <section className="hero page-wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><span className="status-dot"></span> BSCpE / 04 · DYCI</p>
          <h1>King Carlos<br /><em>A. Maale</em></h1>
          <p className="hero-summary">
            Fourth-year Computer Engineering student working across embedded systems, sensing,
            and software through academic projects.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View academic projects <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="text-link" href="mailto:kingcarlosmaale@gmail.com"><Mail size={16} aria-hidden="true" /> Get in touch</a>
          </div>
          <div className="hero-meta">
            <span><MapPin size={15} aria-hidden="true" /> Meycauayan, Bulacan</span>
            <span>BS Computer Engineering · 2023—present</span>
          </div>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-frame">
            <div className="portrait-readout" aria-hidden="true"><span>PROFILE / 001</span><span>DYCI · 2026</span></div>
            <Image
              src="/maalepic.png"
              alt="Portrait of King Carlos A. Maale"
              width={1293}
              height={1216}
              priority
              sizes="(max-width: 760px) 78vw, 39vw"
            />
            <span className="frame-marker frame-marker-top" aria-hidden="true"></span>
            <span className="frame-marker frame-marker-bottom" aria-hidden="true"></span>
          </div>
          <p className="portrait-caption"><span>CP_01</span> Student · Builder · Facilitator</p>
        </div>
        <div className="hero-rule" aria-hidden="true"><span></span><span></span><span></span></div>
      </section>

      <section className="page-wrap section-block" id="about">
        <SectionHeading index="01" eyebrow="About" title="Curious about how systems work.">
          <p className="section-intro">
            I study Computer Engineering at Dr. Yanga’s Colleges, Inc. My academic work spans
            hardware and software, from rice-grain assessment research to medication dispensing and
            computer-laboratory monitoring systems.
          </p>
        </SectionHeading>
      </section>

      <section className="page-wrap section-block projects-section" id="projects">
        <SectionHeading index="02" eyebrow="Academic work" title="Built for real-world problems.">
          <p className="section-intro">Three academic projects, with descriptions and technologies based on my resume.</p>
        </SectionHeading>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-row" key={project.number}>
              <p className="project-number">{project.number}<span> / PRJ</span></p>
              <div className="project-main">
                <div className="project-title-line">
                  <h3>{project.title}</h3>
                  {project.status && <span className="project-status"><span></span>{project.status}</span>}
                </div>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-description">{project.description}</p>
                {project.technologies.length > 0 && (
                  <ul className="tag-list" aria-label={`Technologies used for ${project.title}`}>
                    {project.technologies.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </div>
              <span className="project-mark" aria-hidden="true">CP/{project.number}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="page-wrap section-block" id="skills">
        <SectionHeading index="03" eyebrow="Technical skills" title="The tools in my kit.">
          <p className="section-intro">Skills listed in my resume.</p>
        </SectionHeading>
        <div className="skills-list">
          {skills.map((group, index) => (
            <div className="skill-row" key={group.label}>
              <span className="skill-index">0{index + 1}</span>
              <h3>{group.label}</h3>
              <ul className="tag-list">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="page-wrap section-block" id="education">
        <SectionHeading index="04" eyebrow="Education" title="Computer Engineering, in progress." />
        <div className="education-list">
          <article className="education-row">
            <p className="education-date">2023—present</p>
            <div>
              <h3>Bachelor of Science in Computer Engineering</h3>
              <p>Dr. Yanga’s Colleges, Inc. · Bocaue, Bulacan</p>
              <span>4th year</span>
            </div>
          </article>
          <article className="education-row">
            <p className="education-date">2023</p>
            <div>
              <h3>Senior High School · STEM Strand</h3>
              <p>Jesus Is Lord College Foundation, Inc. · Bocaue, Bulacan</p>
            </div>
          </article>
          <article className="education-row">
            <p className="education-date">2016</p>
            <div>
              <h3>Primary Education</h3>
              <p>John Paul Benedict School of Meycauayan, Inc. · Meycauayan, Bulacan</p>
            </div>
          </article>
        </div>
      </section>

      <section className="page-wrap section-block" id="activities">
        <SectionHeading index="05" eyebrow="Activities &amp; training" title="Learning by building together.">
          <p className="section-intro">Student involvement, workshop facilitation, and training from my resume.</p>
        </SectionHeading>
        <div className="activity-column">
          <article className="activity-feature">
            <p className="activity-date">2026 · Member</p>
            <div>
              <h3>Institute of Computer Engineers of the Philippines (ICPEP) — DYCI Chapter</h3>
              <p>Member</p>
            </div>
          </article>
          {training.map((item) => (
            <article className="training-row" key={item.title}>
              <p className="activity-date">{item.year}</p>
              <div>
                <h3>{item.title}</h3>
                <p className="training-org">{item.organization}</p>
                {item.details.length > 0 && (
                  <ul className="training-details">
                    {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-wrap contact-section" id="contact">
        <div className="contact-panel">
          <div>
            <p className="eyebrow">06 / Contact</p>
            <h2>Let’s connect.</h2>
            <p>For project conversations and professional inquiries, you can reach me here.</p>
          </div>
          <div className="contact-links">
            <a href="mailto:kingcarlosmaale@gmail.com"><Mail size={17} aria-hidden="true" /> kingcarlosmaale@gmail.com <ArrowUpRight size={15} aria-hidden="true" /></a>
            <a href="https://www.linkedin.com/in/kingcarlosmaale/" target="_blank" rel="noreferrer noopener"><Linkedin size={17} aria-hidden="true" /> LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
            <a href="https://github.com/kingcarlosmaale14/" target="_blank" rel="noreferrer noopener"><Github size={17} aria-hidden="true" /> GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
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
