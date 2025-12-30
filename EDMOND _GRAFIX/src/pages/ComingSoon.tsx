import { motion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import edmondPhoto from "@/assets/edmond-photo.jpg";
const ComingSoon = () => {
  const {
    toast
  } = useToast();
  const [email, setEmail] = useState("");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "You're on the list!",
        description: "We'll notify you when we launch."
      });
      setEmail("");
    }
  };
  return <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div animate={{
        x: [0, 100, 0],
        y: [0, -50, 0],
        scale: [1, 1.2, 1]
      }} transition={{
        duration: 20,
        repeat: Infinity,
        ease: "easeInOut"
      }} className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-gradient-to-br from-primary/30 via-primary/10 to-transparent rounded-full blur-3xl" />
        <motion.div animate={{
        x: [0, -80, 0],
        y: [0, 80, 0],
        scale: [1, 1.3, 1]
      }} transition={{
        duration: 25,
        repeat: Infinity,
        ease: "easeInOut"
      }} className="absolute top-1/4 -right-40 w-[500px] h-[500px] bg-gradient-to-bl from-accent/25 via-secondary/15 to-transparent rounded-full blur-3xl" />
        <motion.div animate={{
        x: [0, 60, 0],
        y: [0, -60, 0]
      }} transition={{
        duration: 15,
        repeat: Infinity,
        ease: "easeInOut"
      }} className="absolute -bottom-20 left-1/3 w-[400px] h-[400px] bg-gradient-to-t from-primary/20 via-accent/10 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--foreground)/0.02)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--foreground)/0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => <motion.div key={i} initial={{
        opacity: 0,
        y: 100
      }} animate={{
        opacity: [0.3, 0.6, 0.3],
        y: [-20, -100, -20],
        x: [0, Math.random() * 40 - 20, 0]
      }} transition={{
        duration: 8 + i * 2,
        repeat: Infinity,
        delay: i * 1.5
      }} className="absolute w-2 h-2 bg-primary/40 rounded-full" style={{
        left: `${15 + i * 15}%`,
        bottom: `${10 + i * 5}%`
      }} />)}
      </div>

      <div className="container mx-auto px-6 relative z-10 min-h-screen flex flex-col justify-center py-20">
        <div className="max-w-5xl mx-auto">
          {/* Logo with Glow */}
          <motion.div initial={{
          opacity: 0,
          y: -30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          ease: "easeOut"
        }} className="flex items-center justify-center gap-3 mb-16 text-center">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
              <Sparkles className="w-8 h-8 text-primary relative" />
            </div>
            <span className="font-display text-3xl md:text-4xl font-bold tracking-wide">
              EDMOND GRAFIX
            </span>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Side - Text Content */}
            <div className="order-2 lg:order-1 text-center lg:text-left">
              <motion.div initial={{
              opacity: 0,
              x: -50
            }} animate={{
              opacity: 1,
              x: 0
            }} transition={{
              delay: 0.2,
              duration: 0.8
            }}>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  Under Construction
                </span>
              </motion.div>

              <motion.h1 initial={{
              opacity: 0,
              y: 40
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.3,
              duration: 0.8
            }} className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tight mb-8">
                COMING
                <br />
                <span className="text-gradient bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-gradient">
                  SOON
                </span>
              </motion.h1>

              <motion.p initial={{
              opacity: 0,
              y: 30
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.5,
              duration: 0.7
            }} className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">I am passionate about creating stunning visuals for companies, businesses, organizations, and community initiatives that tell powerful stories and leave a lasting impact.
Thank you for visiting Edmond Grafix. Our website is currently under development. In the meantime, you can still get in touch with us, and we will be happy to serve you with excellence.</motion.p>

              {/* Get in Touch Button */}
              <motion.a href="https://wa.me/256778796711" target="_blank" rel="noopener noreferrer" initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.6
            }} className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold rounded-full shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all duration-300 hover:scale-105">
                <MessageCircle className="w-5 h-5" />
                Get in Touch
              </motion.a>
            </div>

            {/* Right Side - Photo */}
            <motion.div initial={{
            opacity: 0,
            scale: 0.9,
            x: 50
          }} animate={{
            opacity: 1,
            scale: 1,
            x: 0
          }} transition={{
            delay: 0.4,
            duration: 0.8
          }} className="order-1 lg:order-2 flex justify-center">
              <div className="relative">
                {/* Decorative Elements */}
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent rounded-3xl blur-2xl" />
                <div className="absolute -top-6 -right-6 w-24 h-24 border-2 border-primary/30 rounded-2xl rotate-12" />
                <div className="absolute -bottom-8 -left-8 w-32 h-32 border-2 border-accent/20 rounded-full" />
                
                {/* Main Image Container */}
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/20 rounded-3xl transform rotate-3" />
                  <img src={edmondPhoto} alt="Edmond Grafix - Creative Designer" className="relative w-72 md:w-80 lg:w-96 aspect-[3/4] object-cover rounded-3xl shadow-2xl shadow-primary/10 border-2 border-border/20" />
                  
                  {/* Floating Badge */}
                  <motion.div initial={{
                  opacity: 0,
                  scale: 0
                }} animate={{
                  opacity: 1,
                  scale: 1
                }} transition={{
                  delay: 1.2,
                  type: "spring"
                }} className="absolute -bottom-4 -right-4 bg-card/90 backdrop-blur-md border border-border/50 rounded-2xl px-5 py-3 shadow-xl">
                    <p className="text-xs text-muted-foreground">Launching</p>
                    <p className="font-display font-bold text-lg text-primary">2026</p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 left-0 right-0 text-center">
        <motion.p initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        delay: 1.5
      }} className="text-muted-foreground/60 text-sm">
          © {new Date().getFullYear()} Edmond Grafix. All rights reserved.
        </motion.p>
      </div>
    </div>;
};
export default ComingSoon;