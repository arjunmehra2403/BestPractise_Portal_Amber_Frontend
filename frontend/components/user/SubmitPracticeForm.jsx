"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useSubmitPracticeMutation } from "@/store/api/practiceApi";
import { CATEGORIES, MAX_FILE_SIZE } from "@/lib/constants";
import { run } from "@/lib/notify";

const EMPTY = {
  planName: "",
  bpName: "",
  category: CATEGORIES[0],
  description: "",
};

export default function SubmitPracticeForm() {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [submit, { isLoading }] = useSubmitPracticeMutation();
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (f && f.size > MAX_FILE_SIZE) {
      toast.error("File must be smaller than 10MB");
      e.target.value = "";
      return setFile(null);
    }
    setFile(f || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return toast.error("Please attach a PDF or document");
    const body = new FormData();
    Object.entries(form).forEach(([k, v]) => body.append(k, v));
    body.append("file", file);
    const ok = await run(submit(body), "Submitted! Waiting for admin approval");
    if (ok) router.push("/user/my-practices");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-[#445fa0]/15 bg-white p-5 shadow-sm sm:p-6"
    >
      <input
        className="w-full rounded-xl border border-slate-200/90 bg-[#F7F9FC] px-4 py-3 text-sm text-[#25365e] outline-none transition placeholder:text-slate-400 hover:border-[#445fa0]/45 focus:border-[#445fa0] focus:bg-white focus:ring-4 focus:ring-[#445fa0]/10"
        placeholder="Plant name"
        required
        maxLength={120}
        value={form.planName}
        onChange={set("planName")}
      />

      <input
        className="w-full rounded-xl border border-slate-200/90 bg-[#F7F9FC] px-4 py-3 text-sm text-[#25365e] outline-none transition placeholder:text-slate-400 hover:border-[#445fa0]/45 focus:border-[#445fa0] focus:bg-white focus:ring-4 focus:ring-[#445fa0]/10"
        placeholder="BP Theme"
        required
        maxLength={160}
        value={form.bpName}
        onChange={set("bpName")}
      />

      <select
        className="w-full rounded-xl border border-slate-200/90 bg-[#F7F9FC] px-4 py-3 text-sm text-[#25365e] outline-none transition hover:border-[#445fa0]/45 focus:border-[#445fa0] focus:bg-white focus:ring-4 focus:ring-[#445fa0]/10"
        value={form.category}
        onChange={set("category")}
      >
        {CATEGORIES.map((c) => (
          <option key={c} className="bg-white text-slate-800">
            {c}
          </option>
        ))}
      </select>

      <textarea
        className="w-full resize-y rounded-xl border border-slate-200/90 bg-[#F7F9FC] px-4 py-3 text-sm text-[#25365e] outline-none transition placeholder:text-slate-400 hover:border-[#445fa0]/45 focus:border-[#445fa0] focus:bg-white focus:ring-4 focus:ring-[#445fa0]/10"
        rows={4}
        maxLength={2000}
        placeholder="Description (optional)"
        value={form.description}
        onChange={set("description")}
      />

      <div className="rounded-xl border border-dashed border-[#445fa0]/30 bg-[#F7F9FC] p-4 transition hover:border-[#445fa0]/60">
        <input
          className="w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-[#EEF2FA] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#445fa0] file:transition hover:file:bg-[#E3EAF8]"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleFile}
        />
        <p className="mt-2 text-xs text-slate-500">
          PDF / DOC / DOCX · max 10MB
        </p>
      </div>

      <button
        className="w-full rounded-xl bg-gradient-to-r from-[#2c3f6f] via-[#445fa0] to-[#526fb6] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#445fa0]/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#445fa0]/25 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        disabled={isLoading}
      >
        {isLoading ? "Uploading…" : "Submit for approval"}
      </button>
    </form>
  );
}
