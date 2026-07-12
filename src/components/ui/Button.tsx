type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
};

const Button = ({
  children,
  href,
  variant = "primary",
}: ButtonProps) => {
  const baseStyles =
    "inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300";

  const variants = {
    primary:
      "bg-blue-500 text-white hover:bg-blue-600 hover:-translate-y-1",
    secondary:
      "border border-slate-700 text-slate-300 hover:border-blue-500 hover:text-white hover:-translate-y-1",
  };

  if (href) {
    return (
      <a
        href={href}
        className={`${baseStyles} ${variants[variant]}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={`${baseStyles} ${variants[variant]}`}>
      {children}
    </button>
  );
};

export default Button;