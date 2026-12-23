"use client";

import { useState } from "react";
import Modal from "@/components/common/Modal";
import { useUpdateUserMutation } from "@/store/api/adminApi";
import { run } from "@/lib/notify";

export default function ResetPasswordModal({ user, onClose }) {
  const [password, setPassword] = useState("");
  const [update, { isLoading }] = useUpdateUserMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await run(
      update({ id: user._id, password }),
      "Password updated",
    );
    if (ok) onClose();
  };

  return (
    <Modal title={`Reset password · ${user.name}`} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-[#25365e]">
            New Password
          </label>

          <input
            className="w-full rounded-xl border border-slate-200/90 bg-[#F7F9FC] px-4 py-3 text-sm text-[#25365e] outline-none transition duration-200 placeholder:text-slate-400 hover:border-[#445fa0]/45 focus:border-[#445fa0] focus:bg-white focus:ring-4 focus:ring-[#445fa0]/10"
            type="password"
            placeholder="Enter new password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-[#2c3f6f] via-[#445fa0] to-[#526fb6] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#445fa0]/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#445fa0]/25 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isLoading}
        >
          {isLoading ? "Saving…" : "Update password"}
        </button>
      </form>
    </Modal>
  );
}
