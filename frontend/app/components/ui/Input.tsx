interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export default function Input({
  label,
  error,
  id,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-blue-900">
        {label}
      </label>
      <input
        id={id}
        className={`rounded-xl border-2 px-4 py-2.5 text-sm outline-none transition-colors focus:border-blue-600 ${
          error ? "border-red-400" : "border-gray-200"
        } ${className}`}
        {...props}
      />
      {error && (
        <span className="text-xs text-red-500 mt-0.5">{error}</span>
      )}
    </div>
  );
}
