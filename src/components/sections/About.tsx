import { motion } from "framer-motion";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import HighlightCard from "../ui/HighlightCard";

import {
  about,
  highlights,
  currentFocus,
} from "../../data/about";

const About = () => {
  return (
    <section
      id="about"
      className="py-28"
    >
      <Container>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <SectionHeading
            subtitle="About"
            title={about.title}
          />

          <div className="grid gap-12 lg:grid-cols-2">

            {/* Left Side */}

            <div>

              <p className="text-lg leading-9 text-slate-300">
                {about.description}
              </p>

              <div className="mt-10">

                <h3 className="mb-6 text-2xl font-semibold text-white">
                  Currently Learning
                </h3>

                <div className="flex flex-wrap gap-3">

                  {currentFocus.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300"
                    >
                      {item}
                    </span>
                  ))}

                </div>

              </div>

            </div>

            {/* Right Side */}

            <div className="grid gap-6 sm:grid-cols-2">

              {highlights.map((item) => (
                <HighlightCard
                  key={item.title}
                  emoji={item.emoji}
                  title={item.title}
                  value={item.value}
                />
              ))}

            </div>

          </div>

        </motion.div>

      </Container>
    </section>
  );
};

export default About;