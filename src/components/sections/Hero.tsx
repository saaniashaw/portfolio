import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaArrowRight,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { SiLeetcode, SiHackerrank } from "react-icons/si";

import Container from "../ui/Container";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

import { personal } from "../../data/personal";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-36 pb-24"
    >
      {/* Background Blur */}

      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[140px]" />

      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[160px]" />

      <Container>
        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Badge text="Open to Full-Time Software Engineer Opportunities" />

            <p className="mt-8 text-lg text-slate-400">
              Hi, I'm
            </p>

            <h1 className="mt-2 text-5xl font-black leading-tight text-white md:text-7xl">
              {personal.name}
            </h1>

            <h2 className="mt-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-2xl font-bold text-transparent md:text-3xl">
              Software Developer
            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-400">
              Building scalable web applications using Java,
              React, TypeScript and REST APIs.
              Passionate about solving real-world problems,
              writing clean code, and continuously learning
              modern backend technologies.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="#projects">
                View Projects
              </Button>

              <Button
                href={personal.resume}
                variant="secondary"
              >
                Get Resume
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-slate-400">

              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-blue-400"
              >
                <FaGithub size={24} />
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-blue-400"
              >
                <FaLinkedin size={24} />
              </a>

              <a
                href={personal.leetcode}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-yellow-400"
              >
                <SiLeetcode size={24} />
              </a>

              <a
                href={personal.hackerrank}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-green-400"
              >
                <SiHackerrank size={24} />
              </a>

            </div>

            <div className="mt-8 flex items-center gap-2 text-slate-500">
              <FaMapMarkerAlt />
              <span>{personal.location}</span>
            </div>
          </motion.div>
                    {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 backdrop-blur">

              <div className="grid grid-cols-2 gap-6">

                <div className="rounded-2xl bg-slate-950 p-6 text-center">
                  <h3 className="text-4xl font-bold text-blue-400">
                    2025
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    Graduate
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-950 p-6 text-center">
                  <h3 className="text-4xl font-bold text-blue-400">
                    1+
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    Internship
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-950 p-6 text-center">
                  <h3 className="text-4xl font-bold text-blue-400">
                    4+
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    Projects
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-950 p-6 text-center">
                  <h3 className="text-4xl font-bold text-blue-400">
                    1
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    Publication
                  </p>
                </div>

              </div>

              <div className="my-8 h-px bg-slate-800" />

              <h3 className="mb-5 text-xl font-semibold text-white">
                Tech Stack
              </h3>

              <div className="flex flex-wrap gap-3">

                {[
                  "Java",
                  "Spring Boot",
                  "React",
                  "TypeScript",
                  "JavaScript",
                  "MySQL",
                  "REST APIs",
                  "Git",
                  "GitHub",
                  "Tailwind CSS",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-300 transition hover:border-blue-500 hover:text-blue-400"
                  >
                    {tech}
                  </span>
                ))}

              </div>

              <a
                href="#contact"
                className="mt-10 inline-flex items-center gap-3 text-blue-400 transition hover:gap-4"
              >
                Let's Connect

                <FaArrowRight />
              </a>

            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
};

export default Hero;