// A label + input (or textarea) + error message.
// Props: id, label, type, multiline, value, onChange, error, placeholder
export default function FormField({
  id,
  label,
  type = "text",
  multiline = false,
  value,
  onChange,
  error,
  placeholder,
}) {
  const Control = multiline ? "textarea" : "input";
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-bold">
        {label}
      </label>
      <Control
        id={id}
        name={id}
        type={multiline ? undefined : type}
        rows={multiline ? 5 : undefined}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-xl border bg-white/85 px-4 py-2.5 text-deep transition outline-none placeholder:text-deep/50 focus:border-aqua focus:ring-2 focus:ring-aqua/40 ${
          error ? "border-red-500" : "border-white/80"
        }`}
      />
      {error && (
        <p id={errorId} className="mt-1 text-sm font-semibold text-red-700 dark:text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
