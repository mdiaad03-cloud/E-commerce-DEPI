function Spinner({ label = "Loading..." }) {
  // L4 => View
  return (
    <div role="status" className="flex flex-col items-center justify-center gap-3 py-16">
      <span className="size-10 rounded-full border-4 border-gray-200 border-t-red-off animate-spin" />
      <span className="text-sm text-gray-600">{label}</span>
    </div>
  );
}

export default Spinner;
