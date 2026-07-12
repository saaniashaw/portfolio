type SkillCardProps = {
  title: string;
  skills: string[];
};

const SkillCard = ({ title, skills }: SkillCardProps) => {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500">
      <h3 className="mb-6 text-2xl font-bold text-white">
        {title}
      </h3>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300 transition hover:bg-blue-500 hover:text-white"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillCard;