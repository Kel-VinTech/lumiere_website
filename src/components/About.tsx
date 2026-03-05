import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import designerPortrait from "@/assets/designer-portrait.webp";

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "200+", label: "Projects Completed" },
  { value: "50+", label: "Design Awards" },
  { value: "100%", label: "Client Satisfaction" },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 lg:py-32 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <img
                src={designerPortrait}
                alt="Lead Designer"
                className="w-full max-w-md mx-auto lg:mx-0 shadow-elegant"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/20 -z-10" />
              <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-gold/30 -z-10" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-gold uppercase tracking-[0.3em] text-sm font-medium mb-4">
              About Us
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
  );
};

export default About;
