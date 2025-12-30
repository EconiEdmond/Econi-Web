import { motion } from "framer-motion";
import { Award, Users, Clock, Star } from "lucide-react";

const stats = [
  { icon: Award, value: "25+", label: "Design Awards" },
  { icon: Users, value: "50+", label: "Happy Clients" },
  { icon: Clock, value: "8+", label: "Years Experience" },
  { icon: Star, value: "150+", label: "Projects Completed" },
];

const skills = [
  "Brand Strategy",
  "Logo Design",
  "Typography",
  "Print Design",
  "Packaging",
  "Illustration",
  "Photo Editing",
  "Motion Graphics",
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=750&fit=crop"
                  alt="Creative workspace"
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>

              {/* Floating Experience Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-8 -right-8 bg-card rounded-2xl p-6 shadow-2xl border border-border"
              >
                <p className="font-display text-5xl font-bold text-gradient">8+</p>
                <p className="text-muted-foreground text-sm mt-1">Years Crafting</p>
                <p className="text-foreground font-medium">Visual Excellence</p>
              </motion.div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -left-6 w-32 h-32 border-4 border-primary/30 rounded-3xl -z-10" />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/10 rounded-full blur-2xl -z-10" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-semibold uppercase tracking-widest text-sm">
              About Me
            </span>
            <h2 className="font-display text-5xl md:text-6xl font-bold mt-4 mb-6 tracking-tight">
              PASSIONATE
              <br />
              <span className="text-gradient">DESIGNER</span>
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg">
              <p>
                I'm a graphic designer with over 8 years of experience creating 
                compelling visual identities and design solutions for brands 
                across various industries.
              </p>
              <p>
                My approach combines strategic thinking with creative excellence, 
                ensuring every design not only looks stunning but also achieves 
                your business objectives. From startups to established brands, 
                I've helped businesses stand out in crowded markets.
              </p>
            </div>

            {/* Skills */}
            <div className="mt-8">
              <h3 className="font-display text-lg font-bold mb-4">Core Skills</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 pt-10 border-t border-border">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="text-center"
                >
                  <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="font-display text-2xl font-bold">{stat.value}</p>
                  <p className="text-muted-foreground text-xs">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};