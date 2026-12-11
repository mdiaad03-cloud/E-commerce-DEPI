function CheckoutStepper({ step = 1 }) {
  // L1 => Data
  const steps = [
    { id: 1, title: "Information" },
    { id: 2, title: "Review" },
    { id: 3, title: "Confirmation" },
  ];

  // L4 => View
  return (
    <ol className="flex items-center justify-center gap-2 sm:gap-4">
      {steps.map((item) => (
        <li
          key={item.id}
          aria-current={item.id === step ? "step" : undefined}
          className="flex items-center gap-2"
        >
          <span
            className={`flex size-8 items-center justify-center rounded-full text-sm font-bold ${
              item.id <= step ? "bg-red-off text-white" : "bg-gray-200 text-gray-600"
            }`}
          >
            {item.id}
          </span>
          <span
            className={`text-xs sm:text-sm ${
              item.id === step ? "font-bold text-gray-800" : "text-gray-600"
            }`}
          >
            {item.title}
          </span>
        </li>
      ))}
    </ol>
  );
}

export default CheckoutStepper;
