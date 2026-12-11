import { useState } from "react";

function ProductGallery({ images, title }) {
  // L1 => Data
  const [selected, setSelected] = useState(0);

  // L4 => View
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex aspect-square items-center justify-center rounded-lg bg-gray-100">
        <img className="h-full w-full object-contain" src={images[selected]} alt={title} />
      </div>
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`Show image ${index + 1}`}
              aria-pressed={index === selected}
              className={`size-20 shrink-0 rounded-md border-2 bg-gray-100 cursor-pointer ${
                index === selected ? "border-gray-800" : "border-transparent"
              }`}
            >
              <img
                className="h-full w-full object-contain"
                src={image}
                alt={`${title} thumbnail ${index + 1}`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductGallery;
