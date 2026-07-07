import * as FaIcons from "react-icons/fa";
import {
  FaEdit,
  FaTrash,
  FaMoneyBillWave,
  FaTags,
} from "react-icons/fa";

export default function TransactionTable({
  transactions = [],
  onEdit,
  onDelete,
  dashboard = false,
}) {

const handleQuickFilter = async (type) => {
  try {
    const res = await filterTransactions(type);

    if (Array.isArray(res.data)) {
      setTransactions(res.data);
    }
  } catch (error) {
    console.log(error);
  }
};

const handleDateFilter = async ({ startDate, endDate }) => {
  try {
    const res = await filterTransactions({
      startDate,
      endDate,
    });

    if (Array.isArray(res.data)) {
      setTransactions(res.data);
    }
  } catch (error) {
    console.log(error);
  }
};
  return (

    <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">

      {/* Header */}

      {!dashboard && (

        <div className="flex justify-between items-center px-8 py-6 border-b bg-gray-50 from-white to-gray-50">

          <div>

            <h2 className="text-2xl font-bold text-gray-800">
              Transactions
            </h2>

            <p className="text-gray-500 mt-1">
              Total Transactions : {transactions.length}
            </p>

          </div>

        </div>

      )}

      {/* Empty State */}

      {transactions.length === 0 ? (

        <div className="py-20 flex flex-col items-center">

          <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center">

            <FaMoneyBillWave className="text-5xl text-gray-400"/>

          </div>

          <h2 className="text-2xl font-bold mt-6 text-gray-700">
            No Transactions Found
          </h2>

          <p className="text-gray-500 mt-2">
            Start by adding your first transaction.
          </p>

        </div>

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50 border-b">

              <tr className="text-gray-600 uppercase text-sm">

                <th className="px-6 py-5 text-left">
                  #
                </th>

                <th className="px-6 py-5 text-left">
                  Category
                </th>

                <th className="px-6 py-5 text-center">
                  Type
                </th>

                <th className="px-6 py-5 text-center">
                  Amount
                </th>

                <th className="px-6 py-5 text-left">
                  Comment
                </th>

                <th className="px-6 py-5 text-center">
                  Date
                </th>

                {!dashboard && (

                  <th className="px-6 py-5 text-center">
                    Action
                  </th>

                )}

              </tr>

            </thead>

            <tbody>

              {/* ===== Part 2 Starts Here ===== */}
                            {transactions.map((item, index) => {

                const Icon =
                  FaIcons[item.icon] || FaTags;

                return (

                  <tr
                    key={item.id}
                    className="border-b border-gray-100 hover:bg-blue-50 transition-all duration-300"
                  >

                    {/* Index */}

                    <td className="px-6 py-5 font-semibold text-gray-700">
                      {index + 1}
                    </td>

                    {/* Category */}

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-4">

                        {/* Icon */}

                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm

                          ${
                            item.categoryType === "INCOME"
                              ? "bg-green-100 text-green-600"
                              : "bg-red-100 text-red-600"
                          }`}
                        >

                          <Icon className="text-xl" />

                        </div>

                        {/* Category Details */}

                        <div>

                          <h3 className="font-semibold text-gray-800">

                            {item.categoryName}

                          </h3>

                          <p className="text-sm text-gray-500">

                            {item.categoryDescription || "Transaction"}

                          </p>

                        </div>

                      </div>

                    </td>

                    {/* Type */}

                    <td className="text-center">

                      <span
                        className={`px-4 py-2 rounded-full text-xs font-bold

                        ${
                          item.categoryType === "INCOME"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >

                        {item.categoryType}

                      </span>

                    </td>

                    {/* Amount */}

                    <td
                      className={`text-center font-bold text-lg

                      ${
                        item.categoryType === "INCOME"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >

                      ₹ {Number(item.amount || 0).toLocaleString("en-IN")}

                    </td>

                    {/* Comment */}

                    <td className="px-6 py-5">

                      <p className="text-gray-700">

                        {item.comment || "-"}

                      </p>

                    </td>

                    {/* Date */}

                    <td className="text-center text-gray-600">
                      {item.transactionTime
                        ? new Date(item.transactionTime).toLocaleString("en-IN")
                        : "-"}
                    </td>

                    {/* ===== Part 3 Starts Here ===== */}
                                        {/* Action */}

                    {!dashboard && (

                      <td className="px-6 py-5">

                        <div className="flex justify-center items-center gap-3">

                          <button
                            onClick={() => onEdit(item)}
                            className="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-sm flex items-center justify-center"
                            title="Edit Transaction"
                          >
                            <FaEdit className="text-lg" />
                          </button>

                          <button
                            onClick={() => onDelete(item)}
                            className="w-11 h-11 rounded-xl bg-red-100 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 shadow-sm flex items-center justify-center"
                            title="Delete Transaction"
                          >
                            <FaTrash className="text-lg" />
                          </button>

                        </div>

                      </td>

                    )}

                  </tr>

                );

              })}

            </tbody>

          </table>

        </div>

      )}

    </div>

  );

}