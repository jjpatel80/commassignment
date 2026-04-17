import { useEffect, useRef } from "react";
import { Trophy, Code2, Heart } from "lucide-react";

const experiences = [
  {
    icon: <Trophy className="w-8 h-8" />,
    title: "Hybrid Renewable Wireless Energy Corridor",
    role: "Simulation and Design Engineer",
    team: "Team of 4",
    description:
      "Collaborated in designing a hybrid renewable energy system with wireless power transfer. Focused on teamwork and effective problem-solving to improve energy efficiency.",
    highlights: [
      "Modeled solar energy systems together with the team",
      "Designed high-frequency transformers through group analysis",
      "Optimized power electronics for transmission collaboratively",
    ],
    color: "primary",
  },
  {
    icon: <Code2 className="w-8 h-8" />,
    title: "Academic Group Projects",
    role: "Electrical Engineering Student",
    team: "Various Teams",
    description:
      "Actively collaborate with team members in multiple technical projects, ensuring all members contribute their strengths to achieve academic goals and high-quality simulations.",
    highlights: [
      "Facilitated clear team communication",
      "Distributed technical tasks effectively",
      "Ensured timely completion of MATLAB/PSIM simulations",
    ],
    color: "secondary",
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: "Technical Lab Collaboration",
    role: "Lab Partner / Lead",
    team: "Academic Labs",
    description:
      "Worked closely with peers during hardware implementations, specifically debugging Arduino-based PWM generators and power converter circuits for practical hands-on results.",
    highlights: [
      "Engaged in hands-on hardware troubleshooting with peers",
      "Promoted peer-assisted learning in labs",
      "Applied systematic debugging methodologies as a team",
    ],
    color: "accent",
  },
];

const Leadership = () => {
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
    <section id="leadership" ref={sectionRef} className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-16 neon-text reveal">
          Leadership & Collaboration
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`glass-card-hover p-8 rounded-2xl reveal ${
                index % 2 === 0 ? "md:mr-12" : "md:ml-12"
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className={`text-${exp.color} flex-shrink-0`}>{exp.icon}</div>

                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="text-2xl font-heading font-bold mb-2">{exp.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                      <span className={`text-${exp.color}`}>
                        <strong>Role:</strong> {exp.role}
                      </span>
                      <span>
                        <strong>Team:</strong> {exp.team}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{exp.description}</p>
                  </div>

                  <div>
                    <h4 className="font-heading font-semibold mb-2 text-primary">Key Highlights:</h4>
                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className={`text-${exp.color}`}>→</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
