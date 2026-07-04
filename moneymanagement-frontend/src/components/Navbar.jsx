import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBell,
  FaSearch,
  FaSignOutAlt,
  FaUserCircle,
} from "react-icons/fa";

import { getProfile } from "../services/profileService";

export default function Navbar() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await getProfile();
      setUser(data);
    } catch (err) {
      console.log(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="bg-white shadow-md border-b border-gray-200 px-8 py-4 flex items-center justify-between">

      {/* Left */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome 👋
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          {today}
        </p>
      </div>

      {/* Center Search */}
      <div className="hidden lg:flex items-center bg-gray-100 rounded-xl px-4 py-3 w-[420px]">

        <FaSearch className="text-gray-400" />

        <input
          type="text"
          placeholder="Search transactions..."
          className="bg-transparent ml-3 outline-none w-full"
        />

      </div>

      {/* Right */}
      <div className="flex items-center gap-6">

        <button className="relative">

          <FaBell
            size={22}
            className="text-gray-700 hover:text-black cursor-pointer"
          />

          <span className="absolute -top-2 -right-2 bg-red-600 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center">
            3
          </span>

        </button>

        <div
          onClick={() => navigate("/profile")}
          className="flex items-center gap-3 bg-gray-100 hover:bg-gray-200 rounded-xl px-4 py-2 cursor-pointer transition"
        >

          <FaUserCircle
            size={48}
            className="text-gray-700"
          />

          <div>

            <h2 className="font-bold text-gray-900">
              {user.firstName} {user.lastName}
            </h2>

            <p className="text-sm text-gray-500">
              {user.email}
            </p>

          </div>

        </div>

        <button
          onClick={logout}
          className="bg-black hover:bg-gray-800 text-white px-5 py-3 rounded-xl flex items-center gap-2 transition"
        >

          <FaSignOutAlt />

          Logout

        </button>

      </div>

    </header>
  );
}