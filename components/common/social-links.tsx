const profiles = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/mediamantraconsultancyfzco?knvt=MXM3c2R4dmdkbGFjaA==",
    logo: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.25" />
      </>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/media-mantra-mena/",
    logo: (
      <>
        <circle cx="5" cy="5" r="2" />
        <path d="M3.25 8.5h3.5V21h-3.5zM10 8.5h3.4v1.7c.7-1.2 2-2 3.7-2 3.3 0 4.4 2 4.4 5.1V21H18v-6.8c0-1.8-.6-2.8-2-2.8s-2.5 1-2.5 2.8V21H10z" />
      </>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@PRwithUdit/videos",
    logo: (
      <path fillRule="evenodd" d="M7 4h10c4 0 6 1.5 6 5v6c0 3.5-2 5-6 5H7c-4 0-6-1.5-6-5V9c0-3.5 2-5 6-5Zm3 4.5v7l6-3.5-6-3.5Z" />
    ),
  },
];

export function SocialLinks() {
  return (
    <nav aria-label="Social media" className="flex flex-wrap gap-2">
      {profiles.map(({ name, href, logo }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} (opens in a new tab)`}
          className="grid size-11 place-items-center rounded-full border border-current/30 transition-colors hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5">
            {logo}
          </svg>
        </a>
      ))}
    </nav>
  );
}
