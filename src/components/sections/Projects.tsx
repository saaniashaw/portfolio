import { motion } from "framer-motion";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import ProjectCard from "../ui/ProjectCard";

import { projects } from "../../data/projects";

const Projects = () => {
  return (
    <section
      id="projects"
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
            subtitle="Projects"
            title="Featured Projects"
          />

          <div className="grid gap-8 lg:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                {...project}
              />
            ))}
          </div>
        </motion.div>

      </Container>
    </section>
  );
};

export default Projects;