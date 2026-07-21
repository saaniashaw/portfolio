import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import {
  SiLeetcode,
  SiHackerrank,
} from "react-icons/si";

import Container from "../ui/Container";
import { personal } from "../../data/personal";

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <Container>

        <div className="flex flex-col items-center justify-between gap-8 py-10 md:flex-row">

          {/* Left */}

          <div>

            <h2 className="text-2xl font-bold">
              {personal.name}
            </h2>

            <p className="mt-2 text-slate-400">
              {personal.role}
            </p>

            <p className="mt-4 text-sm text-slate-500">
              © {new Date().getFullYear()} {personal.name}. All rights reserved.
            </p>

          </div>

          {/* Social */}

          <div className="flex items-center gap-5">

            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-blue-400"
            >
              <FaGithub size={22} />
            </a>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-blue-400"
            >
              <FaLinkedin size={22} />
            </a>

            <a
              href={`mailto:${personal.email}`}
              className="transition hover:text-blue-400"
            >
              <FaEnvelope size={22} />
            </a>

            <a
              href={personal.leetcode}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-yellow-400"
            >
              <SiLeetcode size={22} />
            </a>

            <a
              href={personal.hackerrank}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-green-400"
            >
              <SiHackerrank size={22} />
            </a>

          </div>

        </div>

      </Container>
    </footer>
  );
};

export default Footer;