import {
  FaFilePdf,
  FaFileExcel,
  FaPlus,
  FaSearch,
} from "react-icons/fa";

import {
  downloadPdfReport,
  downloadExcelReport,
} from "../services/reportService";

import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import TransactionTable from "../components/TransactionTable";
import TransactionModal from "../components/TransactionModal";
import DeleteTransactionModal from "../components/DeleteTransactionModal";
import TransactionFilter from "../components/TransactionFilter";

import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  filterTransactions,
} from "../services/transactionService";
export default function Transactions() {

  const [transactions, setTransactions] = useState([]);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const [deleteOpen, setDeleteOpen] = useState(false);

const [form, setForm] = useState({
  categoryId: "",
  amount: "",
  comment: "",
  transactionTime: "",
});

  useEffect(() => {
    loadTransactions();
  }, []);

const loadTransactions = async () => {
  try {
    const res = await getTransactions();

    console.log("Transactions Response:", res);

    if (Array.isArray(res)) {
      setTransactions(res);
    } else if (Array.isArray(res.data)) {
      setTransactions(res.data);
    } else {
      console.error("Expected array but got:", res);
      setTransactions([]);
    }

  } catch (error) {
    console.error(error);
  }
};
const handleDateFilter = async ({ startDate, endDate }) => {

    const res = await filterTransactions({
        startDate,
        endDate,
    });

    setTransactions(res.data);
};
const handleQuickFilter = async (type) => {

    const today = new Date();

    let startDate = null;
    let endDate = null;

    switch (type) {

        case "today":
            startDate = endDate = today.toISOString().split("T")[0];
            break;

        case "yesterday":
            today.setDate(today.getDate() - 1);
            startDate = endDate = today.toISOString().split("T")[0];
            break;

        case "7days":
            endDate = new Date().toISOString().split("T")[0];
            today.setDate(today.getDate() - 6);
            startDate = today.toISOString().split("T")[0];
            break;

        case "30days":
            endDate = new Date().toISOString().split("T")[0];
            today.setDate(today.getDate() - 29);
            startDate = today.toISOString().split("T")[0];
            break;

        case "month":
            startDate = new Date(
                new Date().getFullYear(),
                new Date().getMonth(),
                1
            ).toISOString().split("T")[0];

            endDate = new Date().toISOString().split("T")[0];
            break;

        case "year":
            startDate = `${new Date().getFullYear()}-01-01`;
            endDate = new Date().toISOString().split("T")[0];
            break;

        default:
            loadTransactions();
            return;
    }

    const res = await filterTransactions({
        startDate,
        endDate,
    });

    setTransactions(res.data);
};
  const saveTransaction = async () => {

    try {

      if (editingId) {

        await updateTransaction(editingId, form);

      } else {

        await createTransaction(form);

      }

      setShowModal(false);

      setEditingId(null);

      loadTransactions();

    } catch (error) {

      console.log(error);

    }

  };

  const editTransaction = (transaction) => {

    setEditingId(transaction.id);

        setForm({
          categoryId: transaction.categoryId,
          amount: transaction.amount,
          comment: transaction.comment,
          transactionTime: transaction.transactionTime
            ? transaction.transactionTime.slice(0, 16)
            : "",
        });

    setShowModal(true);

  };

  const openDelete = (transaction) => {

    setSelectedTransaction(transaction);

    setDeleteOpen(true);

  };

  const confirmDelete = async () => {

    try {

      await deleteTransaction(selectedTransaction.id);

      setDeleteOpen(false);

      loadTransactions();

    } catch (error) {

      console.log(error);

    }

  };

const filteredTransactions = transactions.filter((item) =>
  item.comment?.toLowerCase().includes(search.toLowerCase())
);

  return (

    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8">

          <div className="flex items-center gap-3">

            <button
              onClick={downloadPdfReport}
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-xl flex items-center gap-2 shadow-md"
            >
              <FaFilePdf />
              Download PDF
            </button>

            <button
              onClick={downloadExcelReport}
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl flex items-center gap-2 shadow-md"
            >
              <FaFileExcel />
              Download Excel
            </button>

            <button
              onClick={() => {
                setEditingId(null);

                setForm({
                  categoryId: "",
                  amount: "",
                  comment: "",
                  transactionTime: "",
                });

                setShowModal(true);
              }}
              className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-md"
            >
              <FaPlus />
              Add Transaction
            </button>

          </div>

          <div className="bg-white rounded-xl shadow-md p-5 mb-6">

            <div className="relative">

              <FaSearch className="absolute left-4 top-4 text-gray-400"/>

              <input
                type="text"
                placeholder="Search by Comment..."
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
                className="w-full border rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-black"
              />

            </div>

          </div>

            <TransactionFilter
                onQuickFilter={handleQuickFilter}
                onDateFilter={handleDateFilter}
                onReset={loadTransactions}
            />
  

          <TransactionTable
            transactions={filteredTransactions}
            onEdit={editTransaction}
            onDelete={openDelete}
          />

        </div>

      </div>

      {

        showModal &&

        <TransactionModal

          form={form}

          setForm={setForm}

          editing={editingId}

          save={saveTransaction}

          close={()=>setShowModal(false)}

        />

      }

      <DeleteTransactionModal

        isOpen={deleteOpen}

        transaction={selectedTransaction}

        onClose={()=>setDeleteOpen(false)}

        onDelete={confirmDelete}

      />

    </div>

  );

}