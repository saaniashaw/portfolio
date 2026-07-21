import { FaArrowRight } from "react-icons/fa";

type ContactCardProps = {
  title: string;
  value: string;
  link: string;
};

const ContactCard = ({
  title,
  value,
  link,
}: ContactCardProps) => {
  return (
    <a
      href={link}
      target={link.startsWith("http") ? "_blank" : undefined}
      rel={link.startsWith("http") ? "noreferrer" : undefined}
      className="group flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500"
    >
      <div>
        <p className="text-sm text-slate-500">
          {title}
        </p>

        <h3 className="mt-2 text-lg font-semibold text-white">
          {value}
        </h3>
      </div>

      <FaArrowRight className="text-slate-500 transition group-hover:text-blue-400" />
    </a>
  );
};

export default ContactCard;