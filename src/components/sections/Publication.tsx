import { motion } from "framer-motion";
import { FaBookOpen, FaExternalLinkAlt } from "react-icons/fa";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

import { publication } from "../../data/publication";

const Publication = () => {
  return (
    <section id="publication" className="py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SectionHeading
            subtitle="Research"
            title="Publication"
          />

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

            <div className="flex items-center gap-3 text-blue-400">
              <FaBookOpen className="text-2xl" />
              <h3 className="text-2xl font-bold">
                {publication.title}
              </h3>
            </div>

            <p className="mt-4 text-slate-400">
              {publication.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-4 text-sm">

              <span className="rounded-full border border-slate-700 px-4 py-2">
                📚 {publication.publisher}
              </span>

              <span className="rounded-full border border-slate-700 px-4 py-2">
                📅 {publication.year}
              </span>

            </div>

            {publication.link && (
              <a
                href={publication.link}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-blue-400 hover:underline"
              >
                View Publication
                <FaExternalLinkAlt />
              </a>
            )}

          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Publication;