type HighlightCardProps = {
  emoji: string;
  title: string;
  value: string;
};

const HighlightCard = ({
  emoji,
  title,
  value,
}: HighlightCardProps) => {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500">
      <div className="mb-4 text-3xl">{emoji}</div>

      <h3 className="mb-2 text-lg font-semibold text-white">
        {title}
      </h3>

      <p className="whitespace-pre-line text-sm leading-7 text-slate-400">
        {value}
      </p>
    </div>
  );
};

export default HighlightCard;