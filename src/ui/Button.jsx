function Button({
  children,
  href,
  variant = "primary",
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-7 py-4 text-sm font-semibold transition-all duration-300";

  const styles = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-500 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-600/30",

    secondary:
      "border border-white/10 bg-white/5 text-white hover:bg-white/10",
  };

  const external =
    href?.startsWith("http");

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : "_self"}
        rel={external ? "noopener noreferrer" : undefined}
        className={`${base} ${styles[variant]}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={`${base} ${styles[variant]}`}
    >
      {children}
    </button>
  );
}

export default Button;