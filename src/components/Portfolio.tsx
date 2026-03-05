import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import projectBedroom from "@/assets/project-bedroom.webp";
import projectKitchen from "@/assets/project-kitchen.webp";
import projectLiving from "@/assets/project-living.webp";
import projectBathroom from "@/assets/project-bathroom.webp";

const projects = [
  {
    image: projectLiving,
    title: "Modern Penthouse",
    category: "Residential",
    location: "Manhattan, NY",
  },
  {
    image: projectKitchen,
    title: "Chef's Kitchen",
    category: "Kitchen Design",
    location: "Beverly Hills, CA",
  },
  {
    image: projectBedroom,
    title: "Serene Retreat",
    category: "Bedroom Suite",
    location: "The Hamptons, NY",
  },
  {
    image: projectBathroom,
    title: "Spa Sanctuary",
    category: "Bathroom Design",
    location: "Miami Beach, FL",
  },
];

const Portfolio = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="portfolio" className="py-24 lg:py-32 bg-secondary/30" ref={ref}>
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-gold uppercase tracking-[0.3em] text-sm font-medium mb-4">
            Our Work
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-6">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore our portfolio of award-winning designs that showcase our 
            commitment to excellence and attention to detail.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group relative overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-gold-light text-sm uppercase tracking-widest mb-2">
                      {project.category}
                    </p>
                    <h3 className="font-serif text-2xl md:text-3xl font-medium text-primary-foreground mb-1">
                      {project.title}
                    </h3>
                    <p className="text-primary-foreground/70 text-sm">
                      {project.location}
                    </p>
                  </div>
                  <motion.div
                    animate={{
                      x: hoveredIndex === index ? 0 : 20,
                      opacity: hoveredIndex === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="w-12 h-12 flex items-center justify-center bg-gold text-charcoal"
                  >
                    <ArrowUpRight size={20} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-foreground font-medium hover:text-gold transition-colors group"
          >
            View All Projects
            <ArrowUpRight
              size={18}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
