import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const milestones = [
  { title: "Started Programming", desc: "Wrote my first lines of code and fell in love with logic.", current: false },
  { title: "Learned C Basics", desc: "Built a strong foundation with pointers, arrays, and structs.", current: false },
  { title: "Built First Project", desc: "Created a student management system from scratch.", current: false },
  { title: "Learning Python", desc: "Currently exploring Python for automation and scripting.", current: true },
  { title: "Preparing for Internships", desc: "Sharpening skills and building portfolio for opportunities.", current: false },
];

const JourneySection = () => (
  <SectionWrapper id="journey">
    <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-12">The Journey</h2>

    <div className="relative max-w-2xl mx-auto">
      {/* Vertical line */}
      <div className="absolute left-[9px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/60 via-primary/30 to-transparent" />

      <div className="space-y-12">
        {milestones.map((m, i) => (
          <motion.div
            key={m.title}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="relative pl-10 md:pl-0"
          >
            {/* Dot */}
            <div
              className={`absolute left-0 md:left-1/2 md:-translate-x-1/2 top-1 ${
                m.current ? "timeline-dot-current" : "timeline-dot"
              }`}
            />

            <div className={`md:w-5/12 ${i % 2 === 0 ? "md:mr-auto md:pr-8 md:text-right" : "md:ml-auto md:pl-8"}`}>
              <h3 className="font-semibold text-foreground mb-1">
                {m.title}
                {m.current && (
                  <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary font-medium">
                    Current
                  </span>
                )}
              </h3>
              <p className="text-sm text-muted-foreground">{m.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </SectionWrapper>
);

export default JourneySection;
