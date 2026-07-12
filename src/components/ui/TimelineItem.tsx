type TimelineItemProps = {
  company: string;
  role: string;
  duration: string;
  location: string;
  points: string[];
  technologies: string[];
};

const TimelineItem = ({
  company,
  role,
  duration,
  location,
  points,
  technologies,
}: TimelineItemProps) => {
  return (
    <div className="relative border-l-2 border-blue-500 pl-8">
      {/* Timeline Dot */}
      <div className="absolute -left-[9px] top-2 h-4 w-4 rounded-full bg-blue-500" />

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h3 className="text-2xl font-bold text-white">
          {role}
        </h3>

        <p className="mt-1 text-blue-400">
          {company}
        </p>

        <p className="mt-2 text-sm text-slate-400">
          {duration} • {location}
        </p>

        <ul className="mt-6 list-disc space-y-2 pl-5 text-slate-300">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TimelineItem;