import { achievements, personal } from "../lib/data";
import SectionHeading from "./SectionHeading";
import RevealOnScroll from "./RevealOnScroll";

export default function Achievements() {
  return (
    <section className="py-20 px-6 md:px-10 lg:px-16 xl:px-24 max-w-7xl mx-auto">
      <RevealOnScroll>
        <SectionHeading number="06" title="Achievements" />
      </RevealOnScroll>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {achievements.map((item, i) => (
          <RevealOnScroll key={i} delay={i * 100}>
            <div className="group relative bg-bg-card border border-border/50 rounded-lg p-6 overflow-hidden card-hover sage-glow h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-sage/0 to-sage/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <span className="text-3xl mb-4 block">{item.icon}</span>
              <h3 className="font-display font-bold text-fg-primary text-xl mb-2 group-hover:text-sage transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-fg-muted text-base leading-relaxed">{item.description}</p>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="relative inline-block mt-4 font-mono text-sm text-sage hover:underline underline-offset-4"
                >
                  View ↗
                </a>
              )}
            </div>
          </RevealOnScroll>
        ))}
      </div>

      {/* Competitive programming profiles */}
      <RevealOnScroll delay={150}>
        <div className="mt-6 bg-bg-card border border-border/50 rounded-lg p-5 flex flex-wrap items-center justify-between gap-6">
          <span className="font-mono text-sm text-sage tracking-widest">COMPETITIVE PROGRAMMING</span>
          <div className="flex flex-wrap gap-8">
            {[
              { site: "LeetCode", rank: "Knight", href: personal.leetcode },
              { site: "Codeforces", rank: "Specialist", href: personal.codeforces },
              { site: "CodeChef", rank: "3 Star", href: personal.codechef },
            ].map(({ site, rank, href }) => (
              <a
                key={site}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-center group"
              >
                <p className="font-display font-bold text-sage text-xl group-hover:underline underline-offset-4">{rank}</p>
                <p className="font-mono text-sm text-fg-muted group-hover:text-sage transition-colors duration-300">{site} ↗</p>
              </a>
            ))}
            <div className="text-center">
              <p className="font-display font-bold text-sage text-xl">400+</p>
              <p className="font-mono text-sm text-fg-muted">Problems Solved</p>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}