import { FaTrashAlt, FaTimes, FaExclamationTriangle } from "react-icons/fa";

export default function DeleteAccountModal({
  isOpen,
  onClose,
  onDelete,
}) {

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-5">

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">

        {/* Header */}

        <div className="bg-red-50 py-8 flex flex-col items-center">

          <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center">

            <FaTrashAlt className="text-red-600 text-4xl"/>

          </div>

          <h2 className="text-2xl font-bold text-gray-800 mt-5">
            Delete Account
          </h2>

          <p className="text-gray-500 text-center mt-3 px-8">
            This action is permanent and cannot be undone.
          </p>

        </div>

        {/* Warning */}

        <div className="px-8 py-6">

          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 flex gap-4">

            <FaExclamationTriangle className="text-yellow-600 text-2xl mt-1"/>

            <div>

              <h3 className="font-semibold text-yellow-700">
                Warning
              </h3>

              <ul className="text-sm text-gray-600 mt-2 space-y-1">

                <li>• Your account will be deleted permanently.</li>

                <li>• All transactions will be removed.</li>

                <li>• All categories will be deleted.</li>

                <li>• This action cannot be reversed.</li>

              </ul>

            </div>

          </div>

        </div>

        {/* Footer */}

        <div className="border-t px-8 py-6 flex justify-end gap-4">

          <button
            onClick={onClose}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl border border-gray-300 hover:bg-gray-100 font-semibold transition"
          >
            <FaTimes />
            Cancel
          </button>

          <button
            onClick={onDelete}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-semibold shadow-lg transition"
          >
            <FaTrashAlt />
            Delete Account
          </button>

        </div>

      </div>

    </div>
  );
}