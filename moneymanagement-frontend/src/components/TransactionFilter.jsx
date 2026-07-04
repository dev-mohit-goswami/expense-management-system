import { useState } from "react";

export default function TransactionFilter({ onFilter }) {

  const [filter, setFilter] = useState({
    field: "transactionTime",
    operator: "is",
    startDate: "",
    endDate: "",
  });

  const handleChange = (e) => {
    setFilter({
      ...filter,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = () => {
    onFilter(filter);
  };

  const handleReset = () => {
    const data = {
      field: "transactionTime",
      operator: "is",
      startDate: "",
      endDate: "",
    };

    setFilter(data);
    onFilter(data);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">

      <div className="grid md:grid-cols-5 gap-4">

        <div>

          <label className="text-sm font-medium">
            Date Field
          </label>

          <select
            name="field"
            value={filter.field}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3 mt-2"
          >
            <option value="transactionTime">
              Transaction Date
            </option>

          </select>

        </div>

        <div>

          <label className="text-sm font-medium">
            Condition
          </label>

          <select
            name="operator"
            value={filter.operator}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3 mt-2"
          >
            <option value="is">Is</option>
            <option value="before">Is Before</option>
            <option value="after">Is After</option>
            <option value="onOrBefore">On or Before</option>
            <option value="onOrAfter">On or After</option>
            <option value="between">Between</option>
          </select>

        </div>

        <div>

          <label className="text-sm font-medium">
            Start Date
          </label>

          <input
            type="date"
            name="startDate"
            value={filter.startDate}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-3 mt-2"
          />

        </div>

        {filter.operator === "between" && (

          <div>

            <label className="text-sm font-medium">
              End Date
            </label>

            <input
              type="date"
              name="endDate"
              value={filter.endDate}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 mt-2"
            />

          </div>

        )}

        <div className="flex items-end gap-3">

          <button
            onClick={handleSearch}
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-900"
          >
            Search
          </button>

          <button
            onClick={handleReset}
            className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700"
          >
            Reset
          </button>

        </div>

      </div>

    </div>
  );
}