import { useEffect, useRef } from "react";
import { Zap, Activity, Sun, Cpu } from "lucide-react";

const skills = [
  {
    icon: <Zap className="w-12 h-12" />,
    title: "Power System Analysis",
    front: "Power Systems",
    back: "Simulation and analysis of electrical power networks, studying load flow, faults, and grid stability.",
  },
  {
    icon: <Activity className="w-12 h-12" />,
    title: "Converter Design",
    front: "Power Electronics",
    back: "Designing and simulating power electronic converters (Buck, Boost, Rectifiers) using MATLAB and PSIM.",
  },
  {
    icon: <Sun className="w-12 h-12" />,
    title: "Sustainable Systems",
    front: "Renewable Energy",
    back: "Integrating solar and hybrid renewable sources for efficient power generation and smart grid applications.",
  },
  {
    icon: <Cpu className="w-12 h-12" />,
    title: "Arduino & Control",
    front: "Embedded Systems",
    back: "Programming Arduino for hardware implementations like PWM signal generation and switching circuit control.",
  },
];

const Skills = () => {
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
    <section id="skills" ref={sectionRef} className="py-20 px-4 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-16 neon-text reveal">
          Advanced Skill Development
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="reveal group perspective-1000"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative preserve-3d duration-500 hover:rotate-y-180 h-80">
                {/* Front of card */}
                <div className="absolute inset-0 backface-hidden glass-card p-8 rounded-2xl flex flex-col items-center justify-center text-center space-y-4">
                  <div className="text-primary group-hover:scale-110 transition-transform duration-300">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-heading font-semibold">{skill.front}</h3>
                  <p className="text-sm text-muted-foreground">Hover to learn more</p>
                </div>

                {/* Back of card */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 glass-card p-8 rounded-2xl flex flex-col items-center justify-center text-center space-y-4">
                  <h4 className="text-lg font-heading font-semibold text-primary">{skill.title}</h4>
                  <p className="text-sm text-muted-foreground">{skill.back}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <style>{`
          .perspective-1000 {
            perspective: 1000px;
          }
          .preserve-3d {
            transform-style: preserve-3d;
          }
          .backface-hidden {
            backface-visibility: hidden;
          }
          .rotate-y-180 {
            transform: rotateY(180deg);
          }
          .hover\\:rotate-y-180:hover {
            transform: rotateY(180deg);
          }
        `}</style>
      </div>
    </section>
  );
};

export default Skills;
