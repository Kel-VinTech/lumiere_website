import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-interior.webp";
import projectBedroom from "@/assets/project-bedroom.webp";
import projectKitchen from "@/assets/project-kitchen.webp";
import projectLiving from "@/assets/project-living.webp";
import projectBathroom from "@/assets/project-bathroom.webp";
import projectKitchen2 from "@/assets/project-kitchen-2.webp";
import projectLiving2 from "@/assets/project-living-2.webp";

const categories = ["All", "Residential", "Kitchen", "Bedroom", "Bathroom"];

const projects = [
  {
    image: projectLiving,
    title: "Modern Penthouse",
    category: "Residential",
    location: "Manhattan, NY",
    year: "2024",
  },
  {
    image: projectKitchen,
    title: "Chef's Kitchen",
    category: "Kitchen",
    location: "Beverly Hills, CA",
    year: "2024",
  },
  {
    image: projectBedroom,
    title: "Serene Retreat",
    category: "Bedroom",
    location: "The Hamptons, NY",
    year: "2023",
  },
  {
    image: projectBathroom,
    title: "Spa Sanctuary",
    category: "Bathroom",
    location: "Miami Beach, FL",
    year: "2023",
  },
  {
    image: projectLiving2,
    title: "Coastal Living",
    category: "Residential",
    location: "Malibu, CA",
    year: "2023",
  },
  {
    image: projectKitchen2,
    title: "Minimalist Kitchen",
    category: "Kitchen",
    location: "San Francisco, CA",
    year: "2022",
  },
];

const PortfolioPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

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
            Our Work
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-foreground mb-6"
          >
            Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Explore our award-winning designs that showcase our commitment to excellence.
          </motion.p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 text-sm font-medium tracking-wide transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-foreground text-background"
                    : "border border-border text-muted-foreground hover:border-gold hover:text-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title + project.location}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.05 * index }}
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
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-gold-light text-xs uppercase tracking-widest mb-1">
                        {project.category} · {project.year}
                      </p>
                      <h3 className="font-serif text-xl font-medium text-primary-foreground mb-1">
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
                      className="w-10 h-10 flex items-center justify-center bg-gold text-charcoal"
                    >
                      <ArrowUpRight size={18} />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PortfolioPage;
