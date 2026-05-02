import { useState, useEffect } from "react";

const typingTexts = [
  "MERN Stack Developer",
  "Frontend Specialist",
  "React.js Expert",
  "Full-Stack Developer",
];

const contactEmail = "sablesamarth60@gmail.com";

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const currentText = typingTexts[textIndex];
    const delay =
      !isDeleting && typedText === currentText ? 2000 : isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (typedText === currentText) {
          setIsDeleting(true);
          return;
        }

        setTypedText(currentText.slice(0, typedText.length + 1));
        return;
      }

      if (typedText === "") {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % typingTexts.length);
        return;
      }

      setTypedText(currentText.slice(0, typedText.length - 1));
    }, delay);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, textIndex]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container">
          <a
            href="#"
            className="logo"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
          >
            Samarth<span>.dev</span>
          </a>
          <ul className={`nav-links ${mobileMenuOpen ? "active" : ""}`}>
            {[
              "Home",
              "About",
              "Skills",
              "Projects",
              "Education",
              "Contact",
            ].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={() => scrollToSection(item.toLowerCase())}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <div
            className={`hamburger ${mobileMenuOpen ? "active" : ""}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <p className="greeting">Hello, I'm</p>
            <h1>Samarth Sable</h1>
            <h2 className="typing-text">
              {typedText}
              <span className="cursor">|</span>
            </h2>
            <p className="hero-description">
              Building responsive web applications with React.js, Node.js, and
              scalable full-stack systems. Focused on clean UI, performance, and
              seamless user experience.
            </p>
            <div className="hero-buttons">
              <button
                className="btn btn-primary"
                onClick={() => scrollToSection("projects")}
              >
                View My Work
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => scrollToSection("contact")}
              >
                Contact Me
              </button>
            </div>
            <div className="social-links">
              <a
                href="https://github.com/SamarthSable"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://linkedin.com/in/samarth-sable-5b6b75257"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a href={`mailto:${contactEmail}`} aria-label="Email Samarth">
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="code-block">
              <div className="code-header">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <pre>
                <code>
                  <span className="keyword">const</span>{" "}
                  <span className="variable">developer</span> = {"{"}
                  {"\n"}
                  {"  "}
                  <span className="property">name</span>:{" "}
                  <span className="string">"Samarth Sable"</span>,{"\n"}
                  {"  "}
                  <span className="property">role</span>:{" "}
                  <span className="string">"MERN Stack Developer"</span>,{"\n"}
                  {"  "}
                  <span className="property">skills</span>: [
                  <span className="string">"React.js"</span>,{" "}
                  <span className="string">"Node.js"</span>,{" "}
                  <span className="string">"MongoDB"</span>],
                  {"\n"}
                  {"  "}
                  <span className="property">passion</span>:{" "}
                  <span className="string">"Building amazing apps"</span>,{"\n"}
                  {"  "}
                  <span className="property">available</span>:{" "}
                  <span className="boolean">true</span>
                  {"\n"}
                  {"}"};
                </code>
              </pre>
            </div>
          </div>
        </div>
        <div className="scroll-down">
          <a href="#about" onClick={() => scrollToSection("about")}>
            <i className="fas fa-chevron-down"></i>
          </a>
        </div>
      </section>

      <section className="connect-strip" aria-label="Professional links">
        <div className="container connect-grid">
          <a
            href="https://github.com/SamarthSable"
            target="_blank"
            rel="noopener noreferrer"
            className="connect-link"
          >
            <i className="fab fa-github"></i>
            <span>GitHub</span>
          </a>
          <a
            href="https://linkedin.com/in/samarth-sable-5b6b75257"
            target="_blank"
            rel="noopener noreferrer"
            className="connect-link"
          >
            <i className="fab fa-linkedin"></i>
            <span>LinkedIn</span>
          </a>
          <a href={`mailto:${contactEmail}`} className="connect-link">
            <i className="fas fa-envelope"></i>
            <span>Email</span>
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">
            About <span>Me</span>
          </h2>
          <div className="about-content">
            <div className="about-image">
              <div className="image-frame">
                <div className="profile-icon">
                  <i className="fas fa-user"></i>
                </div>
              </div>
            </div>
            <div className="about-text">
              <h3>MERN Stack Developer with Frontend Focus</h3>
              <p>
                I'm a passionate MERN stack developer with strong frontend
                expertise, experienced in building responsive web applications
                using React.js, Node.js, and Express.js. I specialize in
                developing REST APIs, dashboards, and scalable full-stack
                systems.
              </p>
              <p>
                With a B.Tech in Artificial Intelligence and Data Science, I
                bring a unique blend of technical skills and analytical thinking
                to every project. I'm committed to delivering clean code,
                optimal performance, and seamless user experiences.
              </p>
              <div className="about-stats">
                <div className="stat">
                  <span className="stat-number">4+</span>
                  <span className="stat-label">Major Projects</span>
                </div>
                <div className="stat">
                  <span className="stat-number">1+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="stat">
                  <span className="stat-number">8.86</span>
                  <span className="stat-label">CGPA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="container">
          <h2 className="section-title">
            Technical <span>Skills</span>
          </h2>
          <div className="skills-grid">
            <SkillCategory
              title="Frontend"
              icon="fa-laptop-code"
              skills={[
                { name: "React.js", icon: "fa-react", level: 95 },
                { name: "JavaScript", icon: "fa-js", level: 90 },
                { name: "HTML5", icon: "fa-html5", level: 95 },
                { name: "CSS3", icon: "fa-css3-alt", level: 90 },
                { name: "Bootstrap", icon: "fa-bootstrap", level: 85 },
              ]}
            />
            <SkillCategory
              title="Backend"
              icon="fa-server"
              skills={[
                { name: "Node.js", icon: "fa-node-js", level: 90 },
                { name: "Express.js", icon: "fa-server", level: 88 },
                { name: "REST APIs", icon: "fa-plug", level: 90 },
                { name: "JWT Auth", icon: "fa-shield-alt", level: 85 },
              ]}
            />
            <SkillCategory
              title="Databases"
              icon="fa-database"
              skills={[
                { name: "MongoDB", icon: "fa-leaf", level: 85 },
                { name: "MySQL", icon: "fa-table", level: 82 },
                { name: "Prisma ORM", icon: "fa-database", level: 80 },
              ]}
            />
            <SkillCategory
              title="Tools & Platforms"
              icon="fa-tools"
              skills={[
                { name: "Git", icon: "fa-git-alt", level: 88 },
                { name: "VS Code", icon: "fa-code", level: 95 },
                { name: "Figma", icon: "fa-figma", level: 80 },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>
          <div className="projects-grid">
            <ProjectCard
              icon="fa-chart-line"
              title="Market Intelligence SaaS Platform"
              description="Full-stack SaaS platform for stock analytics and portfolio tracking with real-time data updates and RSI-based trading signals."
              tech={[
                "React.js",
                "Node.js",
                "Express.js",
                "MySQL",
                "Prisma ORM",
              ]}
              github="https://github.com/SamarthSable"
              live="https://market-intelligence-saas.pages.dev/"
            />
            <ProjectCard
              icon="fa-home"
              title="Opal PG - Accommodation Website"
              description="Fully responsive React-based website for PG accommodations with Lottie animations, Google Maps integration, and SEO optimization."
              tech={["React.js", "Lottie", "Google Maps", "GitHub Pages"]}
              github="https://github.com/SamarthSable"
              live="https://opal-pg.github.io/Opal_PG/"
            />
            <ProjectCard
              icon="fa-hospital"
              title="Devgiri Hospital Website"
              description="Responsive hospital website deployed on GitHub Pages with clean navigation, service information, and patient-friendly presentation."
              tech={["HTML", "CSS", "JavaScript", "GitHub Pages"]}
              github="https://github.com/SamarthSable"
              live="https://devgirihospital.github.io/"
            />
            <ProjectCard
              icon="fa-chart-pie"
              title="Finance Dashboard"
              description="React-based finance dashboard with dynamic data visualization, role-based access control, and real-time financial summaries."
              tech={["React.js", "Chart.js", "Bootstrap", "Context API"]}
              github="https://github.com/SamarthSable"
              live="https://finance-dashboard-tau-bice.vercel.app/"
            />
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="education">
        <div className="container">
          <h2 className="section-title">
            Education & <span>Certificates</span>
          </h2>
          <div className="education-grid">
            <div className="education-column">
              <h3>
                <i className="fas fa-graduation-cap"></i> Education
              </h3>
              <EducationCard
                icon="fa-university"
                title="B.Tech in Artificial Intelligence & Data Science"
                institute="Maharashtra Institute of Technology"
                location="Chh.Sambhajinagar, India"
                period="2021 - 2025"
                grade="CGPA: 8.86"
              />
              <EducationCard
                icon="fa-school"
                title="HSC (12th Grade)"
                institute="Science Stream"
                period="2021"
                grade="89%"
              />
              <EducationCard
                icon="fa-book"
                title="SSC (10th Grade)"
                institute="Secondary School"
                period="2019"
                grade="88.20%"
              />
            </div>
            <div className="education-column">
              <h3>
                <i className="fas fa-certificate"></i> Certificates
              </h3>
              <CertificateCard
                icon="fa-award"
                title="MERN Stack Development"
                institute="AccioJob"
                detail="Built full-stack applications using MongoDB, Express.js, React, Node.js"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">
            Get In <span>Touch</span>
          </h2>
          <div className="contact-content">
            <div className="contact-info">
              <ContactItem
                icon="fa-envelope"
                title="Email"
                link={`mailto:${contactEmail}`}
                text={contactEmail}
              />
              <ContactItem
                icon="fa-github"
                title="GitHub"
                link="https://github.com/SamarthSable"
                text="github.com/SamarthSable"
              />
              <ContactItem
                icon="fa-linkedin"
                title="LinkedIn"
                link="https://linkedin.com/in/samarth-sable-5b6b75257"
                text="linkedin.com/in/samarth-sable"
              />
            </div>
            <div className="contact-cta">
              <h3>Let's Work Together</h3>
              <p>
                I'm available for freelance projects and full-time
                opportunities. Let's build something amazing!
              </p>
              <a href={`mailto:${contactEmail}`} className="btn btn-primary">
                <i className="fas fa-paper-plane"></i> Send Message
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>
            &copy; {new Date().getFullYear()} Samarth Sable. All Rights
            Reserved.
          </p>
          <div className="footer-social">
            <a
              href="https://github.com/SamarthSable"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <i className="fab fa-github"></i>
            </a>
            <a
              href="https://linkedin.com/in/samarth-sable-5b6b75257"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <i className="fab fa-linkedin"></i>
            </a>
            <a href={`mailto:${contactEmail}`} aria-label="Email Samarth">
              <i className="fas fa-envelope"></i>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SkillCategory({ title, icon, skills }) {
  return (
    <div className="skill-category">
      <h3>
        <i className={`fas ${icon}`}></i> {title}
      </h3>
      <div className="skill-items">
        {skills.map((skill) => (
          <div className="skill-item" key={skill.name}>
            <div className="skill-icon">
              <i className={`fab ${skill.icon} fas`}></i>
            </div>
            <span>{skill.name}</span>
            <div className="skill-bar">
              <div
                className="skill-progress"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ icon, title, description, tech, github, live }) {
  return (
    <div className="project-card">
      <div className="project-image">
        <div className="project-overlay">
          <i className={`fas ${icon}`}></i>
        </div>
      </div>
      <div className="project-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="project-tech">
          {tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="project-links">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            <i className="fab fa-github"></i> Code
          </a>
          <a
            href={live || "#"}
            target={live ? "_blank" : undefined}
            rel={live ? "noopener noreferrer" : undefined}
            className="project-link"
          >
            <i className="fas fa-external-link-alt"></i> Live
          </a>
        </div>
      </div>
    </div>
  );
}

function EducationCard({ icon, title, institute, location, period, grade }) {
  return (
    <div className="education-card">
      <div className="edu-icon">
        <i className={`fas ${icon}`}></i>
      </div>
      <div className="edu-content">
        <h4>{title}</h4>
        <p className="edu-institute">{institute}</p>
        {location && <p className="edu-location">{location}</p>}
        <div className="edu-details">
          <span>
            <i className="fas fa-calendar"></i> {period}
          </span>
          <span>
            <i className="fas fa-star"></i> {grade}
          </span>
        </div>
      </div>
    </div>
  );
}

function CertificateCard({ icon, title, institute, detail }) {
  return (
    <div className="certificate-card">
      <div className="cert-icon">
        <i className={`fas ${icon}`}></i>
      </div>
      <div className="cert-content">
        <h4>{title}</h4>
        <p>{institute}</p>
        <span className="cert-detail">{detail}</span>
      </div>
    </div>
  );
}

function ContactItem({ icon, title, link, text }) {
  return (
    <div className="contact-item">
      <div className="contact-icon">
        <i className={`fas ${icon}`}></i>
      </div>
      <div className="contact-details">
        <h4>{title}</h4>
        <a href={link} target="_blank" rel="noopener noreferrer">
          {text}
        </a>
      </div>
    </div>
  );
}
