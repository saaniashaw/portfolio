import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight } from "react-icons/fa";

import Button from "../ui/Button";
import Container from "../ui/Container";

import { personal } from "../../data/personal";

import profile from "../../assets/images/profile.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="flex min-h-screen items-center py-20"
    >
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-lg font-semibold uppercase tracking-widest text-blue-400">
              Software Developer
            </p>

            <h1 className="mt-6 text-5xl font-extrabold leading-tight text-white lg:text-7xl">
              Hi, I'm
              <br />

              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                {personal.name}
              </span>
            </h1>

            <div className="mt-8 flex flex-wrap gap-3">

              <span className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300">
                ☕ Java
              </span>

              <span className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300">
                ⚛ React
              </span>

              <span className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300">
                📘 TypeScript
              </span>

              <span className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300">
                🌱 Spring Boot (Learning)
              </span>

            </div>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400">
              Software Developer with hands-on experience building enterprise
              HRMS applications using React, TypeScript and REST APIs.
              Passionate about Java backend development and continuously
              expanding my skills with Spring Boot.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Button href="#projects">
                <span className="flex items-center gap-2">
                  View Projects
                  <FaArrowRight />
                </span>
              </Button>

              <Button
                href={personal.resume}
                variant="secondary"
              >
                Download Resume
              </Button>

            </div>

            <div className="mt-10 flex gap-6 text-2xl">

              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 transition hover:text-blue-400"
              >
                <FaGithub />
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 transition hover:text-blue-400"
              >
                <FaLinkedin />
              </a>

              <a
                href={`mailto:${personal.email}`}
                className="text-slate-400 transition hover:text-blue-400"
              >
                <FaEnvelope />
              </a>

            </div>

          </motion.div>

          {/* RIGHT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <div className="w-full max-w-sm rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl">

              <img
                src={profile}
                alt={personal.name}
                className="mx-auto h-44 w-44 rounded-full border-4 border-blue-500 object-cover"
              />

              <h2 className="mt-6 text-center text-3xl font-bold text-white">
                {personal.name}
              </h2>

              <p className="mt-2 text-center text-blue-400">
                Software Developer
              </p>

              <div className="mt-8 space-y-4">

                <div className="flex items-center justify-between rounded-lg bg-slate-800 p-3">
                  <span className="text-slate-400">
                    📍 Location
                  </span>

                  <span className="text-white">
                    Bengaluru
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-slate-800 p-3">
                  <span className="text-slate-400">
                    🎓 Degree
                  </span>

                  <span className="text-white">
                    B.Tech CSE
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-slate-800 p-3">
                  <span className="text-slate-400">
                    💼 Experience
                  </span>

                  <span className="text-white">
                    WorkFall
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-slate-800 p-3">
                  <span className="text-slate-400">
                    ☕ Primary
                  </span>

                  <span className="text-white">
                    Java
                  </span>
                </div>

              </div>

            </div>

          </motion.div>

        </div>
      </Container>
    </section>
  );
};

export default Hero;