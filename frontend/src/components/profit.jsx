import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { getDashboard } from "../services/dashboardApi";
import {
  FaMoneyBillWave,
  FaWallet,
  FaChartLine,
} from "react-icons/fa";

export default function Profit() {

  const [dashboard, setDashboard] = useState({
    monthlyIncome: 0,
    totalExpense: 0,
    savings: 0,
  });

  useEffect(() => {
    loadProfit();
  }, []);

  const loadProfit = async () => {
    try {
      const data = await getDashboard();
      setDashboard(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8">

          <h1 className="text-4xl font-bold mb-8">
            Profit Overview
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Monthly Income */}
            <div className="bg-white rounded-3xl shadow-xl p-8">

              <FaMoneyBillWave className="text-green-600 text-5xl mb-5" />

              <p className="text-gray-500">
                Monthly Income
              </p>

              <h2 className="text-3xl font-bold mt-2">
                ₹ {Number(dashboard.monthlyIncome).toLocaleString("en-IN")}
              </h2>

            </div>

            {/* Total Expense */}
            <div className="bg-white rounded-3xl shadow-xl p-8">

              <FaWallet className="text-red-600 text-5xl mb-5" />

              <p className="text-gray-500">
                Total Expense
              </p>

              <h2 className="text-3xl font-bold mt-2">
                ₹ {Number(dashboard.totalExpense).toLocaleString("en-IN")}
              </h2>

            </div>

            {/* Net Profit */}
            <div className="bg-white rounded-3xl shadow-xl p-8">

              <FaChartLine className="text-blue-600 text-5xl mb-5" />

              <p className="text-gray-500">
                Net Profit
              </p>

              <h2
                className={`text-3xl font-bold mt-2 ${
                  dashboard.savings >= 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                ₹ {Number(dashboard.savings).toLocaleString("en-IN")}
              </h2>

            </div>

          </div>

          {/* Summary */}

          <div className="bg-white rounded-3xl shadow-xl p-8 mt-8">

            <h2 className="text-2xl font-bold mb-6">
              Profit Summary
            </h2>

            <div className="space-y-4 text-lg">

              <div className="flex justify-between">

                <span>Monthly Income</span>

                <span className="font-semibold">
                  ₹ {Number(dashboard.monthlyIncome).toLocaleString("en-IN")}
                </span>

              </div>

              <div className="flex justify-between">

                <span>Total Expense</span>

                <span className="font-semibold text-red-600">
                  ₹ {Number(dashboard.totalExpense).toLocaleString("en-IN")}
                </span>

              </div>

              <hr />

              <div className="flex justify-between text-2xl font-bold">

                <span>Net Profit</span>

                <span
                  className={
                    dashboard.savings >= 0
                      ? "text-green-600"
                      : "text-red-600"
                  }
                >
                  ₹ {Number(dashboard.savings).toLocaleString("en-IN")}
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}