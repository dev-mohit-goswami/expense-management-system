import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await api.post("/auth/login", form);

    console.log("Login Response:", response.data);

    localStorage.setItem("token", response.data.token);

    console.log("Saved Token:", localStorage.getItem("token"));

    navigate("/dashboard");

  } catch (err) {
    console.log(err);
    alert("Invalid Email or Password");
  }
};

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center text-black">
          Expense Manager
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Sign in to continue
        </p>

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="block text-sm font-medium mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-700"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-700"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-950 transition"
          >
            Login
          </button>
            <p></p>
        </form>
                        <div className="flex justify-end">
        <button
            type="button"
            onClick={() => navigate("/forgot-password")}
            className="text-sm text-black hover:text-gray-900 hover:underline"
        >
            Forgot Password?
        </button>
        </div>
        <p className="text-center text-sm text-gray-600 mt-6">
        Don't have an account?{" "}
        <button
            type="button"
            onClick={() => navigate("/register")}
            className="text-black font-semibold hover:underline"
        >
            Register
        </button>
        </p>
      </div>

    </div>
  );
}