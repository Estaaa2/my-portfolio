import Header from "@/components/Header";
import ProfileHero from "@/components/ProfileHero";
import PortfolioSections, { PortfolioExtras } from "@/components/PortfolioSections";
import CopyEmail from "@/components/CopyEmail";
import SocialIcon from "@/components/SocialIcon";
import { profile } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="site-main relative z-10 lg:pl-56">
        <div className="site-container mx-auto max-w-2xl px-6">
          <ProfileHero />
          <PortfolioSections />
          <section id="contact" className="content-section contact-section">
            <div className="section-head">
              <h2>06 — contact</h2>
            </div>
            <h3 className="contact-title">Let&apos;s make something useful.</h3>
            <p className="contact-copy">
              For projects, questions, or a friendly hello, get in touch.
            </p>
            <CopyEmail email={profile.email} />
            <div className="contact-socials">
              {profile.socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                    <SocialIcon name={social.icon} />
                  {social.label} ↗
                </a>
              ))}
            </div>
          </section>
          <PortfolioExtras />
          <footer className="site-footer">
            <span>© {new Date().getFullYear()} {profile.name}</span>
          </footer>
        </div>
      </main>
    </>
  );
}
