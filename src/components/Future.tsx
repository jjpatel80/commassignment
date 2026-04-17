import { useEffect, useRef } from "react";
import { Target, Rocket, Trophy } from "lucide-react";

const roadmap = [
  {
    icon: <Target className="w-8 h-8" />,
    phase: "Short-term (2025–2026)",
    title: "Build Strong Core in Power Systems & Smart Technologies",
    goals: [
      "Strengthen fundamentals of power system analysis, machines, and protection",
      "Learn MATLAB/Simulink for power system simulation",
      "Work on IoT-based energy monitoring projects (ESP32/Arduino)",
      "Explore basics of data analytics for electrical systems",
      "Gain hands-on experience through internships in energy/power sector",
    ],
    color: "primary",
  },
  {
    icon: <Rocket className="w-8 h-8" />,
    phase: " Mid-term (2027)",
    title: "Specialize Through GATE + Research in Smart Grid",
    goals: [
      "Prepare for GATE (Electrical Engineering)",
      "Focus on Smart Grid, Renewable Integration, and Power Electronics",
      "Work on research projects (Transformer health, fault detection, etc.)",
      "Publish technical papers or conference work"
    ],
    color: "secondary",
  },
  {
    icon: <Trophy className="w-8 h-8" />,
    title: "Power Systems Engineer / Smart Grid Specialist",
    phase: "Long-term (2027+)",
    goals: [
      "Work in power sector companies (Grid, Renewable, EV infrastructure)",
      "Develop intelligent energy systems (AI + Power Systems)",
      "Contribute to sustainable and efficient energy solutions",
      "Bridge electrical engineering + data/AI for real-world impact"
    ],
    color: "accent",
  },
];

const Future = () => {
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
    <section id="future" ref={sectionRef} className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-16 neon-text reveal">
          Future Aspirations
        </h2>

        <div className="space-y-12">
          {roadmap.map((phase, index) => (
            <div
              key={index}
              className="glass-card-hover p-8 md:p-12 rounded-2xl reveal"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-shrink-0">
                  <div
                    className={`w-20 h-20 rounded-full bg-${phase.color}/20 flex items-center justify-center text-${phase.color} shadow-[0_0_30px_hsl(var(--${phase.color}-glow))]`}
                  >
                    {phase.icon}
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <div>
                    <p className={`text-sm font-semibold text-${phase.color} mb-2`}>{phase.phase}</p>
                    <h3 className="text-3xl font-heading font-bold mb-4">{phase.title}</h3>
                  </div>

                  <ul className="space-y-3">
                    {phase.goals.map((goal, i) => (
                      <li key={i} className="flex items-start gap-3 text-muted-foreground">
                        <span className={`text-${phase.color} text-xl flex-shrink-0`}>•</span>
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Vision Statement */}
        <div className="mt-16 glass-card p-12 rounded-2xl text-center reveal">
          <h3 className="text-3xl font-heading font-bold mb-6 neon-text">Ultimate Vision</h3>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            To become a skilled Electrical Engineer specializing in power systems and renewable energy technologies. 
            I aim to contribute to innovative energy solutions and sustainable power infrastructure development, 
            helping to build a greener, safer, and more efficient energy future.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Future;
