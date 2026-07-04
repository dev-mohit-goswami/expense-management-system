import { FaChevronRight } from "react-icons/fa";

export default function SettingsCard({
  title,
  description,
  icon,
  value,
  onClick,
  danger = false,
}) {
  return (
    <div
      onClick={onClick}
      className={`group bg-white rounded-3xl border cursor-pointer
      transition-all duration-300 hover:shadow-lg hover:-translate-y-1

      ${
        danger
          ? "border-red-200 hover:border-red-400"
          : "border-gray-200 hover:border-blue-300"
      }`}
    >
      <div className="flex items-center justify-between p-6">

        {/* Left */}

        <div className="flex items-center gap-5">

          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl

            ${
              danger
                ? "bg-red-100 text-red-600"
                : "bg-blue-50 text-blue-600"
            }`}
          >
            {icon}
          </div>

          <div>

            <h3
              className={`text-lg font-semibold

              ${
                danger
                  ? "text-red-600"
                  : "text-gray-800"
              }`}
            >
              {title}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              {description}
            </p>

          </div>

        </div>


        <div className="flex items-center gap-3">

          {value && (
            <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
              {value}
            </span>
          )}

          <FaChevronRight
            className={`transition-transform duration-300 group-hover:translate-x-1

            ${
              danger
                ? "text-red-500"
                : "text-gray-400"
            }`}
          />

        </div>

      </div>

    </div>
  );
}