import { useEffect, useRef } from "react";
import { GraduationCap, Code, Database, Award, Heart } from "lucide-react";

const Resume = () => {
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
    <section id="resume" ref={sectionRef} className="py-20 px-4 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-16 neon-text reveal">
          Resume / CV
        </h2>

        {/* Education */}
        <div className="mb-16 reveal">
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="w-8 h-8 text-primary" />
            <h3 className="text-3xl font-heading font-semibold">Education</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card-hover p-6 rounded-2xl space-y-2">
              <h4 className="text-xl font-heading font-bold text-primary">B.Tech Computer Science Engineering</h4>
              <p className="text-muted-foreground">PDEU Gandhinagar</p>
              <p className="text-2xl font-bold text-accent">CGPA: 9.05</p>
            </div>
            <div className="glass-card-hover p-6 rounded-2xl space-y-2">
              <h4 className="text-xl font-heading font-bold text-primary">Class 12 (2023)</h4>
              <p className="text-muted-foreground">Shree Swaminarayan International School</p>
              <p className="text-2xl font-bold text-accent">96%ile</p>
            </div>
            <div className="glass-card-hover p-6 rounded-2xl space-y-2">
              <h4 className="text-xl font-heading font-bold text-secondary">Class 10 (2021)</h4>
              <p className="text-muted-foreground">Shree Swaminarayan International School</p>
              <p className="text-2xl font-bold text-accent">93%ile</p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-16 reveal">
          <div className="flex items-center gap-3 mb-8">
            <Code className="w-8 h-8 text-secondary" />
            <h3 className="text-3xl font-heading font-semibold">Technical Skills</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card p-6 rounded-2xl space-y-3">
              <h4 className="font-heading font-semibold text-lg text-primary">Programming</h4>
              <div className="flex flex-wrap gap-2">
                {["C", "C++", "Python", "Basic Embedded C"].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-primary/20 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="glass-card p-6 rounded-2xl space-y-3">
              <h4 className="font-heading font-semibold text-lg text-secondary">Electronics & Hardware</h4>
              <div className="flex flex-wrap gap-2">
                {["Arduino","ESP32","Sensors (Ultrasonic, IR)", "Circuit Design"].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-secondary/20 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="glass-card p-6 rounded-2xl space-y-3">
              <h4 className="font-heading font-semibold text-lg text-accent">Core Electrical</h4>
              <div className="flex flex-wrap gap-2">
                {["Electrical Machines","Power Systems (Basic)","Power Electronics","Analog & Digital Electronics"].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-accent/20 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Hobbies */}
        <div className="reveal">
          <div className="flex items-center gap-3 mb-8">
            <Heart className="w-8 h-8 text-accent" />
            <h3 className="text-3xl font-heading font-semibold">Hobbies & Interests</h3>
          </div>
          <div className="glass-card p-8 rounded-2xl">
            <div className="flex flex-wrap gap-4 justify-center">
              {["Power System Analysis",
"Renewable Energy & Solar Systems",
"Smart Grid & Energy Management",
"Electrical System Design",
"IoT in Energy Systems"].map(
                (hobby) => (
                  <div
                    key={hobby}
                    className="glass-card-hover px-6 py-3 rounded-full text-center font-medium"
                  >
                    {hobby}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
