import {
  FaTimes,
  FaUtensils,
  FaShoppingBag,
  FaCar,
  FaMoneyBillWave,
  FaGift,
  FaHeartbeat,
  FaGraduationCap,
  FaPlane,
  FaHome,
  FaWifi,
  FaGamepad,
  FaLaptop,
  FaMobileAlt,
  FaFilm,
  FaPiggyBank,
  FaTags,
} from "react-icons/fa";

export default function CategoryModal({
  form,
  setForm,
  close,
  save,
  editing,
}) {

  const icons = [
    { value: "FaUtensils", component: <FaUtensils /> },
    { value: "FaShoppingBag", component: <FaShoppingBag /> },
    { value: "FaCar", component: <FaCar /> },
    { value: "FaMoneyBillWave", component: <FaMoneyBillWave /> },
    { value: "FaGift", component: <FaGift /> },
    { value: "FaHeartbeat", component: <FaHeartbeat /> },
    { value: "FaGraduationCap", component: <FaGraduationCap /> },
    { value: "FaPlane", component: <FaPlane /> },
    { value: "FaHome", component: <FaHome /> },
    { value: "FaWifi", component: <FaWifi /> },
    { value: "FaGamepad", component: <FaGamepad /> },
    { value: "FaLaptop", component: <FaLaptop /> },
    { value: "FaMobileAlt", component: <FaMobileAlt /> },
    { value: "FaFilm", component: <FaFilm /> },
    { value: "FaPiggyBank", component: <FaPiggyBank /> },
    { value: "FaTags", component: <FaTags /> },
  ];

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-5">

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden">


        <div className="flex justify-between items-center px-8 py-6 border-b">

          <div>

            <h2 className="text-2xl font-bold text-gray-800">

              {editing ? "Edit Category" : "Create Category"}

            </h2>

            <p className="text-gray-500 mt-1">

              Create income & expense categories

            </p>

          </div>

          <button
            onClick={close}
            className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-red-500 hover:text-white duration-300 flex items-center justify-center"
          >

            <FaTimes />

          </button>

        </div>

        <div className="p-8 space-y-6">

          <div>

            <label className="font-semibold text-gray-700 block mb-2">

              Category Name

            </label>

            <input
              type="text"
              placeholder="Enter category name"
              value={form.categoryName || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  categoryName: e.target.value,
                })
              }
              className="w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          <div>

            <label className="font-semibold text-gray-700 block mb-2">

              Description

            </label>

            <textarea
              rows="4"
              placeholder="Category description"
              value={form.categoryDescription || ""}
              onChange={(e) =>
                setForm({
                  ...form,
                  categoryDescription: e.target.value,
                })
              }
              className="w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-purple-500"
            />

          </div>

          <div>

            <label className="font-semibold text-gray-700 block mb-2">

              Category Type

            </label>

            <select
              value={form.categoryType || "EXPENSE"}
              onChange={(e) =>
                setForm({
                  ...form,
                  categoryType: e.target.value,
                })
              }
              className="w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
            >

              <option value="EXPENSE">
                💸 Expense
              </option>

              <option value="INCOME">
                💰 Income
              </option>

            </select>

          </div>

          <div>

            <label className="font-semibold text-gray-700 block mb-4">

              Choose Icon

            </label>

            <div className="grid grid-cols-4 md:grid-cols-8 gap-3">

              {icons.map((icon) => (

                <button
                  key={icon.value}
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      icon: icon.value,
                    })
                  }
                  className={`h-14 rounded-2xl border-2 flex items-center justify-center text-2xl transition

                  ${
                    form.icon === icon.value
                      ? "border-blue-500 bg-blue-50 text-blue-600"
                      : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                  }`}
                >

                  {icon.component}

                </button>

              ))}

            </div>

          </div>

        </div>


        <div className="px-8 py-6 border-t flex justify-end gap-4">

          <button
            onClick={close}
            className="px-6 py-3 rounded-2xl border border-gray-300 hover:bg-gray-100 font-semibold"
          >

            Cancel

          </button>

          <button
            onClick={save}
            className="px-8 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg"
          >

            {editing ? "Update Category" : "Save Category"}

          </button>

        </div>

      </div>

    </div>
  );
}