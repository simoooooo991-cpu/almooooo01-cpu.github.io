export const SectionHeading = ({ eyebrow, title, subtitle, align = "center", tone = "navy" }) => {
  const isCenter = align === "center";
  const titleColor = tone === "cream" ? "text-cream" : "text-navy";
  const subColor = tone === "cream" ? "text-cream/75" : "text-navy/65";
  return (
    <div className={isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-sage-deep">
          {eyebrow}
        </span>
      )}
      <h2 className={`mt-3 font-display text-3xl font-600 leading-tight sm:text-4xl ${titleColor}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${subColor}`}>{subtitle}</p>
      )}
    </div>
  );
};
