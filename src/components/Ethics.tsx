import { useEffect, useRef } from "react";
import { Leaf, Users, Shield } from "lucide-react";

const initiatives = [
  {
    icon: <Leaf className="w-12 h-12" />,
    title: "Sustainable Technology",
    project: "Renewable Energy Infrastructure",
    impact: "Contributing to sustainable power infrastructure development and reducing carbon footprints.",
    values: ["Environmental consciousness", "Sustainable development", "Resource optimization"],
    color: "accent",
  },
  {
    icon: <Users className="w-12 h-12" />,
    title: "Professional Integrity",
    project: "Engineering Practices",
    impact: "Committing to responsible engineering practices and honest problem-solving.",
    values: ["Honesty", "Transparency", "Accountability"],
    color: "primary",
  },
  {
    icon: <Shield className="w-12 h-12" />,
    title: "Safe Power Systems",
    project: "Hardware & Simulation",
    impact: "Ensuring safety and reliability in power systems and converter designs.",
    values: ["Risk mitigation", "Public safety", "Reliable design"],
    color: "secondary",
  },
];

const Ethics = () => {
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
    <section id="ethics" ref={sectionRef} className="py-20 px-4 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-16 neon-text reveal">
          Global Awareness & Ethics
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {initiatives.map((initiative, index) => (
            <div
              key={index}
              className="glass-card-hover p-8 rounded-2xl space-y-6 reveal"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className={`text-${initiative.color}`}>{initiative.icon}</div>
              
              <div>
                <h3 className="text-2xl font-heading font-bold mb-2">{initiative.title}</h3>
                <p className={`text-sm text-${initiative.color} font-semibold mb-3`}>{initiative.project}</p>
                <p className="text-muted-foreground text-sm">{initiative.impact}</p>
              </div>

              <div>
                <h4 className="font-heading font-semibold text-sm mb-3">Core Values:</h4>
                <ul className="space-y-2">
                  {initiative.values.map((value, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className={`w-1.5 h-1.5 rounded-full bg-${initiative.color}`}></span>
                      <span>{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Ethical AI Reflections */}
        <div className="glass-card p-8 md:p-12 rounded-2xl reveal">
          <h3 className="text-3xl font-heading font-semibold text-center mb-8 text-primary">
            Engineering Ethics & Responsibilities
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-xl font-heading font-semibold text-secondary">Integrity</h4>
              <p className="text-muted-foreground">
                Ensuring all designs and simulations prioritize safety, honesty, and transparency. Never compromising on the core principles of electrical engineering.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-xl font-heading font-semibold text-accent">Sustainability</h4>
              <p className="text-muted-foreground">
                Actively developing solutions that rely on hybrid renewable energy for a greener footprint and more efficient power utilization.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-xl font-heading font-semibold text-primary">Responsibility</h4>
              <p className="text-muted-foreground">
                Designing power systems and converters that operate reliably under stress, minimizing public risk and maximizing infrastructure stability.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-xl font-heading font-semibold text-secondary">Collaboration</h4>
              <p className="text-muted-foreground">
                Fostering an environment of teamwork to solve complex technical problems effectively, acknowledging that great engineering is a collective effort.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ethics;
