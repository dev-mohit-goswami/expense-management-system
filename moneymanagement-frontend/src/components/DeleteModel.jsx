import { FaTrashAlt, FaTimes } from "react-icons/fa";

export default function DeleteModal({
  isOpen,
  onClose,
  onDelete,
  title = "Delete Category",
  message = "Are you sure you want to delete this category? This action cannot be undone.",
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-[fadeIn_.2s_ease]">

        {/* Header */}
        <div className="bg-red-600 text-white flex items-center justify-between px-6 py-5">

          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">

              <FaTrashAlt className="text-2xl" />

            </div>

            <div>

              <h2 className="text-xl font-bold">
                {title}
              </h2>

              <p className="text-red-100 text-sm">
                Permanent Action
              </p>

            </div>

          </div>

          <button
            onClick={onClose}
            className="hover:text-gray-200"
          >
            <FaTimes size={22} />
          </button>

        </div>

        {/* Body */}

        <div className="p-8">

          <div className="flex justify-center mb-6">

            <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center">

              <FaTrashAlt className="text-red-600 text-4xl" />

            </div>

          </div>

          <p className="text-center text-gray-700 leading-7">
            {message}
          </p>

        </div>

        {/* Footer */}

        <div className="flex justify-end gap-4 bg-gray-100 px-6 py-5">

          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl bg-gray-300 hover:bg-gray-400 transition font-medium"
          >
            Cancel
          </button>

          <button
            onClick={onDelete}
            className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white transition font-semibold shadow-lg"
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}