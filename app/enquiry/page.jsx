"use client";
import { useState } from "react";

export default function Enquiry() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    className: "",
    board: "",
    subject: [],
    place: "",
  });

  // Handle change
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "className") {
      // reset subjects when class changes
      setForm({ ...form, className: value, subject: [] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  // Toggle subject (multi-select)
  const toggleSubject = (sub) => {
    if (form.subject.includes(sub)) {
      setForm({
        ...form,
        subject: form.subject.filter((s) => s !== sub),
      });
    } else {
      setForm({
        ...form,
        subject: [...form.subject, sub],
      });
    }
  };

  // Dynamic subjects
  const subjects =
    form.className === "8-10"
      ? ["Maths", "Physics", "Chemistry", "Biology"]
      : ["Maths", "Science"];

  // Submit
  const handleSubmit = async (e) => {
  e.preventDefault();

  // ✅ Validation
  if (!form.name.trim()) return alert("Enter your name");
  if (!form.phone.trim()) return alert("Enter your phone number");
  if (!/^\d{10}$/.test(form.phone))
    return alert("Enter valid 10-digit phone number");
  if (!form.className) return alert("Select class");
  if (!form.board) return alert("Select board");
  if (form.subject.length === 0)
    return alert("Select at least one subject");
  if (!form.place.trim()) return alert("Enter your place");

  const res = await fetch("/api/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(form),
  });

  if (res.ok) {
    alert("✅ Enquiry sent successfully!");
    setForm({
      name: "",
      phone: "",
      className: "",
      board: "",
      subject: [],
      place: "",
    });
  } else {
    alert("❌ Error sending enquiry");
  }
};
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-blue-50 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg space-y-5 hover:shadow-2xl transition"
      >
        {/* Title */}
        <div>
          <h1 className="text-3xl font-bold text-center text-indigo-600">
            📘 Enquiry Form
          </h1>
          <p className="text-center text-gray-500 text-sm">
            Fill details and we’ll contact you
          </p>
        </div>

        {/* Name */}
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
        />

        {/* Phone */}
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          maxLength={10}
          pattern="[0-9]{10}"
          required
          className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
        />

        {/* Class */}
        <select
          name="className"
          value={form.className}
          onChange={handleChange}
          className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
        >
          <option value="">Select Class</option>
          <option value="1-4">Class 1–4</option>
          <option value="5-7">Class 5–7</option>
          <option value="8-10">Class 8–10</option>
        </select>

        {/* Board */}
        <select
          name="board"
          value={form.board}
          onChange={handleChange}
          className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
        >
          <option value="">Select Board</option>
          <option value="State">State</option>
          <option value="CBSE">CBSE</option>
          <option value="ICSE">ICSE</option>
        </select>

        {/* Selected Subjects Preview */}
        {form.subject.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {form.subject.map((sub, index) => (
              <span
                key={index}
                className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm"
              >
                {sub}
              </span>
            ))}
          </div>
        )}

        {/* Subject Selection (Modern Multi Select) */}
        <div>
          <p className="text-sm font-medium text-gray-600 mb-2">
            Select Subjects
          </p>

          <div className="flex flex-wrap gap-3">
            {subjects.map((sub, index) => {
              const selected = form.subject.includes(sub);

              return (
                <button
                  type="button"
                  key={index}
                  onClick={() => toggleSubject(sub)}
                  disabled={!form.className}
                  className={`px-4 py-2 rounded-full border transition 
                  ${
                    selected
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-indigo-50"
                  }
                  ${!form.className && "opacity-50 cursor-not-allowed"}`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        </div>

        {/* Place */}
        <input
          name="place"
          placeholder="Place"
          value={form.place}
          onChange={handleChange}
          className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
        />

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-600 to-blue-500 text-white py-3 rounded-xl hover:scale-105 active:scale-95 transition-transform shadow-lg"
        >
          🚀 Submit Enquiry
        </button>
      </form>
    </div>
  );
}