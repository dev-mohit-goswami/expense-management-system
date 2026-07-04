import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import SummaryCard from "../components/SummaryCard";
import DashboardChart from "../components/DashboardChart";
import TransactionTable from "../components/TransactionTable";
import { getDashboard } from "../services/dashboardService";

export default function Dashboard() {

  const [dashboard, setDashboard] = useState({
    monthlyIncome: 0,
    monthlyBudget: 0,
    totalIncome: 0,
    totalExpense: 0,
    remainingBudget: 0,
    savings: 0,
    recentTransactions: [],
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const data = await getDashboard();
      setDashboard(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <main className="p-8">

          {/* Header */}

          <div className="mb-8">

            <h1 className="text-4xl font-bold text-gray-900">
              Dashboard
            </h1>

            <p className="text-gray-500 mt-2">
              Welcome back! Manage your finances smarter.
            </p>

          </div>

          {/* Cards */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">

            <SummaryCard
              title="Monthly Income"
              amount={dashboard.monthlyIncome}
              type="income"
            />

            <SummaryCard
              title="Monthly Budget"
              amount={dashboard.monthlyBudget}
              type="budget"
            />

            <SummaryCard
              title="Total Income"
              amount={dashboard.totalIncome}
              type="income"
            />

            <SummaryCard
              title="Total Expense"
              amount={dashboard.totalExpense}
              type="expense"
            />

            <SummaryCard
              title="Remaining Budget"
              amount={dashboard.remainingBudget}
              type="budget"
            />

            <SummaryCard
              title="Savings / Profit"
              amount={dashboard.savings}
              type="savings"
            />

          </div>

          {/* Chart + Summary */}

          <div className="grid lg:grid-cols-3 gap-6 mb-8">

            <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg p-6">

              <h2 className="text-2xl font-bold mb-6">
                Income vs Expense
              </h2>

              <DashboardChart dashboard={dashboard} />

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-6">

              <h2 className="text-2xl font-bold mb-6">
                Financial Summary
              </h2>

              <div className="space-y-5">

                <div className="flex justify-between">

                  <span className="text-gray-500">
                    Monthly Income
                  </span>

                  <span className="font-bold text-green-600">
                    ₹ {Number(dashboard.monthlyIncome).toLocaleString("en-IN")}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-gray-500">
                    Monthly Budget
                  </span>

                  <span className="font-bold">
                    ₹ {Number(dashboard.monthlyBudget).toLocaleString("en-IN")}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-gray-500">
                    Total Expense
                  </span>

                  <span className="font-bold text-red-600">
                    ₹ {Number(dashboard.totalExpense).toLocaleString("en-IN")}
                  </span>

                </div>

                <hr />

                <div className="flex justify-between text-xl">

                  <span className="font-semibold">
                    Savings
                  </span>

                  <span className="font-bold text-green-600">
                    ₹ {Number(dashboard.savings).toLocaleString("en-IN")}
                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* Transactions */}

          <div className="bg-white rounded-3xl shadow-lg p-6">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold">
                Recent Transactions
              </h2>

            </div>

            <TransactionTable
              transactions={dashboard.recentTransactions}
              dashboard={true}
            />

          </div>

        </main>

      </div>

    </div>
  );
}