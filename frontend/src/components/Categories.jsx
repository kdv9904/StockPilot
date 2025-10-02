import axios from 'axios';
import React, { useState, useEffect } from 'react';

const Categories = () => {
  const [categoryName, setCategoryName] = useState('');
  const [categoryDescription, setCategoryDescription] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editCategory, setEditCategory] = useState(null);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:5000/api/category", {
        withCredentials: true
      });
      setCategories(response.data.categories);
    } catch (error) {
      console.error("Error fetching categories:", error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/api/category/add",
        { categoryName, categoryDescription },
        { withCredentials: true }
      );

      if (response.data.success) {
        setSuccessMessage("✅ Category added successfully!");
        setCategoryName('');
        setCategoryDescription('');
        fetchCategories();
        setTimeout(() => setSuccessMessage(''), 2500);
      } else {
        alert(`Error: ${response.data.message || "Failed to add category"}`);
      }
    } catch (error) {
      alert(`Error: ${error.response?.data?.message || error.message}`);
      console.error(error);
    }
  };

  const handleEdit = (category) => {
    setCategoryName(category.categoryName);
    setCategoryDescription(category.categoryDescription);
    setEditCategory(category);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editCategory) return;

    try {
      const response = await axios.put(
        `http://localhost:5000/api/category/${editCategory._id}`,
        { categoryName, categoryDescription },
        { withCredentials: true }
      );

      if (response.data.success) {
        setSuccessMessage("✏️ Category updated successfully!");
        setCategoryName('');
        setCategoryDescription('');
        setEditCategory(null);
        fetchCategories();
        setTimeout(() => setSuccessMessage(''), 2500);
      } else {
        alert(`Error: ${response.data.message || "Failed to update category"}`);
      }
    } catch (error) {
      alert(`Error: ${error.response?.data?.message || error.message}`);
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this category?");
    if (!confirmDelete) return;

    try {
      const response = await axios.delete(`http://localhost:5000/api/category/${id}`, {
        withCredentials: true
      });

      if (response.data.success) {
        setSuccessMessage("🗑️ Category deleted successfully!");
        fetchCategories();
        setTimeout(() => setSuccessMessage(''), 2500);
      } else {
        alert(`Error: ${response.data.message || "Failed to delete category"}`);
      }
    } catch (error) {
      alert(`Error: ${error.response?.data?.message || error.message}`);
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full"></div>
          <span className="text-gray-600">Loading categories...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
            🗂️ Category Management
          </h1>
          <span className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
            {categories.length} categories
          </span>
        </div>

        {/* Add/Edit Form */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-10 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
            {editCategory ? "✏️ Edit Category" : "➕ Add New Category"}
          </h2>

          <form onSubmit={editCategory ? handleUpdate : handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
                <input
                  type="text"
                  placeholder="e.g. Electronics"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input
                  type="text"
                  placeholder="e.g. Best electronic items"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={categoryDescription}
                  onChange={(e) => setCategoryDescription(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium rounded-lg shadow-md hover:scale-105 transition"
              >
                {editCategory ? "Update Category" : "Add Category"}
              </button>

              {editCategory && (
                <button
                  type="button"
                  onClick={() => {
                    setEditCategory(null);
                    setCategoryName('');
                    setCategoryDescription('');
                  }}
                  className="px-4 py-2 text-sm text-red-500 hover:underline"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          {successMessage && (
            <div className="mt-4 p-3 bg-green-100 text-green-800 border-l-4 border-green-500 rounded animate-fade-in">
              {successMessage}
            </div>
          )}
        </div>

        {/* Categories List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.length > 0 ? (
            categories.map((category) => (
              <div key={category._id} className="p-5 bg-white rounded-xl shadow hover:shadow-lg border border-gray-100 transition">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">{category.categoryName}</h3>
                    <p className="text-gray-500 text-sm mt-1">{category.categoryDescription}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(category)}
                      className="px-3 py-1 bg-indigo-500 text-white text-sm rounded hover:bg-indigo-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(category._id)}
                      className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-16 text-gray-500">
              <p className="text-lg">No categories yet 🚀</p>
              <p className="text-sm">Add your first category to get started.</p>
            </div>
          )}
        </div>
      </div>

      {/* Animation */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Categories;
