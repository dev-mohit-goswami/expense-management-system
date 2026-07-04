import {
  FaArrowUp,
  FaArrowDown,
  FaWallet,
  FaPiggyBank,
  FaChartLine,
} from "react-icons/fa";

export default function SummaryCard({ title, amount, type }) {

  const styles = {
    income: {
      bg: "bg-green-50",
      text: "text-green-700",
      iconBg: "bg-green-100",
      icon: <FaArrowUp />,
    },

    expense: {
      bg: "bg-red-50",
      text: "text-red-700",
      iconBg: "bg-red-100",
      icon: <FaArrowDown />,
    },

    budget: {
      bg: "bg-blue-50",
      text: "text-blue-700",
      iconBg: "bg-blue-100",
      icon: <FaWallet />,
    },

    savings: {
      bg: "bg-purple-50",
      text: "text-purple-700",
      iconBg: "bg-purple-100",
      icon: <FaPiggyBank />,
    },

    profit: {
      bg: "bg-orange-50",
      text: "text-orange-700",
      iconBg: "bg-orange-100",
      icon: <FaChartLine />,
    },
  };

  const card = styles[type];

  return (

    <div
      className={`${card.bg}
      rounded-3xl
      border
      border-gray-100
      shadow-sm
      hover:shadow-lg
      transition-all
      duration-300
      p-6`}
    >

      <div className="flex justify-between items-start">

        <div>

          <p className="text-gray-500 text-sm font-medium">
            {title}
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-3">

            ₹ {Number(amount || 0).toLocaleString("en-IN")}

          </h2>

        </div>

        <div
          className={`${card.iconBg}
          ${card.text}
          w-14
          h-14
          rounded-2xl
          flex
          items-center
          justify-center
          text-2xl`}
        >

          {card.icon}

        </div>

      </div>

      <div className="mt-6">

        <div className="w-full bg-white rounded-full h-2">

          <div
            className={`${card.text.replace("text", "bg")}
            h-2 rounded-full w-3/4`}
          ></div>

        </div>

      </div>

    </div>

  );
}