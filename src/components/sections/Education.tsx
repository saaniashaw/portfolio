import { motion } from "framer-motion";
import { FaGraduationCap, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

import { education } from "../../data/education";

const Education = () => {
  return (
    <section id="education" className="py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SectionHeading
            subtitle="Education"
            title="Academic Background"
          />

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

            <div className="flex items-center gap-3">
              <FaGraduationCap className="text-3xl text-blue-400" />

              <div>
                <h3 className="text-2xl font-bold text-white">
                  {education.degree}
                </h3>

                <p className="text-blue-400">
                  {education.field}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">

              <div className="rounded-xl bg-slate-800 p-4">
                <p className="text-sm text-slate-400">
                  College
                </p>

                <p className="mt-2 font-semibold text-white">
                  {education.college}
                </p>
              </div>

              <div className="rounded-xl bg-slate-800 p-4">
                <p className="text-sm text-slate-400">
                  University
                </p>

                <p className="mt-2 font-semibold text-white">
                  {education.university}
                </p>
              </div>

              <div className="rounded-xl bg-slate-800 p-4">
                <p className="text-sm text-slate-400">
                  Duration
                </p>

                <p className="mt-2 font-semibold text-white">
                  {education.duration}
                </p>
              </div>

            </div>

            <p className="mt-8 leading-8 text-slate-400">
              {education.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-6 text-slate-400">

              <div className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-blue-400" />
                {education.location}
              </div>

              <div className="flex items-center gap-2">
                <FaCalendarAlt className="text-blue-400" />
                Graduated in 2025
              </div>

            </div>

          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Education;