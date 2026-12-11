function ErrorMessage({ message = "Something went wrong.", onRetry }) {
  // L4 => View
  return (
    <div role="alert" className="flex flex-col items-center gap-4 py-16 text-center">
      <p className="text-sm font-bold text-red-off">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="rounded-md bg-gray-800 px-5 py-2 text-sm font-bold text-white hover:bg-black cursor-pointer"
      >
        Try again
      </button>
    </div>
  );
}

export default ErrorMessage;
