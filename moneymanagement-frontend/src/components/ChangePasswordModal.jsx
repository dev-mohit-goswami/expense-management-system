import { useState } from "react";
import {
  FaLock,
  FaEye,
  FaEyeSlash,
  FaTimes,
} from "react-icons/fa";

export default function ChangePasswordModal({
  isOpen,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (form.newPassword !== form.confirmPassword) {
      alert("New Password and Confirm Password do not match.");
      return;
    }

    onSave(form);

    setForm({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-5">

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">

        {/* Header */}

        <div className="flex justify-between items-center border-b px-8 py-6">

          <div className="flex items-center gap-4">

            <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">

              <FaLock className="text-blue-600 text-2xl"/>

            </div>

            <div>

              <h2 className="text-2xl font-bold text-gray-800">
                Change Password
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Keep your account secure
              </p>

            </div>

          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-red-500 hover:text-white transition flex items-center justify-center"
          >
            <FaTimes />
          </button>

        </div>

        {/* Body */}

        <div className="p-8 space-y-6">

          {/* Old Password */}

          <div>

            <label className="font-semibold block mb-2">
              Current Password
            </label>

            <div className="relative">

              <input
                type={showOld ? "text" : "password"}
                value={form.oldPassword}
                onChange={(e)=>
                  setForm({
                    ...form,
                    oldPassword:e.target.value
                  })
                }
                placeholder="Enter current password"
                className="w-full border rounded-2xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="button"
                onClick={()=>setShowOld(!showOld)}
                className="absolute right-4 top-4 text-gray-500"
              >
                {showOld ? <FaEyeSlash/> : <FaEye/>}
              </button>

            </div>

          </div>

          {/* New Password */}

          <div>

            <label className="font-semibold block mb-2">
              New Password
            </label>

            <div className="relative">

              <input
                type={showNew ? "text" : "password"}
                value={form.newPassword}
                onChange={(e)=>
                  setForm({
                    ...form,
                    newPassword:e.target.value
                  })
                }
                placeholder="Enter new password"
                className="w-full border rounded-2xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-green-500"
              />

              <button
                type="button"
                onClick={()=>setShowNew(!showNew)}
                className="absolute right-4 top-4 text-gray-500"
              >
                {showNew ? <FaEyeSlash/> : <FaEye/>}
              </button>

            </div>

          </div>

          {/* Confirm Password */}

          <div>

            <label className="font-semibold block mb-2">
              Confirm Password
            </label>

            <div className="relative">

              <input
                type={showConfirm ? "text" : "password"}
                value={form.confirmPassword}
                onChange={(e)=>
                  setForm({
                    ...form,
                    confirmPassword:e.target.value
                  })
                }
                placeholder="Confirm password"
                className="w-full border rounded-2xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-purple-500"
              />

              <button
                type="button"
                onClick={()=>setShowConfirm(!showConfirm)}
                className="absolute right-4 top-4 text-gray-500"
              >
                {showConfirm ? <FaEyeSlash/> : <FaEye/>}
              </button>

            </div>

          </div>

        </div>

        {/* Footer */}

        <div className="border-t px-8 py-6 flex justify-end gap-4">

          <button
            onClick={onClose}
            className="px-6 py-3 rounded-2xl border border-gray-300 hover:bg-gray-100 font-semibold"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-8 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg"
          >
            Update Password
          </button>

        </div>

      </div>

    </div>
  );
}