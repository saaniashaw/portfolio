import { FaExternalLinkAlt, FaGithub, FaStar } from "react-icons/fa";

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
      className={`group rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-2 ${
        featured
          ? "border-blue-500 bg-slate-900"
          : "border-slate-800 bg-slate-900 hover:border-blue-500"
      }`}
    >
      {featured && (
        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
          <FaStar className="text-[10px]" />
          Featured Project
        </div>
      )}

      <h3 className="mb-4 text-3xl font-bold text-white">
        {title}
      </h3>

      <p className="mb-8 leading-8 text-slate-400">
        {description}
      </p>

      <div className="mb-8 flex flex-wrap gap-3">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-8">
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-slate-300 transition hover:text-blue-400"
        >
          <FaGithub />
          GitHub
        </a>

        {live ? (
          <a
            href={live}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-slate-300 transition hover:text-blue-400"
          >
            <FaExternalLinkAlt />
            Live Demo
          </a>
        ) : (
          <span className="text-slate-500">
            Live Coming Soon
          </span>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;