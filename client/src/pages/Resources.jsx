import React, { useState, useEffect } from "react";
import { apiRequest } from "../utils/api";
import { auth } from "../utils/auth";

export default function Resources() {
  const user = auth.user();

  const [resources, setResources] = useState([]);
  const [toast, setToast] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null);

  // Add Resource form state
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "book",
    pickupLocation: "",
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  // Load resources from DB
  async function loadResources() {
    try {
      const data = await apiRequest(`/api/resources?q=${search}`);
      setResources(data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadResources();
  }, [search]);

  // Create new resource
  async function addResource(e) {
    e.preventDefault();

    try {
      await apiRequest("/api/resources", {
        method: "POST",
        body: JSON.stringify(form),
      });
      showToast("Resource Added!");
      setShowForm(false);
      setForm({ title: "", description: "", category: "book", pickupLocation: "" });
      loadResources();
    } catch (err) {
      console.error(err);
      showToast("Failed to add resource");
    }
  }

  // Toggle availability
  async function toggleResource(id) {
    try {
      await apiRequest(`/api/resources/${id}/toggle`, { method: "POST" });
      loadResources();
    } catch (err) {
      console.error(err);
      showToast("Action not allowed");
    }
  }

  const typeColors = {
    book: "bg-blue-100 text-blue-700",
    device: "bg-purple-100 text-purple-700",
    equipment: "bg-orange-100 text-orange-700",
    notes: "bg-green-100 text-green-700",
  };

  return (
    <div className="space-y-8">

      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 bg-green-600 text-white px-4 py-2 rounded-lg shadow z-50">
          {toast}
        </div>
      )}

      {/* HEADER CARD */}
      <div className="bg-white/40 backdrop-blur-md rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Campus Resources</h1>
          <p className="text-gray-600">Borrow, reserve, and explore resources.</p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#b0c4ff] to-[#e4c7ff] text-gray-900 font-medium shadow-md hover:opacity-90"
        >
          + Add Resource
        </button>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        className="p-3 border rounded-lg shadow w-full bg-white/60"
        placeholder="Search resources…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* STATS */}
      <div className="grid grid-cols-4 gap-6">
        <div className="card p-4">
          <p className="text-sm text-gray-600">Total</p>
          <p className="text-2xl font-bold">{resources.length}</p>
        </div>

        <div className="card p-4">
          <p className="text-sm text-gray-600">Available</p>
          <p className="text-2xl font-bold">
            {resources.filter((r) => r.available).length}
          </p>
        </div>

        <div className="card p-4">
          <p className="text-sm text-gray-600">Reserved</p>
          <p className="text-2xl font-bold">
            {resources.filter((r) => !r.available).length}
          </p>
        </div>

        <div className="card p-4">
          <p className="text-sm text-gray-600">New This Week</p>
          <p className="text-2xl font-bold">12</p>
        </div>
      </div>

      {/* LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resources.map((r) => (
          <div key={r._id} className="card p-6 space-y-3">

            <div className="flex justify-between">
              <span className={`text-xs px-2 py-1 rounded-full capitalize ${typeColors[r.category]}`}>
                {r.category}
              </span>
              <span className={`text-xs font-medium ${r.available ? "text-green-600" : "text-red-600"}`}>
                {r.available ? "Available" : "Reserved"}
              </span>
            </div>

            <h3 className="text-lg font-semibold">{r.title}</h3>
            <p className="text-gray-600">{r.description}</p>

            <p className="text-sm text-gray-700">📍 {r.pickupLocation || "Campus"}</p>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => toggleResource(r._id)}
                className={`px-4 py-2 rounded-md text-white ${
                  r.available ? "bg-blue-600" : "bg-red-500"
                }`}
              >
                {r.available ? "Reserve" : "Cancel"}
              </button>

              <button
                onClick={() => setSelected(r)}
                className="px-4 py-2 bg-gray-200 rounded-md"
              >
                Details
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* DETAILS MODAL */}
      {selected && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-6 z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-lg shadow space-y-3">
            <h2 className="text-2xl font-bold">{selected.title}</h2>
            <p className="text-gray-700">{selected.description}</p>
            <p>📍 {selected.pickupLocation}</p>
            <button
              onClick={() => setSelected(null)}
              className="px-4 py-2 bg-gray-200 rounded-md mt-4"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* ADD RESOURCE MODAL */}
      {showForm && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-6 z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-lg shadow">
            <h2 className="text-xl font-bold mb-4">Add New Resource</h2>

            <form onSubmit={addResource} className="space-y-4">
              <input required placeholder="Title" className="w-full p-2 border rounded-md"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />

              <textarea required placeholder="Description" className="w-full p-2 border rounded-md"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />

              <select className="w-full p-2 border rounded-md"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="book">Book</option>
                <option value="device">Device</option>
                <option value="equipment">Equipment</option>
                <option value="notes">Notes</option>
              </select>

              <input required placeholder="Pickup Location" className="w-full p-2 border rounded-md"
                value={form.pickupLocation}
                onChange={(e) => setForm({ ...form, pickupLocation: e.target.value })}
              />

              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 bg-gray-200 rounded-md">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-pastel-blue text-white rounded-md shadow">
                  Add Resource
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
