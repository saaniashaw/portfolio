import { FaGithub, FaExternalLinkAlt, FaStar } from "react-icons/fa";

type ProjectCardProps = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  featured?: boolean;
};

const ProjectCard = ({
  title,
  description,
  tech,
  github,
  live,
  featured,
}: ProjectCardProps) => {
  return (
    <div
      className={`group flex h-full flex-col rounded-2xl border bg-slate-900 p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 ${
        featured
          ? "border-blue-500/60"
          : "border-slate-800 hover:border-blue-500/40"
      }`}
    >
      {/* Featured Badge */}

      {featured && (
        <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
          <FaStar className="text-[10px]" />
          Featured Project
        </div>
      )}

      {/* Title */}

      <h3 className="text-2xl font-bold text-white">
        {title}
      </h3>

      {/* Description */}

      <p className="mt-4 flex-1 leading-7 text-slate-400">
        {description}
      </p>

      {/* Tech Stack */}

      <div className="mt-6 flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-sm text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Footer */}

      <div className="mt-8 flex items-center justify-between border-t border-slate-800 pt-6">

        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 font-medium text-slate-300 transition hover:text-blue-400"
        >
          <FaGithub />
          GitHub
        </a>

        {live ? (
          <a
            href={live}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 font-medium text-slate-300 transition hover:text-blue-400"
          >
            <FaExternalLinkAlt />
            Live Demo
          </a>
        ) : (
          <span className="rounded-full border border-slate-700 px-3 py-1 text-sm text-slate-500">
            Coming Soon
          </span>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;