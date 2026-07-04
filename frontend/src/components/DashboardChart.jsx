import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

export default function DashboardChart({ dashboard }) {
  const data = [
    {
      name: "Income",
      amount: Number(dashboard.monthlyIncome || dashboard.totalIncome || 0),
      color: "#22C55E",
    },
    {
      name: "Budget",
      amount: Number(dashboard.monthlyBudget || 0),
      color: "#3B82F6",
    },
    {
      name: "Expense",
      amount: Number(dashboard.totalExpense || 0),
      color: "#EF4444",
    },
    {
      name: "Savings",
      amount: Number(dashboard.savings || 0),
      color: "#8B5CF6",
    },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold text-gray-800">
            Financial Overview
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Income • Budget • Expense • Savings
          </p>

        </div>

        <div className="bg-green-50 text-green-700 px-4 py-2 rounded-xl text-sm font-semibold">
          This Month
        </div>

      </div>

      <ResponsiveContainer width="100%" height={320}>

        <BarChart
          data={data}
          barCategoryGap="35%"
        >

          <CartesianGrid
            strokeDasharray="4 4"
            vertical={false}
            stroke="#E5E7EB"
          />

          <XAxis
            dataKey="name"
            tick={{ fill: "#6B7280", fontSize: 14 }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            tick={{ fill: "#6B7280", fontSize: 14 }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip
            cursor={{ fill: "#F9FAFB" }}
            contentStyle={{
              borderRadius: "16px",
              border: "none",
              boxShadow: "0 10px 30px rgba(0,0,0,.08)",
            }}
          />

          <Bar
            dataKey="amount"
            radius={[12, 12, 0, 0]}
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={entry.color}
              />
            ))}
          </Bar>

        </BarChart>

      </ResponsiveContainer>

      {/* Summary */}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">

        <div className="bg-green-50 rounded-2xl p-4">

          <p className="text-gray-500 text-sm">
            Income
          </p>

          <h3 className="text-xl font-bold text-green-600 mt-2">
            ₹ {Number(dashboard.monthlyIncome || dashboard.totalIncome || 0).toLocaleString("en-IN")}
          </h3>

        </div>

        <div className="bg-blue-50 rounded-2xl p-4">

          <p className="text-gray-500 text-sm">
            Budget
          </p>

          <h3 className="text-xl font-bold text-blue-600 mt-2">
            ₹ {Number(dashboard.monthlyBudget || 0).toLocaleString("en-IN")}
          </h3>

        </div>

        <div className="bg-red-50 rounded-2xl p-4">

          <p className="text-gray-500 text-sm">
            Expense
          </p>

          <h3 className="text-xl font-bold text-red-600 mt-2">
            ₹ {Number(dashboard.totalExpense || 0).toLocaleString("en-IN")}
          </h3>

        </div>

        <div className="bg-purple-50 rounded-2xl p-4">

          <p className="text-gray-500 text-sm">
            Savings
          </p>

          <h3 className="text-xl font-bold text-purple-600 mt-2">
            ₹ {Number(dashboard.savings || 0).toLocaleString("en-IN")}
          </h3>

        </div>

      </div>

    </div>
  );
}