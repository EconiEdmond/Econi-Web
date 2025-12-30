import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Lumina Cosmetics",
    category: "Brand Identity",
    description: "Complete brand identity system for a luxury beauty brand",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=1000&fit=crop",
    color: "from-primary/20",
  },
  {
    id: 2,
    title: "Urban Coffee Co.",
    category: "Packaging Design",
    description: "Artisan coffee packaging with hand-crafted illustrations",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&h=600&fit=crop",
    color: "from-secondary/20",
  },
  {
    id: 3,
    title: "Techwave Summit",
    category: "Event Branding",
    description: "Dynamic visual identity for a major tech conference",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=1000&fit=crop",
    color: "from-accent/20",
  },
  {
    id: 4,
    title: "Verde Restaurant",
    category: "Menu & Print Design",
    description: "Elegant menu design and marketing collateral",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=600&fit=crop",
    color: "from-primary/20",
  },
  {
    id: 5,
    title: "Fitness Pro App",
    category: "App UI Design",
    description: "Modern fitness app interface with bold typography",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&h=600&fit=crop",
    color: "from-accent/20",
  },
  {
    id: 6,
    title: "Harmony Records",
    category: "Album Art",
    description: "Vinyl packaging and promotional materials",
    image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=800&h=1000&fit=crop",
    color: "from-secondary/20",
  },
];

export const WorkSection = () => {
  return (
    <section id="work" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16"
        >
          <div>
            <span className="text-primary font-semibold uppercase tracking-widest text-sm">
              Client Work
            </span>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mt-4 tracking-tight">
              FEATURED
              <br />
              <span className="text-gradient">PROJECTS</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-md mt-6 md:mt-0">
            A selection of recent design work across branding, print, 
            and digital design for clients worldwide.
          </p>
        </motion.div>

        {/* Projects Masonry Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group cursor-pointer ${
                index === 0 || index === 5 ? "md:row-span-2" : ""
              }`}
            >
              <div className="relative overflow-hidden rounded-2xl bg-card h-full">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                    index === 0 || index === 5 ? "aspect-[4/5]" : "aspect-[4/3]"
                  }`}
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.color} via-transparent to-transparent opacity-60`} />
                <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1.1 }}
                    className="w-16 h-16 rounded-full bg-primary flex items-center justify-center"
                  >
                    <ArrowUpRight className="w-6 h-6 text-primary-foreground" />
                  </motion.div>
                </div>
                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-foreground/90 to-transparent">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary-foreground text-xs font-medium uppercase tracking-wider mb-3">
                    {project.category}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-background">
                    {project.title}
                  </h3>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-lg font-medium text-primary hover:text-primary/80 transition-colors group"
          >
            View All Projects
            <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};