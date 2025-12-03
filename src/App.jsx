import React from 'react';
import styles from './App.module.css';
import { motion } from 'framer-motion';
import profile from './assets/profile.jpg';

// ADD THESE AGAIN
import sensorThumb from "./assets/projects/sensor-thumb.jpg";
import arThumb from "./assets/projects/ar-thumb.jpg";
import portfolioThumb from "./assets/projects/portfolio-thumb.jpg";
import classifierThumb from "./assets/projects/classifier-thumb.jpg";


const SKILLS = {
  Languages: ['Python', 'Java', 'Kotlin', 'C/C++', 'SQL'],
  Frameworks: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Transformers', 'Android SDK'],
  Tools: ['Git', 'OpenCV', 'Unreal Engine 5', 'Blender', 'After Effects', 'Docker (basic)'],
  Soft: ['Problem Solving', 'Clean Coding', 'Analytical Thinking', 'Team Collaboration', 'Adaptability']
};

const PROJECTS = [
  {
    id: 1,
    title: "Smartphone Sensor Diagnostics App",
    desc: "An Android app to test smartphone sensors...",
    stack: ["Kotlin", "Android SDK", "MVVM"],
    thumbnail: sensorThumb,
    link: "https://github.com/Harsh0012-ux/SenseSyncApplication"
  },
  {
    id: 2,
    title: "Augmented Reality Experience (AR)",
    desc: "AR/3D interactive demos created using Unreal Engine 5...",
    stack: ["Unreal Engine 5", "Blender", "After Effects"],
    thumbnail: arThumb,
    link: "https://github.com/YOUR_USERNAME/ar-project"
  },
  {
    id: 3,
    title: "MCA Portfolio Website",
    desc: "This portfolio built with React...",
    stack: ["React", "CSS Modules", "Framer Motion"],
    thumbnail: portfolioThumb,
    link: "https://github.com/YOUR_USERNAME/harsh-portfolio"
  },
  {
    id: 4,
    title: "AI-Based Image Classifier",
    desc: "Image classification pipeline using CNNs...",
    stack: ["Python", "TensorFlow", "Keras"],
    thumbnail: classifierThumb,
    link: "https://github.com/YOUR_USERNAME/image-classifier"
  }
];




export default function App() {
  return (
    <div className={styles.app}>
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <div className={styles.brand}>Harsh Singh</div>
          <div className={styles.navLinks}>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <main className="container">
        <section className={styles.hero} id="home">
          <motion.div className={styles.heroLeft} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className={styles.heroTitle}>Hi, I’m Harsh Singh.</h1>
            <p className={styles.heroSub}>MCA Student • Software Developer • AI/ML Enthusiast</p>
            <div className={styles.ctaRow}>
              <a href="#projects"><button className={styles.btnPrimary}>View Projects</button></a>
              <a href="#resume"><button className={styles.btnOutline}>Download Resume</button></a>
            </div>
          </motion.div>

          <motion.div className={styles.heroImageWrap} initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }}>
            <img src={profile} alt="Harsh Singh" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </motion.div>
        </section>

        <section className={styles.section} id="about">
          <motion.h2 className={styles.sectionTitle} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>About Me</motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          I’m Harsh — I write code, break things, fix them again, and somehow end up 
          learning something in the process. Started with Android, moved to web, 
          and now I’m exploring AI because curiosity {'>'} comfort. 
          </motion.p>
        </section>

        <section className={styles.section} id="skills">
          <h3 className={styles.sectionTitle}>Skills</h3>
          <div className={styles.skillsGrid}>
            {Object.entries(SKILLS).map(([cat, arr]) => (
              <div className={styles.skillCard} key={cat}>
                <strong>{cat}</strong>
                <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {arr.map((s) => <span key={s} style={{ fontSize: 13, opacity: 0.9 }}>{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section} id="projects">
          <h3 className={styles.sectionTitle}>Projects</h3>
          <div className={styles.projectsGrid}>
            {PROJECTS.map((p) => (
  <a
    href={p.link}
    target="_blank"
    rel="noopener noreferrer"
    style={{ textDecoration: "none", color: "inherit" }}
    key={p.id}
  >
    <motion.div className={styles.projectCard} whileHover={{ scale: 1.02 }}>
      <div className={styles.projectThumb}>
        <img src={p.thumbnail} alt={p.title} />
      </div>

      <h4 style={{ margin: "10px 0 6px" }}>{p.title}</h4>
      <p style={{ color: "var(--muted)", margin: 0 }}>{p.desc}</p>

      <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
        {p.stack.map((s) => (
          <small
            key={s}
            style={{
              background: "rgba(255,255,255,0.03)",
              padding: "6px 8px",
              borderRadius: 6
            }}
          >
            {s}
          </small>
        ))}
      </div>
    </motion.div>
  </a>
))}

          </div>
        </section>

        <section className={styles.section} id="education">
          <h3 className={styles.sectionTitle}>Education</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ padding: 12, background: 'rgba(255,255,255,0.02)', borderRadius: 8 }}>
              <strong>Master of Computer Applications (MCA)</strong>
              <div style={{ color: 'var(--muted)' }}>KR Mangalam University — 2025–2027</div>
            </div>
            <div style={{ padding: 12, background: 'rgba(255,255,255,0.02)', borderRadius: 8 }}>
              <strong>Bachelor of Computer Applications (BCA)</strong>
              <div style={{ color: 'var(--muted)' }}>Guru Gobind Singh Indraprastha University — 2021–2024</div>
            </div>
          </div>
        </section>

        <section className={styles.section} id="experience">
          <h3 className={styles.sectionTitle}>Experience</h3>
          <div style={{ padding: 12, background: 'rgba(255,255,255,0.02)', borderRadius: 8 }}>
            <strong>Senior Android Developer — AppSquads</strong>
            <div style={{ color: 'var(--muted)' }}>1 year</div>
            <ul style={{ marginTop: 8 }}>
              <li>Developed scalable Android features using Kotlin and Java</li>
              <li>Integrated RESTful APIs, improved app reliability and performance</li>
              <li>Mentored junior developers and participated in CI/CD workflows</li>
            </ul>
          </div>
        </section>

        <section className={styles.section} id="resume">
          <h3 className={styles.sectionTitle}>Resume</h3>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <div style={{ flex: 1, background: 'rgba(255,255,255,0.01)', padding: 12, borderRadius: 8 }}>
              <p style={{ color: 'var(--muted)' }}>Download my resume (PDF)</p>
              <a href="/HarshResume.pdf" target="_blank" rel="noreferrer"><button className={styles.btnPrimary}>Download Resume</button></a>
            </div>
            <div style={{ width: 180 }}>
              <img src={profile} alt="thumb" style={{ width: 180, height: 180, objectFit: 'cover', borderRadius: 8 }} />
            </div>
          </div>
        </section>

        <section className={styles.section} id="contact">
          <h3 className={styles.sectionTitle}>Contact</h3>
          <div className={styles.contactGrid}>
            <div>
              <p style={{ color: 'var(--muted)' }}>Email: h.singh999048@gmail.com</p>
              <p style={{ color: 'var(--muted)' }}>
                GitHub: 
                <a 
                  href="https://github.com/Harsh0012-ux" 
                  target="_blank" 
                  rel="noreferrer" 
                  style={{ color: '#4bc8c8', marginLeft: 4 }}
                >
                  github.com/Harsh0012-ux
                </a>
              </p>
              <p style={{ color: 'var(--muted)' }}>LinkedIn:</p>
            </div>
            <form action="https://formspree.io/f/yourFormId" method="POST" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <input name="name" placeholder="Your name" style={{ padding: 10, borderRadius: 8, border: '1px solid rgba(255,255,255,0.04)', background: 'transparent' }} />
              <input name="email" placeholder="Your email" style={{ padding: 10, borderRadius: 8, border: '1px solid rgba(255,255,255,0.04)', background: 'transparent' }} />
              <textarea name="message" placeholder="Message" rows={4} style={{ padding: 10, borderRadius: 8, border: '1px solid rgba(255,255,255,0.04)', background: 'transparent' }}></textarea>
              <button className={styles.btnPrimary} type="submit">Send Message</button>
            </form>
          </div>
        </section>

        <footer className={styles.footer}>
          © 2025 Harsh Singh • Built with React
        </footer>
      </main>
    </div>
  );
}