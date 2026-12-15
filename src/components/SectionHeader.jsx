export function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold text-charcoal mb-2 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-charcoal/80 text-lg">{subtitle}</p>
      )}
      {action && (
        <div className="mt-6 flex justify-center">{action}</div>
      )}
    </div>
  );
}
