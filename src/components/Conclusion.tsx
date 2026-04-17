import { useEffect, useRef } from "react";
import { TrendingUp, AlertTriangle, Target, Shield } from "lucide-react";

const swotAnalysis = {
  strengths: [
    "Strong simulation skills using MATLAB and PSIM",
    "Hands-on hardware experience with Arduino and microcontrollers",
    "Solid academic foundation in Power Systems and Power Electronics",
    "Proven teamwork and collaborative problem-solving abilities",
    "Passion for renewable energy and sustainable technologies",
  ],
  weaknesses: [
    "Desire for perfection can sometimes slow down initial prototyping",
    "Seeking more hands-on industry exposure and internships",
    "Limited experience with large-scale grid implementations",
  ],
  opportunities: [
    "Explosive growth in the renewable energy sector",
    "Advancements in smart grid and wireless power transfer technologies",
    "Rising demand for electric vehicle (EV) charging infrastructure",
    "Opportunities for technical research and publications",
  ],
  threats: [
    "Rapidly evolving energy policies and technologies",
    "Intense competition in the core engineering job market",
    "Risk of skills obsolescence without continuous adaptation to new standards",
  ],
};

const Conclusion = () => {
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
    <section id="conclusion" ref={sectionRef} className="py-20 px-4 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-16 neon-text reveal">
          Conclusion & SWOT Analysis
        </h2>

        {/* Summary */}
        <div className="glass-card p-8 md:p-12 rounded-2xl mb-16 reveal">
          <h3 className="text-3xl font-heading font-semibold text-center mb-8 text-primary">
            Reflection & Growth
          </h3>
          <div className="space-y-6 text-muted-foreground max-w-4xl mx-auto">
            <p className="text-lg leading-relaxed">
              My journey as a B.Tech Electrical Engineering undergraduate at Pandit Deendayal Energy University has been
              marked by a deep fascination with how power shapes our modern world. From learning the fundamentals of circuits
              to simulating complex power networks, my understanding of electrical systems has grown significantly.
            </p>
            <p className="text-lg leading-relaxed">
              Through hands-on projects like designing a hybrid renewable energy corridor and building Arduino-based PWM generators,
              I've learned that impactful engineering requires not just theoretical knowledge but also practical implementation,
              collaboration, and a keen focus on efficiency.
            </p>
            <p className="text-lg leading-relaxed">
              My academic endeavors have reinforced my belief that engineering should focus on sustainability. Whether it's
              optimizing power electronics or exploring wireless energy transfer, my goal remains constant: <span className="text-primary font-semibold">use electrical engineering to create a sustainable and cleaner future</span>.
            </p>
            <p className="text-lg leading-relaxed font-semibold text-foreground">
              I am excited to take on the next big challenges in my career, focusing on renewable energy integration and
              power system innovation, ready to contribute to the global transition towards reliable and green energy networks.
            </p>
          </div>
        </div>

        {/* SWOT Analysis */}
        <div className="reveal">
          <h3 className="text-3xl font-heading font-semibold text-center mb-12 text-secondary">
            SWOT Analysis
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Strengths */}
            <div className="glass-card-hover p-8 rounded-2xl space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-8 h-8 text-primary" />
                <h4 className="text-2xl font-heading font-bold text-primary">Strengths</h4>
              </div>
              <ul className="space-y-2">
                {swotAnalysis.strengths.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-primary">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Weaknesses */}
            <div className="glass-card-hover p-8 rounded-2xl space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-8 h-8 text-secondary" />
                <h4 className="text-2xl font-heading font-bold text-secondary">Weaknesses</h4>
              </div>
              <ul className="space-y-2">
                {swotAnalysis.weaknesses.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-secondary">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Opportunities */}
            <div className="glass-card-hover p-8 rounded-2xl space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-8 h-8 text-accent" />
                <h4 className="text-2xl font-heading font-bold text-accent">Opportunities</h4>
              </div>
              <ul className="space-y-2">
                {swotAnalysis.opportunities.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-accent">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Threats */}
            <div className="glass-card-hover p-8 rounded-2xl space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-8 h-8 text-destructive" />
                <h4 className="text-2xl font-heading font-bold text-destructive">Threats</h4>
              </div>
              <ul className="space-y-2">
                {swotAnalysis.threats.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-destructive">⚠</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Conclusion;
