import Header from "@/components/Header";
import Section from "@/components/Section";
import CopyEmail from "@/components/CopyEmail";
import { profile, projects, design, experience, stack } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Header />
      <main className="container">
        <div className="hero">
          <div className="avatar" aria-hidden="true">{profile.initials}</div>
          <h1>{profile.name}</h1>
          <p className="tagline">{profile.tagline}</p>
          <p className="intro">{profile.intro}</p>
          <div className="socials">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label} ↗
              </a>
            ))}
          </div>
          <div className="stats">
            {profile.stats.map((s) => (
              <div className="stat" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <Section id="projects" index="01" title="projects" href="#projects" linkLabel="all projects">
          <div className="list">
            {projects.map((p) => (
              <a key={p.title} className="card" href={p.href}>
                <div className="card-top">
                  <h3>{p.title}</h3>
                  <span className="badge">{p.badge}</span>
                </div>
                <p>{p.description}</p>
              </a>
            ))}
          </div>
        </Section>

        <Section id="design" index="02" title="design">
          <div className="list">
            {design.map((d) => (
              <div key={d.title} className="card">
                <div className="card-top"><h3>{d.title}</h3></div>
                <p>{d.description}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" index="03" title="experience">
          <div className="rows">
            {experience.map((e) => (
              <div className="row" key={e.role}>
                <span className="year">{e.year}</span>
                <div>
                  <div className="role">{e.role}</div>
                  <div className="org">{e.org}</div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="stack" index="04" title="stack">
          <div className="pills">
            {stack.map((s) => (
              <span className="pill" key={s}>{s}</span>
            ))}
          </div>
        </Section>

        <section id="contact" className="section contact">
          <h2 className="big">Say hello</h2>
          <p>For work, collabs, or just to say hi, drop me a line.</p>
          <CopyEmail email={profile.email} />
        </section>
      </main>

      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} {profile.name}</div>
      </footer>
    </>
  );
}
