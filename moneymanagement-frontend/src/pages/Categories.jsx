import { useEffect, useState } from "react";
import { FaPlus, FaSearch } from "react-icons/fa";
import * as FaIcons from "react-icons/fa";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import CategoryTable from "../components/CategoryTable";
import CategoryModal from "../components/CategoryModal";

import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../services/categoryService";

export default function Categories() {

  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    categoryName: "",
    categoryDescription: "",
    categoryType: "EXPENSE",
    icon: "FaTags",
  });
  
  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveCategory = async () => {
    try {

      if (editingId) {

        await updateCategory(editingId, form);

      } else {

        await createCategory(form);

      }

      resetForm();

      loadCategories();

    } catch (error) {

      console.log(error);

    }
  };

  const editCategory = (category) => {

    setEditingId(category.id);

    setForm({
      categoryName: category.categoryName,
      categoryDescription: category.categoryDescription,
      categoryType: category.categoryType,
      icon: category.icon,
    });

    setShowModal(true);

  };

  const removeCategory = async (id) => {

    try {

      await deleteCategory(id);

      loadCategories();

    } catch (error) {

      console.log(error);

    }

  };

  const resetForm = () => {

    setEditingId(null);

    setShowModal(false);

    setForm({
      categoryName: "",
      categoryDescription: "",
      categoryType: "EXPENSE",
      icon: "FaTags",
    });

  };

  const filteredCategories = categories.filter((item) =>
    item.categoryName
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (

    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8">

          {/* Header */}

          <div className="flex justify-between items-center mb-8">

            <div>

              <h1 className="text-4xl font-bold text-gray-800">

                Categories

              </h1>

              <p className="text-gray-500 mt-2">

                Manage your income & expense categories

              </p>

            </div>

            <button
              onClick={() => {

                resetForm();

                setShowModal(true);

              }}
              className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-2xl flex items-center gap-3 transition"
            >

              <FaPlus />

              Add Category

            </button>

          </div>

          {/* Search */}

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 mb-6">

            <div className="relative">

              <FaSearch className="absolute left-4 top-4 text-gray-400" />

              <input
                type="text"
                placeholder="Search Category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
              />

            </div>

          </div>

          {/* Table */}

          <CategoryTable
            categories={filteredCategories}
            onEdit={editCategory}
            onDelete={removeCategory}
          />

        </div>

      </div>

      {/* Modal */}

      {showModal && (

        <CategoryModal
          form={form}
          setForm={setForm}
          save={saveCategory}
          close={resetForm}
          editing={editingId}
        />

      )}
      

    </div>

  );

}