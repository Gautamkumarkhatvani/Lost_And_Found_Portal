import React, { useEffect, useState } from "react";

const baseURL = "http://localhost:5000/api/items";

const ItemList = ({ userId, refresh }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    setLoading(true);
    try {
      // Fetch items visible to the current user
      const res = await fetch(`${baseURL}?userId=${userId}&includePublic=true`);
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error("Failed to fetch items:", err);
    } finally {
      setLoading(false);
    }
  };

  const markReturned = async (id) => {
    try {
      await fetch(`${baseURL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Returned" }),
      });
      fetchItems();
    } catch (err) {
      console.error("Failed to mark returned:", err);
    }
  };

  const deleteItem = async (id) => {
    try {
      await fetch(`${baseURL}/${id}`, { method: "DELETE" });
      fetchItems();
    } catch (err) {
      console.error("Failed to delete item:", err);
    }
  };

  useEffect(() => {
    if (userId) fetchItems();
  }, [userId, refresh]);

  // Show Lost and Found items
  const lostItems = items.filter(item => item.category === "Lost");
  const foundItems = items.filter(item => item.category === "Found");

  const renderItems = (list, category) =>
    list.map(item => (
      <div key={item._id} className={`item-card ${category.toLowerCase()}`}>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <p><strong>Location:</strong> {item.location}</p>
        <p><strong>Contact:</strong> {item.contact}</p>
        <p>
          <strong>Status:</strong>{" "}
          {item.userId === userId ? item.status : "Public"}
        </p>

        {/* Only owner can mark returned or delete */}
        {item.userId === userId && item.status === "Active" && (
          <button className="mark-returned" onClick={() => markReturned(item._id)}>
            Mark Returned
          </button>
        )}
        {item.userId === userId && (
          <button className="delete" onClick={() => deleteItem(item._id)}>
            Delete
          </button>
        )}
      </div>
    ));

  if (loading) return <p>Loading items...</p>;

  return (
    <div className="item-lists-container">
      <div className="item-list lost-list">
        <h2>Lost Items</h2>
        {lostItems.length > 0 ? renderItems(lostItems, "Lost") : <p className="no-items">No lost items</p>}
      </div>

      <div className="item-list found-list">
        <h2>Found Items</h2>
        {foundItems.length > 0 ? renderItems(foundItems, "Found") : <p className="no-items">No found items</p>}
      </div>
    </div>
  );
};

export default ItemList;
