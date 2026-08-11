"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddHabitForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    await fetch("/api/habits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    setTitle("");
    setLoading(false);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", marginBottom: "30px" }}>
      <input
        type="text"
        placeholder="e.g. Write 500 words a day"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          flex: 1,
          background: "#1c0f34",
          color: "var(--text)",
          border: "1px solid var(--border)",
          borderRadius: "10px",
          padding: "12px 14px",
          outline: "none",
        }}
      />
      <button className="btn btn-primary" disabled={loading}>
        {loading ? "Adding..." : "Add Habit"}
      </button>
    </form>
  );
}
