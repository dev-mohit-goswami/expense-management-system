
import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { getProfile, updateProfile } from "../services/profileService";

export default function Profile() {

  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    monthlyIncome: "",
    monthlyBudget: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {

      const data = await getProfile();

      setProfile(data);

    } catch (error) {

      console.log(error);

    }
  };

  const handleUpdate = async () => {

    try {

      await updateProfile(profile);

      alert("Profile Updated Successfully");

    } catch (error) {

      console.log(error);

      alert("Failed to Update Profile");

    }

  };

  return (

    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8">

          {/* Page Header */}

          <div className="mb-8">

            <h1 className="text-4xl font-bold text-gray-800">
              My Profile
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your personal information and financial details
            </p>

          </div>

          {/* Profile Card */}

          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8">

            <div className="flex items-center gap-6 mb-8">

              {/* Avatar */}

              <div className="w-28 h-28 rounded-full bg-blue-600 text-white flex items-center justify-center text-5xl font-bold">

                {profile.firstName
                  ? profile.firstName.charAt(0).toUpperCase()
                  : "U"}

              </div>

              {/* User Info */}

              <div>

                <h2 className="text-3xl font-bold text-gray-800">

                  {profile.firstName} {profile.lastName}

                </h2>

                <p className="text-gray-500 mt-2">
                  {profile.email}
                </p>

                <span className="inline-block mt-4 px-4 py-2 rounded-full bg-green-100 text-green-700 font-semibold">
                  Active Account
                </span>

              </div>

            </div>

            {/* Personal Information */}

            <div className="grid grid-cols-2 gap-6">

              <div>

                <label className="block mb-2 font-semibold text-gray-700">
                  First Name
                </label>

                <input
                  type="text"
                  value={profile.firstName || ""}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      firstName: e.target.value,
                    })
                  }
                  className="w-full border rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>

              <div>

                <label className="block mb-2 font-semibold text-gray-700">
                  Last Name
                </label>

                <input
                  type="text"
                  value={profile.lastName || ""}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      lastName: e.target.value,
                    })
                  }
                  className="w-full border rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>

              <div className="col-span-2">

                <label className="block mb-2 font-semibold text-gray-700">
                  Email Address
                </label>

                <input
                  type="email"
                  value={profile.email || ""}
                  readOnly
                  className="w-full border rounded-2xl px-4 py-3 bg-gray-100 cursor-not-allowed"
                />

              </div>

            </div>

          </div>

          {/* Financial Information */}

          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 mt-8">

            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Financial Information
            </h2>

            <div className="grid grid-cols-2 gap-6">

              <div>

                <label className="block mb-2 font-semibold text-gray-700">
                  Monthly Income
                </label>

                <input
                  type="number"
                  value={profile.monthlyIncome || ""}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      monthlyIncome: e.target.value,
                    })
                  }
                  className="w-full border rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                />

              </div>

              <div>

                <label className="block mb-2 font-semibold text-gray-700">
                  Monthly Budget
                </label>

                <input
                  type="number"
                  value={profile.monthlyBudget || ""}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      monthlyBudget: e.target.value,
                    })
                  }
                  className="w-full border rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
                />

              </div>

            </div>

            <div className="mt-8">

              <button
                onClick={handleUpdate}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-semibold shadow-lg transition"
              >
                Save Changes
              </button>

            </div>

          </div>

          {/* Statistics */}

          <div className="grid grid-cols-3 gap-6 mt-8">

            <div className="bg-green-50 rounded-3xl p-6 border border-green-100">

              <p className="text-gray-500">
                Monthly Income
              </p>

              <h2 className="text-3xl font-bold text-green-600 mt-2">
                ₹ {Number(profile.monthlyIncome || 0).toLocaleString("en-IN")}
              </h2>

            </div>

            <div className="bg-blue-50 rounded-3xl p-6 border border-blue-100">

              <p className="text-gray-500">
                Monthly Budget
              </p>

              <h2 className="text-3xl font-bold text-blue-600 mt-2">
                ₹ {Number(profile.monthlyBudget || 0).toLocaleString("en-IN")}
              </h2>

            </div>

            <div className="bg-purple-50 rounded-3xl p-6 border border-purple-100">

              <p className="text-gray-500">
                Savings
              </p>

              <h2 className="text-3xl font-bold text-purple-600 mt-2">
                ₹ {Number(
                  (profile.monthlyIncome || 0) -
                  (profile.monthlyBudget || 0)
                ).toLocaleString("en-IN")}
              </h2>

            </div>

          </div>
                    {/* Account Summary */}

          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 mt-8">

            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Account Summary
            </h2>

            <div className="grid grid-cols-3 gap-6">

              <div className="bg-gray-50 rounded-2xl p-6 text-center">

                <h3 className="text-gray-500 font-medium">
                  Account Status
                </h3>

                <p className="text-green-600 text-xl font-bold mt-2">
                  Active
                </p>

              </div>

              <div className="bg-gray-50 rounded-2xl p-6 text-center">

                <h3 className="text-gray-500 font-medium">
                  Email Verified
                </h3>

                <p className="text-blue-600 text-xl font-bold mt-2">
                  Yes
                </p>

              </div>

              <div className="bg-gray-50 rounded-2xl p-6 text-center">

                <h3 className="text-gray-500 font-medium">
                  Currency
                </h3>

                <p className="text-purple-600 text-xl font-bold mt-2">
                  ₹ INR
                </p>

              </div>

            </div>

          </div>

          {/* Footer */}

          <div className="mt-10 text-center">

            <p className="text-gray-400 text-sm">
              Expense Management System
            </p>

            <p className="text-gray-500 text-sm mt-1">
              Profile last updated just now.
            </p>

          </div>

        </div>

      </div>

    </div>

  );
}