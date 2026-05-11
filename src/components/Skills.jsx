import { motion } from "framer-motion";

function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Bootstrap",
    "UI Design",
    "Responsive Design",
    "Framer Motion",
    "Branding",
    "GitHub",
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container text-center">
        <motion.p
          className="small-label"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          TOOLKIT
        </motion.p>

        <motion.h2
          className="big-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          Skills & expertise
        </motion.h2>

        <motion.div
          className="skills-wrapper"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
        >
          {skills.map((skill, index) => (
            <motion.span
              className="skill-pill"
              key={index}
              variants={{
                hidden: {
                  opacity: 0,
                  y: 40,
                  scale: 0.8,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                },
              }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
              }}
              whileHover={{
                scale: 1.12,
                y: -8,
              }}
              whileTap={{
                scale: 0.95,
              }}
            >
              {skill}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;