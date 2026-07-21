import { motion } from "framer-motion";

type TimelineItemProps = {
  title: string;
  subtitle: string;
  duration: string;
  location?: string;
  description?: string[];
};

const TimelineItem = ({
  title,
  subtitle,
  duration,
  location,
  description,
}: TimelineItemProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative rounded-2xl border border-slate-800 bg-slate-900 p-8"
    >
      <div className="absolute left-0 top-8 h-12 w-1 rounded-r-full bg-blue-500" />

      <h3 className="text-2xl font-bold text-white">
        {title}
      </h3>

      <p className="mt-2 text-lg text-blue-400">
        {subtitle}
      </p>

      <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-400">
        <span>{duration}</span>

        {location && <span>📍 {location}</span>}
      </div>

      {description && (
        <ul className="mt-6 space-y-3">
          {description.map((item) => (
            <li
              key={item}
              className="flex gap-3 text-slate-300"
            >
              <span className="mt-1 text-blue-400">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
};

export default TimelineItem;