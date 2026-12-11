import EmptyState from "../ui/EmptyState";

function SearchNotFound({ query, onClear }) {
  // L4 => View
  return (
    <EmptyState
      title={`No results for '${query}'`}
      text="Try another keyword or category."
      action={
        <button
          type="button"
          onClick={onClear}
          className="rounded-md bg-gray-800 px-5 py-2 text-sm font-bold text-white cursor-pointer"
        >
          Clear search
        </button>
      }
    />
  );
}

export default SearchNotFound;
