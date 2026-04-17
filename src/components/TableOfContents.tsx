import { useEffect, useRef } from "react";

interface TableOfContentsProps {
  scrollToSection: (id: string) => void;
  sections: Array<{ id: string; label: string }>;
}

const TableOfContents = ({ scrollToSection, sections }: TableOfContentsProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    const reveals = sectionRef.current?.querySelectorAll(".reveal");
    reveals?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="contents" ref={sectionRef} className="min-h-screen py-20 px-4 flex items-center">
      <div className="max-w-4xl mx-auto w-full reveal">
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-12 text-center">
          <span className="neon-text">Table of Contents</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sections.slice(1).map((section, index) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="glass-card p-6 text-left hover:bg-white/10 transition-all duration-300 group hover:scale-105 hover:shadow-[0_0_30px_hsl(var(--primary-glow)/0.3)] neon-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {String(index + 1).padStart(2, '0')}. {section.label}
                </span>
                <span className="text-primary/50 group-hover:text-primary transition-colors">→</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TableOfContents;
