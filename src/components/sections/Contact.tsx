import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaDownload,
} from "react-icons/fa";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

import { contact } from "../../data/contact";

const Contact = () => {
  return (
    <section id="contact" className="py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SectionHeading
            subtitle="Contact"
            title="Let's Connect"
          />

          <div className="mx-auto max-w-3xl rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">

            <p className="mx-auto max-w-2xl leading-8 text-slate-400">
              {contact.description}
            </p>

            <div className="mt-10 space-y-5">

              <a
                href={`mailto:${contact.email}`}
                className="flex items-center justify-center gap-3 text-lg text-slate-300 transition hover:text-blue-400"
              >
                <FaEnvelope />
                {contact.email}
              </a>

              <div className="flex items-center justify-center gap-3 text-lg text-slate-300">
                <FaMapMarkerAlt />
                {contact.location}
              </div>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 text-lg text-slate-300 transition hover:text-blue-400"
              >
                <FaLinkedin />
                LinkedIn
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 text-lg text-slate-300 transition hover:text-blue-400"
              >
                <FaGithub />
                GitHub
              </a>

            </div>

            <a
              href={contact.resume}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <FaDownload />
              Download Resume
            </a>

          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Contact;