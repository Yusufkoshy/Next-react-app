"use client";
import { useState } from "react";

export default function UserForm({ initialName, onSave }) {
  const [name, setName] = useState(initialName ?? "");

  function handleSubmit(e) {
    e.preventDefault();
    onSave(name); // 🔥 update parent
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Edit Name</h3>

      <input value={name} onChange={(e) => setName(e.target.value)} />

      <button type="submit">Save</button>
    </form>
  );
}
