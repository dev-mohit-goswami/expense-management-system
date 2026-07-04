import { FaTrashAlt, FaTimes } from "react-icons/fa";

export default function DeleteTransactionModal({
  isOpen,
  transaction,
  onClose,
  onDelete,
}) {

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">

        {/* Header */}

        <div className="bg-red-50 flex flex-col items-center py-8">

          <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center">

            <FaTrashAlt className="text-red-600 text-3xl" />

          </div>

          <h2 className="text-2xl font-bold text-gray-800 mt-5">
            Delete Transaction
          </h2>

          <p className="text-gray-500 text-center mt-2 px-6">
            Are you sure you want to delete this transaction?
          </p>

        </div>

        {/* Transaction Details */}

        {transaction && (
          <div className="px-8 py-6">

            <div className="bg-gray-50 rounded-2xl p-5 space-y-3">

              <div className="flex justify-between">

                <span className="text-gray-500">
                  Category
                </span>

                <span className="font-semibold">
                  {transaction.categoryName}
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-gray-500">
                  Amount
                </span>

                <span
                  className={`font-bold ${
                    transaction.categoryType === "INCOME"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  ₹ {Number(transaction.amount).toLocaleString("en-IN")}
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-gray-500">
                  Type
                </span>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    transaction.categoryType === "INCOME"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {transaction.categoryType}
                </span>

              </div>

              <div>

                <span className="text-gray-500">
                  Comment
                </span>

                <p className="font-medium mt-1">
                  {transaction.comment || "-"}
                </p>

              </div>

            </div>

          </div>
        )}

        {/* Footer */}

        <div className="border-t px-8 py-6 flex justify-end gap-4">

          <button
            onClick={onClose}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl border border-gray-300 hover:bg-gray-100 transition"
          >
            <FaTimes />
            Cancel
          </button>

          <button
            onClick={onDelete}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-red-600 text-white hover:bg-red-700 transition shadow-lg"
          >
            <FaTrashAlt />
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}