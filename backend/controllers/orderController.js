import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const createOrder = async (req, res) => {
  try {
    const { products } = req.body; // [{ productId, quantity }]

    // 🔹 Check stock availability before creating order
    for (const item of products) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.productId}` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Not enough stock for ${product.name}` });
      }
    }

    // 🔹 Create new order
    const newOrder = new Order(req.body);
    await newOrder.save();

    // 🔹 Decrease stock after order is created
    for (const item of products) {
      await Product.findByIdAndUpdate(
        item.productId,
        { $inc: { stock: -item.quantity } }, // reduce stock
        { new: true }
      );
    }

    res.status(201).json(newOrder);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
};


export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate({
        path: "products.productId",
        populate: { path: "category", model: "Category" }
      })
      .sort({ createdAt: -1 });

    res.json({ orders }); // ✅ wrap
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

