import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Dr. Amit Sant",
    role: "HOD, Electrical Department \nPDEU",
    text: "Jenish has demonstrated strong fundamentals in electrical engineering, especially in power systems and emerging energy technologies. His curiosity and ability to connect theory with practical applications make him stand out among his peers. He shows great potential for research and innovation.",
    rating: 5,
  },
  {
    name: "Dr. Pragnesh Bhatt",
    role: "Dean – Academic Affairs \nFaculty – Power System Analysis \nPDEU",
    text: "Jenish has shown keen interest in power system analysis and demonstrates a clear understanding of complex concepts. His ability to apply theoretical knowledge to real-world problems and his inclination towards sustainable energy solutions are highly commendable.",
    rating: 5,
  },
  {
    name: "Dr. Jitendra Jamnani",
    role: "Faculty – Electrical Machines \nPDEU",
    text: "Jenish has a solid understanding of electrical machines and consistently shows dedication towards learning core concepts. His analytical approach and willingness to explore beyond the syllabus reflect his commitment to becoming a skilled engineer.",
    rating: 5,
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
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

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" ref={sectionRef} className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-16 neon-text reveal">
          Testimonials
        </h2>

        <div className="reveal">
          <div className="glass-card p-8 md:p-12 rounded-2xl relative">
            {/* Navigation arrows */}
            <Button
              onClick={prevTestimonial}
              variant="ghost"
              size="icon"
              className="absolute left-2 top-1/2 -translate-y-1/2 glass-card-hover"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <Button
              onClick={nextTestimonial}
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 glass-card-hover"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>

            {/* Testimonial content */}
            <div className="max-w-3xl mx-auto text-center space-y-6">
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${
                      i < Math.floor(currentTestimonial.rating)
                        ? "fill-primary text-primary"
                        : i < currentTestimonial.rating
                        ? "fill-primary/50 text-primary"
                        : "text-muted-foreground"
                    }`}
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-xl md:text-2xl text-muted-foreground italic leading-relaxed">
                "{currentTestimonial.text}"
              </p>

              {/* Author */}
              <div className="pt-6">
                <p className="text-2xl font-heading font-bold text-primary">{currentTestimonial.name}</p>
                <p className="text-muted-foreground">{currentTestimonial.role}</p>
              </div>
            </div>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-primary w-8 shadow-[0_0_10px_hsl(var(--primary-glow))]"
                      : "bg-white/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
