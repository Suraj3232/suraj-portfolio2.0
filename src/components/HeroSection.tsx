import { motion } from "framer-motion";

const HeroSection = () => (
  <section id="home" className="min-h-screen flex items-center px-6 pt-20">
    <div className="container mx-auto max-w-6xl grid md:grid-cols-2 gap-12 items-center">
      {/* Left */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="text-primary font-medium mb-2">Hi, I'm</p>
        <h1 className="text-5xl md:text-7xl font-bold mb-2">
          <span className="text-gradient">Suraj</span>
        </h1>
        <h2 className="text-xl md:text-2xl text-muted-foreground font-medium mb-6">
          Information Technology Student
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-8 max-w-lg">
          A passionate first-year BTech student exploring the world of programming,
          systems, and automation. Building projects, learning every day, and
          embracing the journey of becoming a developer.
        </p>

        <div className="flex flex-wrap gap-4 mb-10">
          <a
            href="#projects"
            className="px-6 py-3 rounded-lg bg-gradient-hero text-primary-foreground font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 cursor-pointer"
          >
            Explore My Work
          </a>
          <a
            href="#journey"
            className="px-6 py-3 rounded-lg border border-border text-foreground font-semibold transition-all duration-300 hover:border-primary/50 hover:bg-secondary/30 cursor-pointer"
          >
            My Journey
          </a>
        </div>

        <div className="flex gap-8">
          {[
            { value: "3+", label: "Projects" },
            { value: "1st Year", label: "BTech" },
            { value: "∞", label: "Curiosity" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-bold text-gradient">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Right */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="flex justify-center relative"
      >
        <div className="relative animate-float">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-primary/30 glow-blue-strong">
            <img
              src="/suraj.jpg"
              alt="Suraj profile"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Double glow ring */}
          <div className="absolute inset-0 rounded-full border border-primary/10 scale-110" />

          {/* Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, type: "spring" }}
            className="absolute -bottom-2 right-4 glass px-4 py-2 rounded-full text-sm font-medium text-primary border border-primary/30"
          >
            🐍 Learning: Python
          </motion.div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
