import { useEffect, useState } from "react";
import { FaPlus, FaSearch } from "react-icons/fa";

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

  const handleFilter = async (filter) => {

    try {

      const res = await filterTransactions(filter);

      setTransactions(res.data);

    } catch (error) {

      console.log(error);

    }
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

          <div className="flex justify-between items-center mb-8">

            <div>

              <h1 className="text-4xl font-bold">
                Transactions
              </h1>

              <p className="text-gray-500 mt-2">
                Manage your Income & Expense
              </p>

            </div>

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
              className="bg-black text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-gray-800"
            >

              <FaPlus />

              Add Transaction

            </button>

          </div>

          {/* Search */}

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

          {/* Filter */}

          <TransactionFilter
            onFilter={handleFilter}
          />

          {/* Table */}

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