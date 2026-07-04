import {
  FaChartPie,
  FaMoneyBillWave,
  FaTags,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaWallet,
} from "react-icons/fa";

import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const menu = [
    {
      title: "Dashboard",
      path: "/dashboard",
      icon: <FaChartPie />,
    },
    {
      title: "Transactions",
      path: "/transactions",
      icon: <FaMoneyBillWave />,
    },
    {
      title: "Categories",
      path: "/categories",
      icon: <FaTags />,
    },
    {
      title: "Profile",
      path: "/profile",
      icon: <FaUser />,
    },
    {
      title: "Settings",
      path: "/settings",
      icon: <FaCog />,
    },
  ];

  return (
    <aside className="w-72 min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white shadow-2xl flex flex-col">

      {/* Logo */}

      <div className="p-8 border-b border-gray-700">

        <div className="flex items-center gap-4">

          <div className="w-14 h-14 rounded-xl bg-white text-black flex items-center justify-center text-2xl">

            <FaWallet />

          </div>

          <div>

            <h2 className="text-2xl font-bold">

              Expense

            </h2>

            <p className="text-sm text-gray-400">

              Money Manager

            </p>

          </div>

        </div>

      </div>

      {/* Menu */}

      <div className="flex-1 mt-8 px-4">

        {menu.map((item) => (
          <NavLink
            key={item.title}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-5 py-4 rounded-xl mb-3 transition-all duration-300 ${
                isActive
                  ? "bg-white text-black shadow-lg"
                  : "hover:bg-gray-700 hover:translate-x-2"
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>

            <span className="font-semibold">
              {item.title}
            </span>
          </NavLink>
        ))}

      </div>

    </aside>
  );
}