 function SectionTitle({
  badge,
  title,
  description,
  align = "center",
}) {
  return (
    <div
      className={`mb-16 ${
        align === "center" ? "text-center" : "text-left"
      }`}
    >
      {badge && (
        <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.35em] text-blue-500">
          {badge}
        </span>
      )}

      <h2 className="text-4xl font-black leading-tight md:text-6xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;