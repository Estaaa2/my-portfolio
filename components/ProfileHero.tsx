import Image from "next/image";
import SocialIcon from "@/components/SocialIcon";
import { profile } from "@/lib/data";

export default function ProfileHero() {
  return (
    <>
      <section className="profile-hero" aria-labelledby="profile-name">
        <div className="profile-photo-wrap">
          <Image
            className="profile-photo"
            src="/profile-placeholder.svg"
            alt="Abstract profile placeholder illustration"
            width={288}
            height={288}
            priority
          />
        </div>
        <div className="profile-copy">
          <h1 id="profile-name">{profile.name}</h1>
          <p>{profile.intro}</p>
          <p>{profile.additionalIntro}</p>
          <div className="profile-socials">
            {profile.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                <SocialIcon name={social.icon} />
                {social.label} ↗
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="profile-stats" aria-label="Profile details">
        {profile.stats.map((stat) => (
          <div className="profile-stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>
    </>
  );
}
