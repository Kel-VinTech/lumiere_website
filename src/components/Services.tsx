import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Home, Building2, Palette, Lightbulb, Ruler, Armchair } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Residential Design",
    description:
      "Transform your home into a personalized sanctuary that reflects your lifestyle and aspirations.",
  },
  {
    icon: Building2,
    title: "Commercial Spaces",
    description:
      "Create inspiring work environments that boost productivity and embody your brand identity.",
  },
  {
    icon: Palette,
    title: "Color Consultation",
    description:
      "Expert guidance on color palettes that evoke the perfect mood and atmosphere for any space.",
  },
  {
    icon: Lightbulb,
    title: "Lighting Design",
    description:
      "Curated lighting solutions that enhance ambiance and highlight architectural features.",
  },
  {
    icon: Ruler,
    title: "Space Planning",
    description:
      "Optimize your layout for flow, function, and visual harmony in every room.",
  },
  {
    icon: Armchair,
    title: "Furniture Selection",
    description:
      "Handpicked furnishings that combine comfort, quality, and timeless style.",
  },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 lg:py-32" ref={ref}>
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-gold uppercase tracking-[0.3em] text-sm font-medium mb-4">
            What We Offer
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-6">
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg">
            From concept to completion, we offer comprehensive design services 
            tailored to bring your vision to life.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="group p-8 bg-card border border-border hover:border-gold/30 transition-all duration-500 hover:shadow-elegant"
            >
              <div className="w-14 h-14 flex items-center justify-center bg-secondary mb-6 group-hover:bg-gold/10 transition-colors duration-300">
                <service.icon className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
