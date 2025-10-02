import React, { useState, useEffect } from 'react';

const Products = () => {
  const [openModel, setOpenModel] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [suppliers, setSuppliers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    stock: '',
    category: '',
    supplier: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      description: '',
      stock: '',
      category: '',
      supplier: ''
    });
    setIsEdit(false);
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isEdit
      ? `http://localhost:5000/api/product/${editId}`
      : 'http://localhost:5000/api/product/add';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (res.ok) {
        alert(isEdit ? 'Product updated successfully' : 'Product added successfully');
        setOpenModel(false);
        fetchProducts();
        resetForm();
      } else {
        alert(data.message || 'Operation failed');
      }
    } catch (error) {
      console.error('Error submitting product:', error);
    }
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      price: product.price,
      description: product.description,
      stock: product.stock,
      category: product.category?._id,
      supplier: product.supplier?._id
    });
    setEditId(product._id);
    setIsEdit(true);
    setOpenModel(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/product/${id}`, {
        method: 'DELETE'
      });

      const data = await res.json();
      if (res.ok) {
        alert('Product deleted successfully');
        fetchProducts();
      } else {
        alert(data.message || 'Failed to delete product');
      }
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/product');
      const data = await res.json();
      if (Array.isArray(data.products)) {
        setProducts(data.products);
      } else {
        setProducts([]);
        console.error("Invalid product response", data);
      }
    } catch (error) {
      console.error("Failed to fetch products", error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const supplierRes = await fetch('http://localhost:5000/api/supplier');
        const supplierData = await supplierRes.json();
        setSuppliers(Array.isArray(supplierData.suppliers) ? supplierData.suppliers : []);

        const categoryRes = await fetch('http://localhost:5000/api/category');
        const categoryData = await categoryRes.json();
        setCategories(Array.isArray(categoryData.categories) ? categoryData.categories : []);
      } catch (error) {
        console.error("Failed to fetch suppliers or categories", error);
        setSuppliers([]);
        setCategories([]);
      }
    };

    fetchData();
    fetchProducts();
  }, []);

  return (
    <div className="w-full h-full flex flex-col gap-6 p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center">
        <h1 className='text-3xl font-bold text-gray-800'>📦 Product Management</h1>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md" onClick={() => { setOpenModel(true); resetForm(); }}>+ Add Product</button>
      </div>

      <div className='flex justify-between items-center bg-white p-4 rounded-xl shadow-md'>
        <input type="text" placeholder='🔍 Search products...' className='border px-4 py-2 w-1/3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400' />
      </div>

      {openModel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-xl relative w-[400px] animate-fadeIn">
            <button onClick={() => { setOpenModel(false); resetForm(); }} className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white font-bold px-3 rounded-full">✕</button>

            <h2 className="text-2xl font-semibold mb-4 text-gray-700">{isEdit ? '✏️ Edit Product' : '➕ Add New Product'}</h2>
            <form>
              <input type="text" placeholder="Product Name" className="border p-2 mb-3 w-full rounded-lg" name="name" value={formData.name} onChange={handleChange} />
              <input type="text" placeholder="Price" className="border p-2 mb-3 w-full rounded-lg" name="price" value={formData.price} onChange={handleChange} />
              <input type="text" placeholder='Description' className='border p-2 mb-3 w-full rounded-lg' name="description" value={formData.description} onChange={handleChange} />
              <input type="text" placeholder="Stock" className="border p-2 mb-3 w-full rounded-lg" name="stock" value={formData.stock} onChange={handleChange} />

              <select className='border p-2 mb-3 w-full rounded-lg' name='category' value={formData.category} onChange={handleChange}>
                <option value="">Select Category</option>
                {categories.map(cat => (
                  <option key={cat._id} value={cat._id}>{cat.categoryName}</option>
                ))}
              </select>

              <select name='supplier' className='border p-2 mb-3 w-full rounded-lg' value={formData.supplier} onChange={handleChange}>
                <option value="">Select Supplier</option>
                {suppliers.map(sup => (
                  <option key={sup._id} value={sup._id}>{sup.name}</option>
                ))}
              </select>

              <button type="submit" onClick={handleSubmit} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg w-full shadow-md">{isEdit ? 'Update Product' : 'Add Product'}</button>
            </form>
          </div>
        </div>
      )}

      <h2 className="text-2xl font-semibold mt-4 text-gray-700">📋 Product List</h2>
      {products.length === 0 ? (
        <p className="text-gray-500">No products added yet.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow-md">
          <table className="w-full mt-2 border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Category</th>
                <th className="p-3 text-left">Supplier</th>
                <th className="p-3 text-left">Price</th>
                <th className="p-3 text-left">Stock</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(prod => (
                <tr key={prod._id} className="hover:bg-gray-50">
                  <td className="p-3">{prod.name}</td>
                  <td className="p-3">{prod.category?.categoryName || 'N/A'}</td>
                  <td className="p-3">{prod.supplier?.name || 'N/A'}</td>
                  <td className="p-3">₹{prod.price}</td>
                  <td className="p-3">{prod.stock}</td>
                  <td className="p-3 flex gap-2 justify-center">
                    <button onClick={() => handleEdit(prod)} className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-lg shadow">Edit</button>
                    <button onClick={() => handleDelete(prod._id)} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg shadow">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Products;
