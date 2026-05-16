interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "accent";
  loading?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  loading = false,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const base =
    "rounded-xl px-8 py-3 font-bold text-base transition-all duration-200 disabled:opacity-50 inline-flex items-center gap-2";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-800",
    accent: "bg-yellow-500 text-blue-900 hover:bg-yellow-700",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}
