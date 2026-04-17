import { useState, useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ExternalLink, Users, Cpu } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Hybrid Renewable Assisted Wireless Energy Corridor for Unmanned Transportation",
    subtitle: "Academic Project",
    teamSize: 4,
    role: "Simulation and Design Engineer",
    stack: ["MATLAB", "PSIM", "Power Electronics"],
    shortDesc: "Hybrid renewable energy system integrated with wireless power transfer for unmanned transportation support.",
    fullContent: {
      objectives: [
        "Integrate renewable energy sources for efficient power generation",
        "Develop a wireless energy transfer mechanism",
        "Improve energy efficiency and reduce transmission losses",
      ],
      methodology: [
        "Solar energy system modeling",
        "High-frequency transformer design",
        "Wireless energy transfer simulation using power electronics",
      ],
      outcomes: [
        "Demonstrated improved efficiency in wireless power transfer",
        "Reduced energy losses in the transmission corridor",
      ],
      challenges: [
        {
          problem: "Aligning and tuning the wireless energy transfer system",
          solution: "Precise parameter adjustments and extensive simulations in MATLAB/PSIM",
        },
      ],
    },
  },
  {
    id: 2,
    title: "Arduino Based PWM Signal Generator",
    subtitle: "Hardware Project",
    teamSize: 1,
    role: "Hardware Developer",
    stack: ["Arduino IDE", "Microcontrollers", "Electronic Components"],
    shortDesc: "Developed a PWM signal generator using Arduino to generate switching pulses for power electronics applications.",
    fullContent: {
      objectives: [
        "Create an adjustable and reliable source of PWM signals",
        "Ensure compatibility with various power electronics switching circuits",
      ],
      methodology: [
        "Programmed Arduino for adjustable frequency generation",
        "Implemented controlled duty cycle logic via hardware interrupts",
        "Tested the signal output with oscilloscopes",
      ],
      outcomes: [
        "Successfully generated stable PWM signals",
        "Integrated the generator effectively with power electronics circuits",
      ],
      challenges: [
        {
          problem: "Maintaining stable frequency under varying load conditions",
          solution: "Optimized timer configurations in Arduino",
        },
      ],
    },
  },
  {
    id: 3,
    title: "Power Electronics Converter Simulation",
    subtitle: "Simulation Project",
    teamSize: 1,
    role: "Simulation Engineer",
    stack: ["PSIM", "MATLAB Simulink"],
    shortDesc: "Simulated different power electronic converters to analyze voltage regulation, efficiency, and ripple characteristics.",
    fullContent: {
      objectives: [
        "Analyze voltage regulation of different converters",
        "Evaluate efficiency and ripple characteristics",
      ],
      methodology: [
        "Modeled and simulated Buck Converters",
        "Modeled and simulated Boost Converters",
        "Modeled and simulated various Rectifier Circuits",
      ],
      outcomes: [
        "Obtained detailed performance characteristics of the converters",
        "Generated insights to improve converter efficiency",
      ],
      challenges: [
        {
          problem: "Accurately modeling non-ideal components in simulation",
          solution: "Utilized advanced component models available in PSIM and MATLAB",
        },
      ],
    },
  },
];

const Projects = () => {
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
    <section id="projects" ref={sectionRef} className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-16 neon-text reveal">
          Interdisciplinary Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Dialog key={project.id}>
              <DialogTrigger asChild>
                <div
                  className="glass-card-hover p-6 rounded-2xl cursor-pointer space-y-4 reveal"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2 text-primary">
                      <Cpu className="w-5 h-5" />
                      <span className="text-sm font-semibold">{project.subtitle}</span>
                    </div>
                    <ExternalLink className="w-5 h-5 text-muted-foreground" />
                  </div>

                  <h3 className="text-xl font-heading font-bold">{project.title}</h3>
                  <p className="text-sm text-muted-foreground">{project.shortDesc}</p>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-accent" />
                      <span>Team of {project.teamSize}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span key={tech} className="px-2 py-1 bg-primary/10 rounded text-xs">
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 3 && (
                      <span className="px-2 py-1 bg-white/5 rounded text-xs">+{project.stack.length - 3}</span>
                    )}
                  </div>

                  <Button variant="outline" size="sm" className="w-full">
                    Click to View Details
                  </Button>
                </div>
              </DialogTrigger>

              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto glass-card border-white/20">
                <DialogHeader>
                  <DialogTitle className="text-3xl font-heading neon-text">{project.title}</DialogTitle>
                  <p className="text-muted-foreground">{project.subtitle}</p>
                </DialogHeader>

                <div className="space-y-6 mt-4">
                  {/* Role & Stack */}
                  <div className="glass-card p-4 rounded-xl space-y-2">
                    <p className="text-sm">
                      <strong className="text-primary">Role:</strong> {project.role}
                    </p>
                    <p className="text-sm">
                      <strong className="text-secondary">Team Size:</strong> {project.teamSize}
                    </p>
                    <div>
                      <strong className="text-accent text-sm">Tech Stack:</strong>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {project.stack.map((tech) => (
                          <span key={tech} className="px-3 py-1 bg-white/10 rounded-full text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Objectives */}
                  <div>
                    <h4 className="text-xl font-heading font-semibold text-primary mb-3">Objectives</h4>
                    <ul className="space-y-2">
                      {project.fullContent.objectives.map((obj, i) => (
                        <li key={i} className="flex items-start gap-2 text-muted-foreground">
                          <span className="text-accent">•</span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Methodology */}
                  <div>
                    <h4 className="text-xl font-heading font-semibold text-secondary mb-3">Methodology</h4>
                    <ul className="space-y-2">
                      {project.fullContent.methodology.map((method, i) => (
                        <li key={i} className="flex items-start gap-2 text-muted-foreground">
                          <span className="text-accent">→</span>
                          <span>{method}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Outcomes */}
                  <div>
                    <h4 className="text-xl font-heading font-semibold text-accent mb-3">Outcomes</h4>
                    <ul className="space-y-2">
                      {project.fullContent.outcomes.map((outcome, i) => (
                        <li key={i} className="flex items-start gap-2 text-muted-foreground">
                          <span className="text-primary">✓</span>
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Challenges & Solutions */}
                  <div>
                    <h4 className="text-xl font-heading font-semibold text-primary mb-3">
                      Challenges & Solutions
                    </h4>
                    <div className="space-y-4">
                      {project.fullContent.challenges.map((challenge, i) => (
                        <div key={i} className="glass-card p-4 rounded-xl">
                          <p className="text-sm mb-2">
                            <strong className="text-destructive">Challenge:</strong> {challenge.problem}
                          </p>
                          <p className="text-sm">
                            <strong className="text-accent">Solution:</strong> {challenge.solution}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
