import { motion } from "framer-motion";
import { Palette, PenTool, Layers, Package, Monitor, Camera } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Brand Identity",
    description: "Logo design, color palettes, typography systems, and complete brand guidelines that tell your story.",
    features: ["Logo Design", "Brand Guidelines", "Visual Identity"],
  },
  {
    icon: Package,
    title: "Packaging Design",
    description: "Eye-catching product packaging that stands out on shelves and creates memorable unboxing experiences.",
    features: ["Product Packaging", "Label Design", "Box Design"],
  },
  {
    icon: PenTool,
    title: "Print Design",
    description: "Business cards, brochures, posters, and marketing collateral that make lasting impressions.",
    features: ["Business Cards", "Brochures", "Posters"],
  },
  {
    icon: Layers,
    title: "Marketing Materials",
    description: "Social media graphics, advertisements, and promotional content that drives engagement.",
    features: ["Social Media", "Ads & Banners", "Presentations"],
  },
  {
    icon: Monitor,
    title: "Digital Design",
    description: "Website mockups, app interfaces, and digital experiences that convert visitors into customers.",
    features: ["UI/UX Design", "Web Graphics", "Digital Ads"],
  },
  {
    icon: Camera,
    title: "Art Direction",
    description: "Creative direction for photoshoots, campaigns, and visual storytelling that captivates audiences.",
    features: ["Photo Styling", "Campaign Art", "Visual Strategy"],
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-primary font-semibold uppercase tracking-widest text-sm">
            What I Do
          </span>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mt-4 mb-6 tracking-tight">
            DESIGN <span className="text-gradient">SERVICES</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl">
            Comprehensive graphic design solutions to elevate your brand 
            and create visual experiences that resonate with your audience.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-card rounded-3xl p-8 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="w-8 h-8 text-primary" />
              </div>

              {/* Content */}
              <h3 className="font-display text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6">
                {service.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary/20 rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-4">Need something custom?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 font-display text-xl text-primary hover:text-primary/80 transition-colors"
          >
            Let's discuss your project →
          </a>
        </motion.div>
      </div>
    </section>
  );
};