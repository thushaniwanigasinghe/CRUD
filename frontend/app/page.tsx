
"use client";

import { useEffect, useState } from "react";

interface Item {
  _id: string;
  name: string;
}


const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/items";

export default function Home() {

 
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState<string | null>(null);

  
  async function loadItems() {
    const res = await fetch(API_URL);
    setItems(await res.json());
  }

  
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then(setItems);
  }, []);

  
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!name.trim()) return;
    if (editId) {
      await fetch(`${API_URL}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      setEditId(null);

    } else {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
    }
    setName("");
    await loadItems();
  }


  function handleEdit(item: Item) {
    setEditId(item._id);
    setName(item.name);
  }


  async function handleDelete(id: string) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    await loadItems();
  }

  
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Simple CRUD</h1>

        <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
          <input type="text" value={name} onChange={(e) => setName(e.target.value)}
            placeholder="Enter item name..."
            className="flex-1 border border-gray-300 rounded px-3 py-2 text-gray-800"/>

          <button type="submit"className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            {editId ? "Update" : "Add"}
          </button>

        </form>

        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item._id}
              className="flex items-center justify-between border border-gray-200 rounded px-3 py-2">
              <span className="text-gray-800">{item.name}</span>

              <div className="flex gap-2">
                <button onClick={() => handleEdit(item)}
                  className="text-sm bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600">
                  Edit
                </button>

                <button onClick={() => handleDelete(item._id)}
                  className="text-sm bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">
                  Delete
                </button>

              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
