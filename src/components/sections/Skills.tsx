import { motion } from "framer-motion";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import SkillCard from "../ui/SkillCard";

import { skillCategories } from "../../data/skills";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-28"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SectionHeading
            subtitle="Skills"
            title="Tech Stack"
          />

          <div className="grid gap-8 md:grid-cols-2">
            {skillCategories.map((category) => (
              <SkillCard
                key={category.title}
                title={category.title}
                skills={category.skills}
              />
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Skills;