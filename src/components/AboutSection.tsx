import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const cards = [
  { icon: "🐧", title: "Linux & CLI", desc: "Comfortable navigating the terminal and shell scripting" },
  { icon: "⚙️", title: "C Programming", desc: "Strong foundation in low-level programming concepts" },
  { icon: "🧠", title: "Systems Thinking", desc: "Understanding how hardware and software interact" },
  { icon: "🤖", title: "Automation", desc: "Writing scripts to automate repetitive tasks" },
];

const AboutSection = () => (
  <SectionWrapper id="about">
    <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">My Story</h2>
    <p className="text-muted-foreground max-w-2xl mb-12 leading-relaxed">
      I'm a first-year Information Technology student with a deep curiosity for how things work
      under the hood. From writing my first C program to exploring Linux systems, I've been
      steadily building a strong foundation in computer science fundamentals.
    </p>

    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, i) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className="glass p-6 hover-lift cursor-default"
        >
          <div className="text-3xl mb-4">{card.icon}</div>
          <h3 className="font-semibold text-foreground mb-2">{card.title}</h3>
          <p className="text-sm text-muted-foreground">{card.desc}</p>
        </motion.div>
      ))}
    </div>
  </SectionWrapper>
);

export default AboutSection;
