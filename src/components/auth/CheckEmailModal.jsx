import { useEffect, useRef } from "react";

function CheckEmailModal({ email, onClose }) {
  // L1 => Data
  const dialogRef = useRef(null);

  // L2 => Effects
  // showModal gives focus trap and Escape to close
  useEffect(() => {
    if (!dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, []);

  // L4 => View
  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="check-email-title"
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-lg p-6 text-center shadow-2xl backdrop:bg-black/50"
    >
      <h2 id="check-email-title" className="text-xl font-bold text-gray-800">
        Check your email
      </h2>
      <p className="mt-2 text-sm text-gray-600 wrap-anywhere">
        We sent a confirmation link to <strong>{email}</strong>
      </p>
      <button
        type="button"
        onClick={() => dialogRef.current.close()}
        className="mt-5 rounded-md bg-gray-800 px-6 py-2 text-sm font-bold text-white cursor-pointer"
      >
        Close
      </button>
    </dialog>
  );
}

export default CheckEmailModal;
