import * as FaIcons from "react-icons/fa";
import {
  FaEdit,
  FaTrash,
  FaTags,
  FaFolderOpen,
} from "react-icons/fa";

export default function CategoryTable({
  categories = [],
  onEdit,
  onDelete,
}) {

  return (

    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">

      {/* Header */}

      <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">

        <div>

          <h2 className="text-2xl font-bold text-gray-800">
            Categories
          </h2>

          <p className="text-gray-500 mt-1">
            Total Categories : {categories.length}
          </p>

        </div>

      </div>

      {/* Empty State */}

      {categories.length === 0 ? (

        <div className="py-20 flex flex-col items-center">

          <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center">

            <FaFolderOpen className="text-5xl text-gray-400"/>

          </div>

          <h2 className="text-2xl font-bold text-gray-700 mt-5">
            No Categories Found
          </h2>

          <p className="text-gray-500 mt-2">
            Create your first income or expense category.
          </p>

        </div>

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-50">

              <tr>

                <th className="px-6 py-4 text-left">
                  #
                </th>

                <th className="px-6 py-4 text-left">
                  Category
                </th>

                <th className="px-6 py-4 text-left">
                  Description
                </th>

                <th className="px-6 py-4 text-center">
                  Type
                </th>

                <th className="px-6 py-4 text-center">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {/* ===== Part 2 Starts Here ===== */}
                            {categories.map((item, index) => {

                const Icon =
                  FaIcons[item.icon] || FaTags;

                return (

                  <tr
                    key={item.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-all duration-300"
                  >

                    {/* Index */}

                    <td className="px-6 py-5 font-semibold text-gray-700">
                      {index + 1}
                    </td>

                    {/* Category */}

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-4">

                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center

                          ${
                            item.categoryType === "INCOME"
                              ? "bg-green-100 text-green-600"
                              : "bg-red-100 text-red-600"
                          }`}
                        >

                          <Icon className="text-xl" />

                        </div>

                        <div>

                          <h3 className="font-semibold text-gray-800">
                            {item.categoryName}
                          </h3>

                          <p className="text-sm text-gray-500">
                            {item.icon || "Default Icon"}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* Description */}

                    <td className="px-6 py-5 text-gray-600">

                      {item.categoryDescription || "-"}

                    </td>

                    {/* Type */}

                    <td className="text-center">

                      <span
                        className={`px-4 py-2 rounded-full text-xs font-semibold

                        ${
                          item.categoryType === "INCOME"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >

                        {item.categoryType}

                      </span>

                    </td>

                    {/* ===== Part 3 Starts Here ===== */}
                                        {/* Action */}

                    <td className="px-6 py-5">

                      <div className="flex justify-center items-center gap-3">

                        <button
                          onClick={() => onEdit(item)}
                          className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center justify-center shadow-sm"
                          title="Edit Category"
                        >
                          <FaEdit />
                        </button>

                        <button
                          onClick={() => onDelete(item.id)}
                          className="w-11 h-11 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 flex items-center justify-center shadow-sm"
                          title="Delete Category"
                        >
                          <FaTrash />
                        </button>

                      </div>

                    </td>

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