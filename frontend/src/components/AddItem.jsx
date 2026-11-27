import React, { useState } from "react";

const baseURL = "http://localhost:5000/api/items";

const AddItem = ({ onAdd, userId }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    contact: "",
    // isPublic: true, // new field for public/private
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userId) {
      setError("User not logged in.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(baseURL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, userId }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to add item");
      }

      setForm({
        title: "",
        description: "",
        category: "",
        location: "",
        contact: "",
        isPublic: true,
      });
      onAdd(); // trigger parent refresh
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          className="form-input"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          required
        />
        <textarea
          className="form-input"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
        />
        <div className="form-row">
          <select
            className="form-input"
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>

          <input
            className="form-input"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Location"
          />
        </div>

        <input
          className="form-input"
          name="contact"
          value={form.contact}
          onChange={handleChange}
          placeholder="Contact"
        />

        {/* <div style={{ margin: "10px 0" }}>
          <label>
            <input
              type="checkbox"
              name="isPublic"
              checked={form.isPublic}
              onChange={handleChange}
            />
            &nbsp; Make this item public (visible to everyone)
          </label>
        </div> */}

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Item"}
        </button>
      </form>

      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
    </div>
  );
};

export default AddItem;
