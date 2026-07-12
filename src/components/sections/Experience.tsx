import { motion } from "framer-motion";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import TimelineItem from "../ui/TimelineItem";

import { experiences } from "../../data/experience";

const Experience = () => {
  return (
    <section
      id="experience"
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
            subtitle="Experience"
            title="Professional Journey"
          />

          <div className="space-y-12">
            {experiences.map((experience) => (
              <TimelineItem
                key={experience.company}
                {...experience}
              />
            ))}
          </div>
        </motion.div>

      </Container>
    </section>
  );
};

export default Experience;