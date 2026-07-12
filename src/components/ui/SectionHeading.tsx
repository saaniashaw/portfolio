type SectionHeadingProps = {
  subtitle: string;
  title: string;
};

const SectionHeading = ({
  subtitle,
  title,
}: SectionHeadingProps) => {
  return (
    <div className="mb-14">
      <p className="mb-2 font-medium uppercase tracking-widest text-blue-400">
        {subtitle}
      </p>

      <h2 className="text-4xl font-bold text-white lg:text-5xl">
        {title}
      </h2>
    </div>
  );
};

export default SectionHeading;