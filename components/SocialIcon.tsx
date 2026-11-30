export default function SocialIcon({ name }: { name: string }) {
  const common = {
    className: "social-icon",
    viewBox: "0 0 16 16",
    "aria-hidden": true as const,
    focusable: false as const,
  };

  if (name === "github") {
    return (
      <svg {...common}>
        <path d="M8 1.5a6.5 6.5 0 0 0-2.06 12.67c.33.06.45-.14.45-.32v-1.13c-1.83.4-2.22-.78-2.22-.78-.3-.76-.73-.96-.73-.96-.6-.41.05-.4.05-.4.66.05 1.01.67 1.01.67.59 1.01 1.55.72 1.93.55.06-.43.23-.72.42-.89-1.46-.17-3-.73-3-3.23 0-.71.25-1.3.67-1.76-.07-.17-.29-.83.06-1.73 0 0 .55-.18 1.79.67a6.2 6.2 0 0 1 3.26 0c1.24-.85 1.79-.67 1.79-.67.35.9.13 1.56.06 1.73.42.46.67 1.05.67 1.76 0 2.5-1.54 3.06-3.01 3.22.24.21.45.61.45 1.23v1.72c0 .18.12.39.46.32A6.5 6.5 0 0 0 8 1.5Z" fill="currentColor" />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg {...common}>
        <path d="M3.3 5.8H1.5v8.7h1.8V5.8ZM2.4 1.5a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Zm5.1 4.3H5.7v8.7h1.8V10c0-1.2.23-2.35 1.7-2.35 1.45 0 1.47 1.36 1.47 2.43v4.42h1.8v-4.9c0-2.4-.52-4.25-3.35-4.25-1.36 0-2.27.75-2.65 1.46h-.03V5.8Z" fill="currentColor" />
      </svg>
    );
  }

  if (name === "facebook") {
    return (
      <svg {...common}>
        <path d="M9.3 14.5V8.8h1.92l.29-2.22H9.3V5.16c0-.64.18-1.08 1.11-1.08h1.19V2.1c-.2-.03-.9-.1-1.72-.1-1.7 0-2.87 1.04-2.87 2.95v1.64H5.08v2.22h1.93v5.69H9.3Z" fill="currentColor" />
      </svg>
    );
  }

  if (name === "instagram") {
    return (
      <svg {...common}>
        <rect x="2" y="2" width="12" height="12" rx="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="8" cy="8" r="2.7" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="11.7" cy="4.4" r=".8" fill="currentColor" />
      </svg>
    );
  }

  if (name === "gmail") {
    return (
      <svg {...common}>
        <path d="M1.5 3.2v9c0 .45.35.8.8.8h1.8V5.3L1.5 3.2Z" fill="#4285F4" />
        <path d="M11.9 5.3V13h1.8c.45 0 .8-.35.8-.8v-9l-2.6 2.1Z" fill="#34A853" />
        <path d="M11.9 2.8v2.5l2.6-2.1v-.1c0-1.1-1.25-1.65-2.1-.95l-.5.65Z" fill="#FBBC04" />
        <path d="M8 6.4 1.5 2.7v3L8 9.5l6.5-3.8v-3L8 6.4Z" fill="#EA4335" />
        <path d="M1.5 3.2v-.1c0-1.1 1.25-1.65 2.1-.95l.5.65v2.5L1.5 3.2Z" fill="#C5221F" />
      </svg>
    );
  }

  return null;
}
