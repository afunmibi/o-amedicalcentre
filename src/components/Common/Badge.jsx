const badgeVariants = {
  primary: "bg-primary/10 text-primary border-primary/20",
  success: "bg-success/10 text-success border-success/20",
  warm: "bg-warm/10 text-warm border-warm/20",
  accent: "bg-accent/10 text-accent border-accent/20",
  dark: "bg-charcoal/10 text-charcoal border-charcoal/20",
};

export default function Badge({ children, variant = "primary", className = "", size = "sm" }) {
  const sizes = {
    sm: "px-3 py-1 text-xs",
    md: "px-4 py-1.5 text-sm",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${badgeVariants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  );
}
