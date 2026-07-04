import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
    FaMoon,
    FaSun,
    FaBell,
    FaLock,
    FaFilePdf,
    FaFileExcel,
    FaTrash,
    FaSignOutAlt,
    FaPalette,
    FaGlobe,
} from "react-icons/fa";

import ChangePasswordModal from "../components/ChangePasswordModal";
import DeleteAccountModal from "../components/DeleteAccountModal";

import {
    changePassword,
    deleteAccount,
    logout,
} from "../services/settingsService";

export default function Settings() {

    const [passwordOpen, setPasswordOpen] = useState(false);

    const [deleteOpen, setDeleteOpen] = useState(false);

    const [theme, setTheme] = useState("Light");

    const [currency, setCurrency] = useState("INR (₹)");

    const [notification, setNotification] = useState(true);

    return (

        <div className="flex min-h-screen bg-gray-100">

            {/* Sidebar */}

            <Sidebar />

            {/* Main */}

            <div className="flex-1">

                <Navbar />

                <div className="p-8">

                    {/* Header */}

                    <div className="mb-10">

                        <h1 className="text-4xl font-bold text-gray-800">
                            Settings
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Manage your application preferences and account settings.
                        </p>

                    </div>

                    {/* ===== Part 2 Start Here ===== */}
                    {/* Appearance Settings */}

                    <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8">

                        <h2 className="text-2xl font-bold text-gray-800 mb-6">
                            Appearance
                        </h2>

                        <div className="space-y-5">

                            {/* Theme */}

                            <div className="flex justify-between items-center border rounded-2xl p-5 hover:bg-gray-50">

                                <div className="flex items-center gap-5">

                                    <div className="w-14 h-14 rounded-2xl bg-yellow-100 flex items-center justify-center">

                                        {
                                            theme === "Light"
                                                ? <FaSun className="text-yellow-500 text-2xl" />
                                                : <FaMoon className="text-blue-600 text-2xl" />
                                        }

                                    </div>

                                    <div>

                                        <h3 className="font-semibold text-lg">
                                            Theme
                                        </h3>

                                        <p className="text-gray-500 text-sm">
                                            Choose your preferred application theme.
                                        </p>

                                    </div>

                                </div>

                                <select
                                    value={theme}
                                    onChange={(e) => setTheme(e.target.value)}
                                    className="border rounded-xl px-4 py-2 outline-none"
                                >

                                    <option>Light</option>

                                    <option>Dark</option>

                                </select>

                            </div>

                            {/* Currency */}

                            <div className="flex justify-between items-center border rounded-2xl p-5 hover:bg-gray-50">

                                <div className="flex items-center gap-5">

                                    <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center">

                                        <FaGlobe className="text-green-600 text-2xl" />

                                    </div>

                                    <div>

                                        <h3 className="font-semibold text-lg">
                                            Currency
                                        </h3>

                                        <p className="text-gray-500 text-sm">
                                            Select your default currency.
                                        </p>

                                    </div>

                                </div>

                                <select
                                    value={currency}
                                    onChange={(e) => setCurrency(e.target.value)}
                                    className="border rounded-xl px-4 py-2 outline-none"
                                >

                                    <option>INR (₹)</option>

                                    <option>USD ($)</option>

                                    <option>EUR (€)</option>

                                </select>

                            </div>

                            {/* Notifications */}

                            <div className="flex justify-between items-center border rounded-2xl p-5 hover:bg-gray-50">

                                <div className="flex items-center gap-5">

                                    <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">

                                        <FaBell className="text-blue-600 text-2xl" />

                                    </div>

                                    <div>

                                        <h3 className="font-semibold text-lg">
                                            Notifications
                                        </h3>

                                        <p className="text-gray-500 text-sm">
                                            Enable or disable app notifications.
                                        </p>

                                    </div>

                                </div>

                                <button
                                    onClick={() => setNotification(!notification)}
                                    className={`w-16 h-8 rounded-full transition-all duration-300

                  ${notification
                                            ? "bg-green-500"
                                            : "bg-gray-300"
                                        }`}
                                >

                                    <div
                                        className={`w-7 h-7 bg-white rounded-full shadow transition-all

                    ${notification
                                                ? "translate-x-8"
                                                : "translate-x-0"
                                            }`}
                                    />

                                </button>

                            </div>

                        </div>

                    </div>

                    {/* ===== Part 3 Start Here ===== */}
                    {/* Security */}

                    <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 mt-8">

                        <h2 className="text-2xl font-bold text-gray-800 mb-6">
                            Security
                        </h2>

                        <div className="space-y-5">

                            {/* Change Password */}

                            <div className="flex justify-between items-center border rounded-2xl p-5 hover:bg-gray-50 transition">

                                <div className="flex items-center gap-5">

                                    <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center">

                                        <FaLock className="text-red-600 text-2xl" />

                                    </div>

                                    <div>

                                        <h3 className="text-lg font-semibold">
                                            Change Password
                                        </h3>

                                        <p className="text-sm text-gray-500">
                                            Update your account password
                                        </p>

                                    </div>

                                </div>

                                <button
                                    onClick={() => setPasswordOpen(true)}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold"
                                >
                                    Change
                                </button>

                            </div>

                            {/* Export PDF */}

                            <div className="flex justify-between items-center border rounded-2xl p-5 hover:bg-gray-50 transition">

                                <div className="flex items-center gap-5">

                                    <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center">

                                        <FaFilePdf className="text-red-600 text-2xl" />

                                    </div>

                                    <div>

                                        <h3 className="text-lg font-semibold">
                                            Export PDF
                                        </h3>

                                        <p className="text-sm text-gray-500">
                                            Download all transactions as PDF
                                        </p>

                                    </div>

                                </div>

                                <button
                                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl"
                                >
                                    Export
                                </button>

                            </div>

                            {/* Export Excel */}

                            <div className="flex justify-between items-center border rounded-2xl p-5 hover:bg-gray-50 transition">

                                <div className="flex items-center gap-5">

                                    <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center">

                                        <FaFileExcel className="text-green-600 text-2xl" />

                                    </div>

                                    <div>

                                        <h3 className="text-lg font-semibold">
                                            Export Excel
                                        </h3>

                                        <p className="text-sm text-gray-500">
                                            Download all transactions as Excel
                                        </p>

                                    </div>

                                </div>

                                <button
                                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl"
                                >
                                    Export
                                </button>

                            </div>

                            {/* Backup */}

                            <div className="flex justify-between items-center border rounded-2xl p-5 hover:bg-gray-50 transition">

                                <div className="flex items-center gap-5">

                                    <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center">

                                        <FaPalette className="text-purple-600 text-2xl" />

                                    </div>

                                    <div>

                                        <h3 className="text-lg font-semibold">
                                            Backup Data
                                        </h3>

                                        <p className="text-sm text-gray-500">
                                            Create a backup of your financial data
                                        </p>

                                    </div>

                                </div>

                                <button
                                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl"
                                >
                                    Backup
                                </button>

                            </div>

                        </div>

                    </div>

                    {/* ===== Part 4 Start Here ===== */}
                              {/* Danger Zone */}

          <div className="bg-white rounded-3xl shadow-sm border border-red-200 p-8 mt-8">

            <h2 className="text-2xl font-bold text-red-600 mb-6">
              Danger Zone
            </h2>

            <div className="space-y-5">

              {/* Logout */}

              <div className="flex justify-between items-center border rounded-2xl p-5 hover:bg-gray-50 transition">

                <div className="flex items-center gap-5">

                  <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center">

                    <FaSignOutAlt className="text-orange-600 text-2xl"/>

                  </div>

                  <div>

                    <h3 className="text-lg font-semibold">
                      Logout
                    </h3>

                    <p className="text-sm text-gray-500">
                      Sign out from your account
                    </p>

                  </div>

                </div>

                <button
                  onClick={logout}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold"
                >
                  Logout
                </button>

              </div>

              {/* Delete Account */}

              <div className="flex justify-between items-center border rounded-2xl p-5 hover:bg-red-50 transition">

                <div className="flex items-center gap-5">

                  <div className="w-14 h-14 rounded-2xl bg-red-100 flex items-center justify-center">

                    <FaTrash className="text-red-600 text-2xl"/>

                  </div>

                  <div>

                    <h3 className="text-lg font-semibold text-red-600">
                      Delete Account
                    </h3>

                    <p className="text-sm text-gray-500">
                      Permanently delete your account and all data.
                    </p>

                  </div>

                </div>

                <button
                  onClick={() => setDeleteOpen(true)}
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold"
                >
                  Delete
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Change Password Modal */}

      <ChangePasswordModal
        isOpen={passwordOpen}
        onClose={() => setPasswordOpen(false)}
        onSave={async (data) => {

          try {

            await changePassword(data);

            alert("Password changed successfully.");

            setPasswordOpen(false);

          } catch (error) {

            console.log(error);

            alert("Unable to change password.");

          }

        }}
      />

      {/* Delete Account Modal */}

      <DeleteAccountModal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onDelete={async () => {

          try {

            await deleteAccount();

            localStorage.removeItem("token");

            window.location.href = "/login";

          } catch (error) {

            console.log(error);

            alert("Unable to delete account.");

          }

        }}
      />

    </div>

  );

}