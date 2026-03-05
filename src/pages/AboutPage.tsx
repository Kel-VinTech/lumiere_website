import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";
import designerPortrait from "@/assets/designer-portrait.webp";
import heroImage from "@/assets/hero-interior.webp";

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "200+", label: "Projects Completed" },
  { value: "50+", label: "Design Awards" },
  { value: "100%", label: "Client Satisfaction" },
];

const team = [
  { name: "Sarah Mitchell", role: "Founder & Lead Designer", image: designerPortrait },
];

const values = [
  { title: "Timeless Design", description: "We create spaces that transcend trends, standing the test of time with their beauty and functionality." },
  { title: "Client-Centric", description: "Your vision is our north star. We listen deeply and craft solutions that reflect your unique story." },
  { title: "Sustainable Luxury", description: "We source responsibly, choosing materials and partners that respect both quality and the environment." },
  { title: "Attention to Detail", description: "From the curve of a handle to the fall of light, every element is considered and curated with precision." },
];

const AboutPage = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Page Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="Studio" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/85" />
        </div>
        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-gold uppercase tracking-[0.3em] text-sm font-medium mb-4"
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-foreground"
          >
            About Lumière
          </motion.h1>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 lg:py-32" ref={ref}>
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src={designerPortrait}
                alt="Sarah Mitchell, Lead Designer"
                className="w-full max-w-md mx-auto lg:mx-0 shadow-elegant"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/20 -z-10" />
              <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-gold/30 -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-gold uppercase tracking-[0.3em] text-sm font-medium mb-4">
                Who We Are
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-6">
                Crafting Timeless
                <br />
                <span className="text-taupe-dark">Interior Experiences</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Founded in 2009, Lumière Interiors has been at the forefront of
                luxury residential and commercial design. Our philosophy centers
                on creating spaces that transcend trends—environments that feel
                both current and timeless.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-10">
                Led by award-winning designer Sarah Mitchell, our team brings
                together architects, artisans, and visionaries who share a
                passion for exceptional design. We believe that great spaces
                aren't just seen—they're felt.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="text-center lg:text-left"
                  >
                    <p className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-1">
                      {stat.value}
                    </p>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32 bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="text-gold uppercase tracking-[0.3em] text-sm font-medium mb-4">Our Philosophy</p>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-foreground">
              What Drives Us
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="p-8 bg-card border border-border"
              >
                <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <Footer />
    </div>
  );
};

export default AboutPage;
