import { useState } from "react";
import { FaSearch, FaUndo } from "react-icons/fa";

export default function TransactionFilter({
  onQuickFilter,
  onDateFilter,
  onReset,
}) {

  const [quickFilter, setQuickFilter] = useState("all");

  const [fromDate, setFromDate] = useState("");

  const [toDate, setToDate] = useState("");

  const handleQuickFilter = (value) => {

    setQuickFilter(value);

    onQuickFilter(value);

  };

  const handleSearch = () => {

    onDateFilter({
      startDate: fromDate,
      endDate: toDate,
    });

  };

  const handleReset = () => {

    setQuickFilter("all");

    setFromDate("");

    setToDate("");

    onReset();

  };

  return (

    <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 mb-6">

      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-5">

        {/* Quick Filter */}

        <div>

          <label className="block text-sm font-semibold text-gray-700 mb-2">

            Quick Filter

          </label>

          <select
            value={quickFilter}
            onChange={(e) => handleQuickFilter(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-black"
          >

            <option value="all">
              All Transactions
            </option>

            <option value="today">
              Today
            </option>

            <option value="yesterday">
              Yesterday
            </option>

            <option value="7days">
              Last 7 Days
            </option>

            <option value="30days">
              Last 30 Days
            </option>

            <option value="month">
              This Month
            </option>

            <option value="year">
              This Year
            </option>

          </select>

        </div>

        {/* From Date */}

        <div>

          <label className="block text-sm font-semibold text-gray-700 mb-2">

            From Date

          </label>

          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-black"
          />

        </div>

        {/* To Date */}

        <div>

          <label className="block text-sm font-semibold text-gray-700 mb-2">

            To Date

          </label>

          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-black"
          />

        </div>

        {/* Buttons */}

        <div className="flex items-end gap-3">

          <button
            onClick={handleSearch}
            className="flex-1 bg-black text-white rounded-xl py-3 flex justify-center items-center gap-2 hover:bg-gray-800 transition"
          >

            <FaSearch />

            Search

          </button>

          <button
            onClick={handleReset}
            className="flex-1 border border-gray-300 rounded-xl py-3 flex justify-center items-center gap-2 hover:bg-gray-100 transition"
          >

            <FaUndo />

            Reset

          </button>

        </div>

      </div>

    </div>

  );

}