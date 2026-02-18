import { useState } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder
    console.log("Form submitted:", form);
  };

  return (
    <SectionWrapper id="contact">
      <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-12">Get In Touch</h2>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass p-8 space-y-5"
        >
          <div>
            <label className="block text-sm text-muted-foreground mb-2">Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-secondary/40 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus-glow transition-all"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-2">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-secondary/40 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus-glow transition-all"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-2">Message</label>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={4}
              className="w-full bg-secondary/40 border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus-glow transition-all resize-none"
              placeholder="What's on your mind?"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-hero text-primary-foreground font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 cursor-pointer"
          >
            Send Message
          </button>
        </motion.form>

        {/* Terminal card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass p-8 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-destructive/80" />
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "hsl(45 93% 47% / 0.8)" }} />
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "hsl(142 71% 45% / 0.8)" }} />
            </div>
            <div className="font-mono text-sm space-y-2 text-muted-foreground">
              <p>
                <span className="text-primary">suraj@portfolio</span>
                <span className="text-foreground">:</span>
                <span className="text-glow-cyan">~/contact</span>
                <span className="text-foreground">$ </span>
                <span className="text-foreground">cat info.txt</span>
              </p>
              <p className="text-foreground/70 mt-4">
                📧 suraj@example.com
              </p>
              <p className="text-foreground/70">📍 India</p>
              <p className="text-foreground/70">🎓 BTech IT — 1st Year</p>
              <p className="mt-4">
                <span className="text-primary">suraj@portfolio</span>
                <span className="text-foreground">:</span>
                <span className="text-glow-cyan">~/contact</span>
                <span className="text-foreground">$ </span>
                <span className="animate-pulse text-foreground">▊</span>
              </p>
            </div>
          </div>

          <div className="flex gap-4 mt-8">
            {["GitHub", "LinkedIn", "Twitter"].map((s) => (
              <a
                key={s}
                href="#"
                className="pill text-xs cursor-pointer"
              >
                {s}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;
