import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

import { personal } from "../../data/personal";

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center text-slate-400 md:flex-row">

        <div>
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-white">
            {personal.name}
          </span>
          . Built with React, TypeScript & Tailwind CSS.
        </div>

        <div className="flex gap-5 text-xl">

          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400"
          >
            <FaGithub />
          </a>

          <a
            href={personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400"
          >
            <FaLinkedin />
          </a>

          <a
            href={`mailto:${personal.email}`}
            className="hover:text-blue-400"
          >
            <FaEnvelope />
          </a>

        </div>

      </div>
    </footer>
  );
};

export default Footer;