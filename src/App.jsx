const projects = [
  {
    title: 'AI-Powered RAG Knowledge Assistant',
    description:
      'Built an end-to-end Retrieval-Augmented Generation application using Python, FastAPI, React, OpenAI, and ChromaDB to deliver reliable semantic search and explainable answers.',
    stack: ['Python', 'FastAPI', 'React', 'OpenAI', 'ChromaDB'],
    date: 'June 2026',
  },
  {
    title: 'Auto RTA Form Automation',
    description:
      'Championed a full-stack automation app that cut RTA claim processing from 10–30 days to 1–2 days with React, TypeScript, AWS Lambda, and PostgreSQL.',
    stack: ['React', 'TypeScript', 'AWS Lambda', 'PostgreSQL'],
    date: 'July 2025',
  },
  {
    title: 'MyFitnessPal',
    description:
      'Developed a full-stack wellness application with user authentication and RESTful APIs using React, Node.js, Express, and MongoDB.',
    stack: ['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB'],
    date: 'May 2024',
  },
];

const experiences = [
  {
    role: 'Software Engineer',
    company: 'Liberty Mutual Insurance – Boston, MA',
    period: 'July 2026 – Present',
    details:
      'Contributed to an AI-powered underwriting assistant that automated documentation workflows and helped underwriters complete claims-related tasks 1–2 days faster.',
  },
  {
    role: 'Software Engineer Intern',
    company: 'Liberty Mutual Insurance – Boston, MA',
    period: 'May 2025 – October 2025',
    details:
      'Built reusable React components for a new claims app used by 35,000 monthly users, implemented CI/CD automation, analytics tagging with Tealium, and improved end-to-end app performance.',
  },
];

const skills = {
  languages: ['Python', 'TypeScript', 'Java', 'C/C++', 'SQL', 'JavaScript', 'HTML/CSS'],
  frameworks: ['React', 'FastAPI', 'Node.js', 'Flask', 'Django', 'JUnit', 'WordPress', 'Material-UI'],
  tools: ['AWS', 'Kubernetes', 'Git', 'Docker', 'Google Cloud Platform', 'VS Code', 'Visual Studio', 'IntelliJ', 'Cursor'],
  libraries: ['LangChain', 'OpenAI', 'pandas', 'PyTorch', 'NumPy', 'Matplotlib'],
};

function App() {
  return (
    <div className="page-shell">
      <header className="hero">
        <nav className="top-nav">
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="hero-content">
          <div>
            <p className="eyebrow">Hello, I’m Ezequiel Cordero</p>
            <h1>Building AI-enabled applications and full-stack systems with clarity and impact.</h1>
            <p className="hero-copy">
              I’m a software engineer with a B.S. in Computer Science from UMass Boston, creating enterprise AI solutions and cloud-backed web applications using React, Python, and modern developer tooling.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#projects">See my work</a>
              <a className="btn secondary" href="#contact">Let’s talk</a>
            </div>
          </div>
          <div className="hero-card">
            <h3>Currently exploring</h3>
            <ul>
              <li>Retrieval-Augmented Generation</li>
              <li>AI-assisted automation workflows</li>
              <li>Scalable cloud-native systems</li>
            </ul>
          </div>
        </div>
      </header>

      <main>
        <section id="about" className="section">
          <div className="section-heading">
            <p className="eyebrow">About me</p>
            <h2>Full-stack engineering at the intersection of AI and workflow automation.</h2>
          </div>
          <p>
            I build practical software that combines responsive front-end experiences with backend automation and AI-driven workflows. My focus is on enterprise-grade solutions that help teams move faster while keeping systems reliable and maintainable.
          </p>
          <div className="skill-grid">
            <div>
              <h3>Languages</h3>
              <p>{skills.languages.join(', ')}</p>
            </div>
            <div>
              <h3>Frameworks</h3>
              <p>{skills.frameworks.join(', ')}</p>
            </div>
            <div>
              <h3>Tools</h3>
              <p>{skills.tools.join(', ')}</p>
            </div>
            <div>
              <h3>Libraries</h3>
              <p>{skills.libraries.join(', ')}</p>
            </div>
          </div>
        </section>

        <section id="education" className="section">
          <div className="section-heading">
            <p className="eyebrow">Education</p>
            <h2>University of Massachusetts Boston</h2>
          </div>
          <p>Bachelor of Computer Science</p>
          <p>September 2021 – May 2026</p>
        </section>

        <section id="experience" className="section">
          <div className="section-heading">
            <p className="eyebrow">Experience</p>
            <h2>Selected career highlights</h2>
          </div>
          <div className="card-grid">
            {experiences.map((item) => (
              <article className="card" key={item.role}>
                <p className="meta">{item.period}</p>
                <h3>{item.role}</h3>
                <p className="company">{item.company}</p>
                <p>{item.details}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-heading">
            <p className="eyebrow">Projects</p>
            <h2>Recent work I’m proud of</h2>
          </div>
          <div className="card-grid">
            {projects.map((project) => (
              <article className="card" key={project.title}>
                <p className="meta">{project.date}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-row">
                  {project.stack.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="section-heading">
            <p className="eyebrow">Contact</p>
            <h2>Let’s build something meaningful together.</h2>
          </div>
          <p>857-753-5147 | <a href="mailto:eze.cordero54@gmail.com">eze.cordero54@gmail.com</a> | LinkedIn | GitHub</p>
          <a className="btn primary" href="mailto:eze.cordero54@gmail.com">Email me</a>
        </section>
      </main>
    </div>
  );
}

export default App;
