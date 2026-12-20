import Image from 'next/image';
import { Activity, ArrowDown, ArrowUpRight, Award, Mail, MapPin, Orbit } from 'lucide-react';
import { projects } from '@/data/projects';
import { personal } from '@/data/personal';
import { experience } from '@/data/experience';
import { education } from '@/data/education';
import { skills } from '@/data/skills';
import Navbar from '@/components/Navbar';
import { CopyEmail } from '@/components/Preferences';

function ProjectLinks({ project }) {
  return <div className="links project-links">
    <a href={project.github} target="_blank" rel="noopener noreferrer">Source code ↗</a>
    {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Live site ↗</a>}
  </div>;
}

const projectArtwork = {
  orbit: Orbit,
  signal: Activity,
  correspondence: Mail,
};

function Project({ project }) {
  const Artwork = projectArtwork[project.artwork];
  return <article className="project-entry">
    <div className="archive-row">
      <div className="archive-thumb" data-artwork={project.artwork} aria-hidden="true">
        {Artwork && <Artwork size={76} strokeWidth={1}/>}
      </div>
      <div>
        <h4><a href={project.live || project.github} target="_blank" rel="noopener noreferrer">{project.name}</a></h4>
        <ProjectLinks project={project}/>
      </div>
    </div>
    <details className="feature-details">
      <summary>Project details</summary>
      <p>{project.description}</p><small>{project.techStack.join(' · ')}</small>
    </details>
  </article>;
}

export default function Home() {
  return <main id="top">
    <Navbar/>
    <section className="hero">
      <div className="intro"><small className="eyebrow">Full Stack AI Engineer</small>
        <h1>Furqan<br/><em>Ali</em><span>.</span></h1>
        <p>I build autonomous solutions using AI, Python, Next.js, and TypeScript to automate repetitive workflows.</p>
        <div className="links"><a className="primary" href="#projects">Explore my work <ArrowDown size={16}/></a><a className="under" href="/resume.pdf">Résumé <ArrowUpRight size={15}/></a></div>
      </div>
      <figure className="portrait"><div className="portrait-print"><Image src="/pic.jpg" width={2116} height={2822} sizes="(max-width: 680px) 90vw, 38vw" preload alt="Portrait of Furqan Ali"/></div>
      <figcaption><MapPin size={13}/> {personal.location}</figcaption></figure>
    </section>
    <section id="about" className="split" aria-labelledby="about-title">
      <h2 id="about-title">About <em>me.</em></h2>
      <div>
        <p className="lead">I’m Furqan Ali, a Full Stack AI Engineer in my final year of Computer Science at the University of Central Punjab (UCP) in Lahore. I like figuring out how an interaction that feels simple on screen takes shape across the interface, the backend, and the data model.</p>
        <p>I work mainly with Python for AI and machine learning, and with Next.js and TypeScript for web development. Hackathons and technical fellowships have shaped how I build applications that stay responsive as usage grows.</p>
        <p>In my AI/ML training, I enjoy comparing models and examining the predictions they get wrong. Those mistakes help me understand what a model has learned and when people can rely on its results.</p>
      </div>
    </section>

    <section id="experience" className="chapter split" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience.</h2>
      <ol className="timeline">
        {experience.map(role => <li key={role.title}>
          <small>{role.period}</small>
          <h3>{role.title}</h3>
          <p>{role.institution}</p>
          {role.highlights.length > 0 && <details><summary>Role highlights</summary><ul>{role.highlights.map(item => <li key={item}>{item}</li>)}</ul></details>}
        </li>)}
      </ol>
    </section>

    <section id="projects"><h2>Projects</h2>
      <h3 className="project-group-title">Featured projects</h3>
      <div className="features">{projects.filter(project => project.featured).map((project, index) => (
        <article key={project.id}>
          <a className={'cover cover' + index} href={project.live || project.github} target="_blank" rel="noopener noreferrer"
            aria-label={project.name + (project.live ? ' live site' : ' repository')}>
            <span className="motif" aria-hidden="true">{['≡', '◎', '“'][index]}</span>
            <span>{project.name}</span><ArrowUpRight size={23}/>
          </a>
          <p>{project.summary}</p>
          <ProjectLinks project={project}/>
          <details className="feature-details">
            <summary>Project details</summary>
            <p>{project.description}</p><small>{project.techStack.join(' · ')}</small>
          </details>
        </article>
      ))}</div>
      <h3 className="project-group-title">More projects</h3>
      <div className="project-grid">
        {projects.filter(project => !project.featured).map(project => <Project key={project.id} project={project}/>)}
      </div>
    </section>
    <section id="skills" className="chapter" aria-labelledby="skills-title">
      <h2 id="skills-title">Skills.</h2>
      <dl className="skill-index">{skills.map(group => <div key={group.category}>
        <dt>{group.category}</dt><dd>{group.items.join(' · ')}</dd>
      </div>)}</dl>
    </section>

    <section id="education" className="chapter" aria-labelledby="education-title">
      <h2 id="education-title">Education &amp; <em>certificates.</em></h2>
      {education.map(course => <article className="degree" key={course.degree}>
        <div><small>{course.period} · {course.status}</small><h3>{course.degree}</h3><p>{course.institution} · {course.location}</p></div>
        <div><h4>Coursework</h4><ul>{course.courses.map(subject => <li key={subject}>{subject}</li>)}</ul></div>
      </article>)}
      <h3 id="certificates">Certification and Skill Badges</h3>
      <ul className="credentials">{personal.certifications.map(name => <li key={name}>
        <Award aria-hidden="true" size={32} strokeWidth={1.2}/><span>{name}</span>
      </li>)}</ul>
    </section>

    <section id="communities" className="chapter" aria-labelledby="communities-title">
      <h2 id="communities-title">Communities.</h2>
      <div className="community-grid">{personal.communities.map(group => <article key={group.org}>
        <small>{group.period}</small><h3>{group.org}</h3><b>{group.role}</b><p>{group.description}</p>
      </article>)}</div>
    </section>
    <footer id="contact" className="contact-footer" aria-labelledby="contact-title">
      <div className="contact-body">
        <div>
          <small className="eyebrow">Contact</small>
          <h2 id="contact-title">Let’s <em>talk.</em></h2>
          <p>Building something with AI, or hiring a full stack engineer? I’d love to hear what you have in mind.</p>
        </div>
        <address className="contact-address">
          <div className="email-line">
            <a href={'mailto:' + personal.email} aria-label={'Email Furqan at ' + personal.email}>
              {personal.email}<ArrowUpRight size={22} aria-hidden="true"/>
            </a>
            <CopyEmail email={personal.email}/>
          </div>
          <div className="contact-profiles">
            <a href={personal.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true"/></a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true"/></a>
          </div>
        </address>
      </div>
      <div className="contact-signoff">
        <span>Furqan Ali <span aria-hidden="true">/</span> {personal.location}</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  </main>;
}
