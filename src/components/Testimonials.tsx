import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "Lumière Interiors transformed our house into a home that feels both luxurious and deeply personal. Their attention to detail is unmatched.",
    author: "Victoria Reynolds",
    role: "Homeowner, Manhattan Penthouse",
  },
  {
    quote:
      "Working with Sarah and her team was an absolute dream. They understood our vision immediately and exceeded every expectation.",
    author: "Michael Chen",
    role: "CEO, Chen Enterprises",
  },
  {
    quote:
      "The team's ability to balance aesthetics with functionality is remarkable. Our new office space has completely transformed how we work.",
    author: "Amanda Foster",
    role: "Creative Director, Foster & Co",
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section id="testimonials" className="py-24 lg:py-32" ref={ref}>
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <p className="text-gold uppercase tracking-[0.3em] text-sm font-medium mb-4">
            Testimonials
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-16">
            What Our Clients Say
          </h2>

          {/* Testimonial Carousel */}
          <div className="relative">
            <Quote className="w-16 h-16 text-gold/20 mx-auto mb-8" />

            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="min-h-[200px] flex flex-col items-center justify-center"
            >
              <blockquote className="font-serif text-2xl md:text-3xl font-normal text-foreground leading-relaxed mb-8 italic">
                "{testimonials[currentIndex].quote}"
              </blockquote>
              <div>
                <p className="font-medium text-foreground text-lg">
                  {testimonials[currentIndex].author}
                </p>
                <p className="text-muted-foreground">
                  {testimonials[currentIndex].role}
                </p>
              </div>
            </motion.div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-6 mt-12">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 flex items-center justify-center border border-border hover:border-gold hover:text-gold transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Dots */}
              <div className="flex gap-3">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "bg-gold w-8"
                        : "bg-border hover:bg-gold/50"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="w-12 h-12 flex items-center justify-center border border-border hover:border-gold hover:text-gold transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
