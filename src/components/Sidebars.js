"use client";

import { personal } from "../lib/data";

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const LeetcodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.129a5.083 5.083 0 0 0-1.222 3.603 5.083 5.083 0 0 0 1.222 3.603l-1.302 1.368A.4.4 0 0 0 2 19.069a.4.4 0 0 0 .306.33l1.352.304a.4.4 0 0 0 .38-.094l1.556-1.633 3.9 4.176a1.374 1.374 0 0 0 .962.438 1.374 1.374 0 0 0 .961-.438l.706-.757a1.374 1.374 0 0 0 0-1.844l-2.62-2.82 4.977-5.345a1.374 1.374 0 0 0 0-1.843L13.483.438A1.374 1.374 0 0 0 13.483 0zM21.357 8.267h-7.556a.4.4 0 0 0-.4.4v1.2a.4.4 0 0 0 .4.4h7.556a.4.4 0 0 0 .4-.4v-1.2a.4.4 0 0 0-.4-.4zm0 4.2h-7.556a.4.4 0 0 0-.4.4v1.2a.4.4 0 0 0 .4.4h7.556a.4.4 0 0 0 .4-.4v-1.2a.4.4 0 0 0-.4-.4z"/>
  </svg>
);

const CodeforcesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <rect x="1" y="9" width="5" height="12" rx="1" />
    <rect x="9.5" y="3" width="5" height="18" rx="1" />
    <rect x="18" y="12" width="5" height="9" rx="1" />
  </svg>
);

const CodechefIcon = () => (
  <span className="font-mono font-bold text-[13px] leading-none tracking-tight">CC</span>
);

export default function Sidebars() {
  return (
    <>
      {/* Left sidebar — social icons */}
      <div className="hidden lg:flex fixed bottom-0 left-8 xl:left-12 flex-col items-center gap-5 z-30">
        <a
          href={personal.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="text-fg-muted hover:text-sage hover:-translate-y-1 transition-all duration-300"
        >
          <GithubIcon />
        </a>
        <a
          href={personal.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="text-fg-muted hover:text-sage hover:-translate-y-1 transition-all duration-300"
        >
          <LinkedInIcon />
        </a>
        <a
          href={`mailto:${personal.email}`}
          aria-label="Email"
          className="text-fg-muted hover:text-sage hover:-translate-y-1 transition-all duration-300"
        >
          <MailIcon />
        </a>
        <a
          href={personal.leetcode}
          target="_blank"
          rel="noreferrer"
          aria-label="LeetCode"
          className="text-fg-muted hover:text-sage hover:-translate-y-1 transition-all duration-300"
        >
          <LeetcodeIcon />
        </a>
        <a
          href={personal.codechef}
          target="_blank"
          rel="noreferrer"
          aria-label="CodeChef"
          className="text-fg-muted hover:text-sage hover:-translate-y-1 transition-all duration-300"
        >
          <CodechefIcon />
        </a>
        <a
          href={personal.codeforces}
          target="_blank"
          rel="noreferrer"
          aria-label="Codeforces"
          className="text-fg-muted hover:text-sage hover:-translate-y-1 transition-all duration-300"
        >
          <CodeforcesIcon />
        </a>
        {/* Vertical line */}
        <span className="w-px h-20 bg-border/60" />
      </div>

      {/* Right sidebar — email */}
      <div className="hidden lg:flex fixed bottom-0 right-8 xl:right-12 flex-col items-center gap-5 z-30">
        <a
          href={`mailto:${personal.email}`}
          className="font-mono text-xs text-fg-muted hover:text-sage tracking-widest transition-colors duration-300 hover:-translate-y-1 transform"
          style={{ writingMode: "vertical-rl" }}
        >
          {personal.email}
        </a>
        <span className="w-px h-20 bg-border/60" />
      </div>
    </>
  );
}