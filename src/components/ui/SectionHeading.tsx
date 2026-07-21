import { motion } from "framer-motion";

type SectionHeadingProps = {
  subtitle: string;
  title: string;
  description?: string;
};

const SectionHeading = ({
  subtitle,
  title,
  description,
}: SectionHeadingProps) => {
  return (
    <motion.div
      className="mb-14 text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
        {subtitle}
      </p>

      <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-400">
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeading;