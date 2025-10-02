import Product from "../models/Product.js";

export const addProduct = async (req, res) => {
    const { id } = req.params;
    const { name, price, description, stock, category, supplier } = req.body;
    try {
        const existingProduct = await Product.findById(id);
        if (existingProduct){
            res.status(400).json({ message: "Product already exists" });
        }
        else {
            const newProduct = new Product({
                name,
                price,
                description,
                stock,
                category,
                supplier
            });
            await newProduct.save();
            res.status(201).json({ message: "Product added successfully", product: newProduct });
        }
    } catch (error) {
        console.error("Error adding product:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("category", "categoryName")
      .populate("supplier", "name");

    res.status(200).json({ success: true, products });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch products" });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ success: true, message: 'Product updated', product: updatedProduct });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update product', error: error.message });
  }
};

// Delete a product
export const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete product', error: error.message });
  }
};
