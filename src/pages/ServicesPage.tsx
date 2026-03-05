import { motion } from "framer-motion";
import { Home, Building2, Palette, Lightbulb, Ruler, Armchair, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-interior.webp";

const services = [
  {
    icon: Home,
    title: "Residential Design",
    description:
      "Transform your home into a personalized sanctuary that reflects your lifestyle and aspirations. We work closely with you to understand how you live, what inspires you, and what brings you comfort.",
    features: ["Full home redesign", "Single room makeover", "New build consultation", "Staging & styling"],
  },
  {
    icon: Building2,
    title: "Commercial Spaces",
    description:
      "Create inspiring work environments that boost productivity and embody your brand identity. From boutique offices to large corporate headquarters, we design spaces that work.",
    features: ["Office design", "Retail interiors", "Hospitality spaces", "Brand-aligned environments"],
  },
  {
    icon: Palette,
    title: "Color Consultation",
    description:
      "Expert guidance on color palettes that evoke the perfect mood and atmosphere for any space. Color transforms everything—we help you get it right.",
    features: ["Whole-home palettes", "Accent strategies", "Material pairing", "Mood boarding"],
  },
  {
    icon: Lightbulb,
    title: "Lighting Design",
    description:
      "Curated lighting solutions that enhance ambiance and highlight architectural features. Great lighting is the secret ingredient to any beautiful space.",
    features: ["Layered lighting plans", "Natural light optimization", "Smart home integration", "Fixture selection"],
  },
  {
    icon: Ruler,
    title: "Space Planning",
    description:
      "Optimize your layout for flow, function, and visual harmony in every room. We analyze how you use your space and find opportunities you never knew existed.",
    features: ["Floor plan optimization", "Traffic flow analysis", "Furniture layout", "Storage solutions"],
  },
  {
    icon: Armchair,
    title: "Furniture Selection",
    description:
      "Handpicked furnishings that combine comfort, quality, and timeless style. We source from trusted makers worldwide to find pieces you'll love for years.",
    features: ["Custom furniture", "Vintage sourcing", "Upholstery selection", "Art curation"],
  },
];

const process = [
  { step: "01", title: "Discovery", description: "We learn about your style, needs, and vision through an in-depth consultation." },
  { step: "02", title: "Concept", description: "We develop mood boards, floor plans, and design concepts for your approval." },
  { step: "03", title: "Design", description: "Detailed specifications, material selections, and 3D visualizations bring the plan to life." },
  { step: "04", title: "Execution", description: "We manage every detail of the installation, ensuring a flawless result." },
];

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Page Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="Interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/85" />
        </div>
        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-gold uppercase tracking-[0.3em] text-sm font-medium mb-4"
          >
            What We Offer
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-foreground mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            From concept to completion, we offer comprehensive design services tailored to bring your vision to life.
          </motion.p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                  index % 2 === 1 ? "lg:direction-rtl" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-14 h-14 flex items-center justify-center bg-secondary mb-6">
                    <service.icon className="w-6 h-6 text-gold" />
                  </div>
                  <h3 className="font-serif text-3xl font-medium text-foreground mb-4">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="grid grid-cols-2 gap-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`bg-secondary/50 aspect-square flex items-center justify-center ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <service.icon className="w-24 h-24 text-gold/20" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 lg:py-32 bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="text-gold uppercase tracking-[0.3em] text-sm font-medium mb-4">How We Work</p>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-foreground">
              Our Process
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="text-center"
              >
                <p className="font-serif text-5xl font-medium text-gold/30 mb-4">{step.step}</p>
                <h3 className="font-serif text-xl font-medium text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10">
              Let's discuss your project and discover how we can bring your vision to life.
            </p>
            <Button asChild size="lg" className="text-base px-8">
              <Link to="/contact">
                Get In Touch <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
