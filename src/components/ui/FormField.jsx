function FormField({ id, label, error, type = "text", ...props }) {
  // L4 => View
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-bold text-gray-800">
        {label}
      </label>
      <input
        id={id}
        type={type}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-md border px-3 py-2 text-sm outline-none focus:border-gray-800 ${
          error ? "border-red-off" : "border-gray-200"
        }`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-off">
          {error.message}
        </p>
      )}
    </div>
  );
}

export default FormField;
