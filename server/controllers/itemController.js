const Item = require('../models/Item');

// GET items visible to a user (their own + public items)
const getItems = async (req, res) => {
  try {
    const userId = req.query.userId;
    if (!userId) return res.status(400).json({ error: 'userId is required' });

    // Fetch user’s own items + public items from others
    const items = await Item.find({
      $or: [
        { userId },                // user’s own items
        { isPublic: true, status: 'Active', userId: { $ne: userId } } // public items from others
      ]
    });

    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET item by ID
const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE new item
const createItem = async (req, res) => {
  try {
    const { userId, isPublic, ...data } = req.body;
    if (!userId) return res.status(400).json({ error: 'userId is required' });

    const newItem = new Item({ ...data, userId, isPublic: isPublic ?? true });
    const saved = await newItem.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// UPDATE item
const updateItem = async (req, res) => {
  try {
    const updated = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Item not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE item
const deleteItem = async (req, res) => {
  try {
    const deleted = await Item.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Item not found' });
    res.json({ message: 'Item deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getItems, getItemById, createItem, updateItem, deleteItem };
