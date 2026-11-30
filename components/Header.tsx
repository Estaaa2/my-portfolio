"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import SocialIcon from "@/components/SocialIcon";
import { nav, profile } from "@/lib/data";

type Theme = "system" | "light" | "dark";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("system");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function changeTheme(nextTheme: Theme) {
    const updateTheme = () => {
      flushSync(() => {
        document.documentElement.dataset.theme = nextTheme;
        setTheme(nextTheme);
      });
    };

    if (
      typeof document.startViewTransition === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      document.startViewTransition(updateTheme);
    } else {
      updateTheme();
    }
  }

  const navigation = (
    <nav className="side-links" aria-label="Portfolio sections">
      {nav.map((item) => (
        <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
          {item.label}
        </a>
      ))}
    </nav>
  );

  return (
    <>
      <aside className="desktop-rail">
        <Link className="rail-logo" href="#top">{profile.name}</Link>
        {navigation}
        <div className="rail-bottom">
          <ThemePicker theme={theme} onChange={changeTheme} />
          <p className="rail-contact">For work, projects & everything else</p>
          <a className="rail-email" href={`mailto:${profile.email}`}>
            <SocialIcon name="gmail" />
            {profile.email}
          </a>
        </div>
      </aside>

      <header className="mobile-header">
        <Link className="mobile-logo" href="#top">{profile.name}</Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
      </header>

      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          {navigation}
          <ThemePicker theme={theme} onChange={changeTheme} />
          <a className="rail-email" href={`mailto:${profile.email}`}>
            <SocialIcon name="gmail" />
            {profile.email}
          </a>
        </div>
      )}
    </>
  );
}

function ThemePicker({
  theme,
  onChange,
}: {
  theme: Theme;
  onChange: (theme: Theme) => void;
}) {
  const options: { value: Theme; label: string }[] = [
    { value: "system", label: "System theme" },
    { value: "light", label: "Light theme" },
    { value: "dark", label: "Dark theme" },
  ];

  return (
    <div className="theme-control" role="group" aria-label="Color theme">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-label={option.label}
          aria-pressed={theme === option.value}
          title={option.label}
          onClick={() => onChange(option.value)}
        >
          <ThemeIcon theme={option.value} />
        </button>
      ))}
    </div>
  );
}

function ThemeIcon({ theme }: { theme: Theme }) {
  if (theme === "system") {
    return (
      <svg className="theme-icon" viewBox="0 0 16 16" aria-hidden="true">
        <rect x="2" y="2.5" width="12" height="8" rx="1" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M5.5 13.5h5M8 10.5v3" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (theme === "light") {
    return (
      <svg className="theme-icon" viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M8 1.5v1.3m0 10.4v1.3M1.5 8h1.3m10.4 0h1.3M3.4 3.4l.9.9m7.4 7.4.9.9m0-9.2-.9.9m-7.4 7.4-.9.9" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg className="theme-icon" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M12.8 10.3A5.4 5.4 0 0 1 5.7 3.2 5.5 5.5 0 1 0 12.8 10.3Z" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}
