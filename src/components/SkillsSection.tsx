import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const programming = ["C", "Python", "Bash", "HTML", "CSS", "JavaScript"];
const os = [
  { icon: "🐧", name: "Linux" },
  { icon: "🪟", name: "Windows" },
];
const tools = ["GitHub", "VS Code", "Terminal", "LeetCode", "Replit"];

const Pill = ({ children, delay = 0 }: { children: string; delay?: number }) => (
  <motion.span
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.3 }}
    className="pill"
  >
    {children}
  </motion.span>
);

const SkillsSection = () => (
  <SectionWrapper id="skills">
    <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-12">
      What I Work With Best
    </h2>

    <div className="space-y-10">
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
          Programming
        </h3>
        <div className="flex flex-wrap gap-3">
          {programming.map((s, i) => (
            <Pill key={s} delay={i * 0.05}>{s}</Pill>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
          OS & Systems
        </h3>
        <div className="flex flex-wrap gap-4">
          {os.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass px-6 py-4 flex items-center gap-3 hover-lift"
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="font-medium text-foreground">{item.name}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
          Tools
        </h3>
        <div className="flex flex-wrap gap-3">
          {tools.map((s, i) => (
            <Pill key={s} delay={i * 0.05}>{s}</Pill>
          ))}
        </div>
      </div>
    </div>
  </SectionWrapper>
);

export default SkillsSection;
