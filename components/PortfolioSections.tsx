import Image from "next/image";
import Section from "@/components/Section";
import CertificationsSection from "@/components/CertificationsSection";
import GithubActivity from "@/components/GithubActivity";
import ProjectShowcase from "@/components/ProjectShowcase";
import {
  achievements,
  blogPosts,
  experience,
  profile,
  stack,
} from "@/lib/data";

export default function PortfolioSections() {
  return (
    <>
      <BlogSection />
      <ProjectsSection />
      <ExperienceSection />
      <CertificationsSection />
      <GithubSection />
    </>
  );
}

export function PortfolioExtras() {
  return <AchievementsSection />;
}

function BlogSection() {
  return (
    <Section id="blog" index="01" title="blog" href="#blog" linkLabel="all posts">
      <div className="text-list">
        {blogPosts.map((post) => (
          <article className="blog-entry" key={post.title}>
            <div className="entry-title-row">
              <h3>{post.title}</h3>
              <span className="sample-label">sample</span>
            </div>
            <p>{post.description}</p>
            <time>{post.date}</time>
          </article>
        ))}
      </div>
    </Section>
  );
}

function ProjectsSection() {
  return <ProjectShowcase />;
}

function ExperienceSection() {
  return (
    <Section id="experience" index="03" title="experience">
      <div className="experience-list">
        {experience.map((item) => (
          <article className="experience-row" key={`${item.year}-${item.role}`}>
            <span className="experience-year">{item.year}</span>
            <div>
              <h3>{item.role} <span className="sample-label">sample</span></h3>
              <p>{item.organization}</p>
            </div>
          </article>
        ))}
      </div>
      <div id="stack" className="stack-block">
        <div className="subsection-title">
          <h3>Stack</h3>
          <span>tools I&apos;m exploring</span>
        </div>
        <div className="stack-pills">
          {stack.map((technology) => (
            <span className="stack-pill" key={technology.name}>
              <span className="stack-icon-frame" aria-hidden="true">
                <Image
                  className="stack-icon"
                  src={`https://cdn.simpleicons.org/${technology.icon}`}
                  alt=""
                  width={14}
                  height={14}
                  unoptimized
                />
              </span>
              <span>{technology.name}</span>
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}

function GithubSection() {
  return (
    <Section id="github" index="05" title="github">
      <GithubActivity username={profile.githubUsername} />
    </Section>
  );
}

function AchievementsSection() {
  return (
    <Section id="achievements" index="07" title="achievements">
      <div className="achievement-list">
        {achievements.map((item) => (
          <article className="achievement-row" key={item.title}>
            <span className="achievement-year">{item.year}</span>
            <div><h3>{item.title}</h3><p>{item.description}</p></div>
          </article>
        ))}
      </div>
    </Section>
  );
}
