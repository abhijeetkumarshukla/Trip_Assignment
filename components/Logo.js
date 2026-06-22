export default function Logo({ size = "md", compact = false, inverse = false, className = "" }) {
  const sizes = {
    sm: { circle: "h-9 w-9 text-lg", title: "text-base", subtitle: "text-[10px]" },
    md: { circle: "h-12 w-12 text-2xl", title: "text-xl", subtitle: "text-xs" },
    lg: { circle: "h-14 w-14 text-3xl", title: "text-2xl", subtitle: "text-sm" }
  };

  const current = sizes[size] || sizes.md;
  const badgeClasses = inverse
    ? "bg-cream-100 text-ink-950"
    : "bg-rust-500 text-cream-100";
  const titleClasses = inverse ? "text-cream-100" : "text-ink-900";
  const subtitleClasses = inverse ? "text-cream-200" : "text-ink-400";

  return (
    <div className={`flex items-center gap-3 ${className}`}> 
      <div className={`inline-flex ${current.circle} items-center justify-center rounded-3xl ${badgeClasses} font-bold shadow-card`}> 
        N
      </div>
      {!compact && (
        <div className="hidden flex-col sm:flex">
          <span className={`font-display font-semibold ${titleClasses} ${current.title}`}>Nomichi</span>
          <span className={`uppercase tracking-[0.3em] ${subtitleClasses} ${current.subtitle}`}>Trip Desk</span>
        </div>
      )}
    </div>
  );
}
