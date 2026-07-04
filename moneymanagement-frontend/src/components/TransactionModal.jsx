import { useEffect, useState } from "react";
import * as FaIcons from "react-icons/fa";
import {
  FaTimes,
  FaSave,
  FaMoneyBillWave,
  FaTags,
} from "react-icons/fa";

import { getCategories } from "../services/categoryService";

export default function TransactionModal({
  form,
  setForm,
  editing,
  save,
  close,
}) {

  const [categories, setCategories] = useState([]);


  useEffect(() => {
    loadCategories();
  }, []);
  const loadCategories = async () => {
  try {
    const res = await getCategories();

    // Agar API { data: [...] } return karti hai
    setCategories(res.data);

    // Agar API direct array return karti hai to ye use karo:
    // setCategories(res);

  } catch (error) {
    console.error("Failed to load categories:", error);
  }
};

  return (

    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl overflow-hidden">

        {/* Header */}

        <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-8 py-6 text-white">

          <div className="flex justify-between items-center">

            <div>

              <h2 className="text-2xl font-bold">

                {editing
                  ? "Edit Transaction"
                  : "Add Transaction"}

              </h2>

              <p className="text-blue-100 mt-1">

                Manage your income & expense

              </p>

            </div>

            <button
              onClick={close}
              className="w-10 h-10 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center"
            >

              <FaTimes />

            </button>

          </div>

        </div>

        {/* Body */}

        <div className="p-8 space-y-6">

          {/* Category */}

          <div>

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Category
            </label>

            <select
              value={form.categoryId}
              onChange={(e) =>
                setForm({
                  ...form,
                  categoryId: e.target.value,
                })
              }
              className="w-full border rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-gray-500"
            >

              <option value="">
                Select Category
              </option>

              {/* ===== Part 2 Starts Here ===== */}
                            {categories.map((category) => (

                <option
                  key={category.id}
                  value={category.id}
                >
                  {category.categoryName} ({category.categoryType})
                </option>

              ))}

            </select>

          </div>

          {/* Amount */}

          <div>

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Amount
            </label>

            <div className="relative">

              <FaMoneyBillWave className="absolute left-4 top-4 text-gray-400" />

              <input
                type="number"
                placeholder="Enter Amount"
                value={form.amount}
                onChange={(e) =>
                  setForm({
                    ...form,
                    amount: e.target.value,
                  })
                }
                className="w-full border rounded-2xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-gray-500"
              />

            </div>

          </div>

          {/* Comment */}

          <div>

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Comment
            </label>

            <div className="relative">

              <FaTags className="absolute left-4 top-4 text-gray-400" />

              <textarea
                rows="4"
                placeholder="Write a comment..."
                value={form.comment}
                onChange={(e) =>
                  setForm({
                    ...form,
                    comment: e.target.value,
                  })
                }
                className="w-full border rounded-2xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-gray-500 resize-none"
              />

            </div>
            <div>

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Transaction Date & Time
              </label>

              <input
                type="datetime-local"
                value={form.transactionTime}
                onChange={(e) =>
                  setForm({
                    ...form,
                    transactionTime: e.target.value,
                  })
                }
                className="w-full border rounded-xl px-4 py-3"/>

            </div>

          </div>

          <div className="flex justify-end gap-4 pt-4 border-t border-gray-200 ">

            <button
              onClick={close}
              className="px-6 py-3 rounded-2xl border border-gray-300 text-gray-700 hover:bg-gray-100 transition-all duration-300"
            >
              Cancel
            </button>

            <button
              onClick={save}
              className="px-8 py-3 rounded-2xl bg-gray-800 hover:bg-gray-900 text-white flex items-center gap-2 shadow-lg transition-all duration-300"
            >
              <FaSave />

              {editing
                ? "Update Transaction"
                : "Save Transaction"}
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}