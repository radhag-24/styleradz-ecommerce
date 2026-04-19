import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { PiTShirtFill } from "react-icons/pi";
import { GiHoodie, GiSleevelessJacket, GiConverseShoe } from "react-icons/gi";
import { PiPants } from "react-icons/pi";
import { IoWatchOutline } from "react-icons/io5";
import { BsGrid, BsPlus, BsTag } from "react-icons/bs";
import { GiClothes } from "react-icons/gi";
import "./Inventory.css";

const BASE_URL = "http://127.0.0.1:8000/api/admin";

const getCategoryIcon = (cat) => {
  const icons = {
    "T-Shirts": <PiTShirtFill size={28} />,
    Hoodies: <GiHoodie size={28} />,
    Joggers: <PiPants size={28} />,
    Jackets: <GiSleevelessJacket size={28} />,
    Accessories: <IoWatchOutline size={28} />,
    Footwear: <GiConverseShoe size={28} />,
  };
  return icons[cat] || <GiClothes size={28} />;
};

const defaultForm = {
  name: "",
  description: "",
  price: "",
  original_price: "",
  category: "",
  stock: "",
  tag: "",
  is_featured: false,
  is_trending: false,
};

function Inventory() {
  const [renamingCategory, setRenamingCategory] = useState(null);
  const [renameValue, setRenameValue] = useState("");
  const navigate = useNavigate();
  const adminToken = localStorage.getItem("admin_token");

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [productLoading, setProductLoading] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(defaultForm);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const [newCategory, setNewCategory] = useState("");
  const [showCategoryInput, setShowCategoryInput] = useState(false);
  const [alert, setAlert] = useState({ msg: "", type: "" });

  const [search, setSearch] = useState("");
  const fileRef = useRef();

  const handleRename = async (oldName) => {
    if (!renameValue.trim()) return showAlert("Name cannot be empty", "error");
    if (renameValue.trim() === oldName) {
      setRenamingCategory(null);
      return;
    }
    try {
      const res = await fetch(`${BASE_URL}/categories/rename`, {
        method: "PUT",
        headers: { ...getHeaders(), "Content-Type": "application/json" },
        body: JSON.stringify({
          old_name: oldName,
          new_name: renameValue.trim(),
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail);
      }
      setCategories(
        categories.map((c) => (c === oldName ? renameValue.trim() : c)),
      );
      setRenamingCategory(null);
      setRenameValue("");
      showAlert("Category renamed!");
    } catch (err) {
      showAlert(err.message || "Failed to rename", "error");
    }
  };

  useEffect(() => {
    if (!adminToken) {
      navigate("/admin/login");
      return;
    }
    fetchCategories();
  }, []);

  const getHeaders = () => ({
    Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
  });

  const showAlert = (msg, type = "success") => {
    setAlert({ msg, type });
    setTimeout(() => setAlert({ msg: "", type: "" }), 3000);
  };

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/categories`, {
        headers: getHeaders(),
      });
      const data = await res.json();
      setCategories(data);
    } catch {
      showAlert("Failed to fetch categories", "error");
    }
    setLoading(false);
  };

  const fetchProducts = async (category) => {
    setProductLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/products`, {
        headers: getHeaders(),
      });
      const data = await res.json();
      setProducts(data.filter((p) => p.category === category));
    } catch {
      showAlert("Failed to fetch products", "error");
    }
    setProductLoading(false);
  };

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    setForm({ ...defaultForm, category: cat });
    fetchProducts(cat);
    setShowForm(false);
    setSearch("");
  };

  const handleAddCategory = async () => {
    if (!newCategory.trim())
      return showAlert("Category name required", "error");
    if (categories.includes(newCategory.trim()))
      return showAlert("Category already exists", "error");
    try {
      const res = await fetch(`${BASE_URL}/categories`, {
        method: "POST",
        headers: { ...getHeaders(), "Content-Type": "application/json" },
        body: JSON.stringify({ name: newCategory.trim() }),
      });
      if (!res.ok) throw new Error();
      setCategories([...categories, newCategory.trim()]);
      setNewCategory("");
      setShowCategoryInput(false);
      showAlert("Category added!");
    } catch {
      showAlert("Failed to add category", "error");
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSave = async () => {
    if (!form.name || !form.price)
      return showAlert("Name and price required", "error");
    setFormLoading(true);

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (imageFile) fd.append("image", imageFile);

    try {
      const url = editingProduct
        ? `${BASE_URL}/products/${editingProduct.id}`
        : `${BASE_URL}/products`;
      const method = editingProduct ? "PUT" : "POST";
      const res = await fetch(url, { method, headers: getHeaders(), body: fd });
      if (!res.ok) throw new Error();
      const saved = await res.json();

      if (editingProduct) {
        setProducts(products.map((p) => (p.id === saved.id ? saved : p)));
        showAlert("Product updated!");
      } else {
        setProducts([saved, ...products]);
        showAlert("Product added!");
      }
      resetForm();
    } catch {
      showAlert("Failed to save product", "error");
    }
    setFormLoading(false);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      original_price: product.original_price || "",
      category: product.category || "",
      stock: product.stock || "",
      tag: product.tag || "",
      is_featured: product.is_featured || false,
      is_trending: product.is_trending || false,
    });
    setImagePreview(product.image ? `/products/${product.image}` : null);
    setImageFile(null);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      const res = await fetch(`${BASE_URL}/products/${id}`, {
        method: "DELETE",
        headers: getHeaders(),
      });
      if (!res.ok) throw new Error();
      setProducts(products.filter((p) => p.id !== id));
      showAlert("Product deleted!");
    } catch {
      showAlert("Failed to delete product", "error");
    }
  };

  const handleToggle = async (product, field) => {
    const fd = new FormData();
    Object.entries({
      name: product.name,
      description: product.description || "",
      price: product.price,
      original_price: product.original_price || "",
      category: product.category,
      stock: product.stock,
      tag: product.tag || "",
      is_featured:
        field === "is_featured" ? !product.is_featured : product.is_featured,
      is_trending:
        field === "is_trending" ? !product.is_trending : product.is_trending,
    }).forEach(([k, v]) => fd.append(k, v));

    try {
      const res = await fetch(`${BASE_URL}/products/${product.id}`, {
        method: "PUT",
        headers: getHeaders(),
        body: fd,
      });
      if (!res.ok) throw new Error();
      const updated = await res.json();
      setProducts(products.map((p) => (p.id === updated.id ? updated : p)));
      showAlert(
        `${field === "is_featured" ? "Featured" : "Trending"} updated!`,
      );
    } catch {
      showAlert("Failed to update", "error");
    }
  };

  const resetForm = () => {
    setForm({ ...defaultForm, category: activeCategory });
    setImageFile(null);
    setImagePreview(null);
    setEditingProduct(null);
    setShowForm(false);
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    navigate("/admin/login");
  };

  return (
    <div className="inv-page">
      {/* Navbar */}
      <nav className="admin-nav">
        <div className="admin-nav-logo">
          <span>Style</span>Radz Admin
        </div>
        <div className="admin-nav-links">
          <span onClick={() => navigate("/admin/dashboard")}>Dashboard</span>
          <span className="active">Inventory</span>
        </div>
        <div className="admin-nav-actions">
          <span onClick={() => navigate("/")}>← Store</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      {/* Alert */}
      {alert.msg && (
        <div
          className={`inv-alert ${alert.type === "error" ? "inv-alert-error" : "inv-alert-success"}`}
        >
          {alert.msg}
        </div>
      )}

      <div className="inv-container">
        {/* ── CATEGORY VIEW ── */}
        {!activeCategory ? (
          <>
            <div className="inv-page-header">
              <h1>Inventory</h1>
              <p>Select a category to manage products</p>
            </div>

            {loading ? (
              <div className="inv-loading">
                <div className="inv-spinner"></div>
                <p>Loading...</p>
              </div>
            ) : (
              <div className="inv-category-grid">
                {/* Add Category Card */}
                <div
                  className={`inv-cat-card add-cat-card ${showCategoryInput ? "expanded" : ""}`}
                  onClick={() =>
                    !showCategoryInput && setShowCategoryInput(true)
                  }
                >
                  {showCategoryInput ? (
                    <div
                      className="add-cat-form"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <input
                        autoFocus
                        placeholder="Category name"
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && handleAddCategory()
                        }
                      />
                      <div className="add-cat-btns">
                        <button
                          className="add-cat-save"
                          onClick={handleAddCategory}
                        >
                          Add
                        </button>
                        <button
                          className="add-cat-cancel"
                          onClick={() => {
                            setShowCategoryInput(false);
                            setNewCategory("");
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="cat-icon-wrap add-icon">
                        <BsPlus size={32} />
                      </div>
                      <h3>Add Category</h3>
                      <p>Create new</p>
                    </>
                  )}
                </div>

                {/* Category Cards */}
                {categories.map((cat) => (
                  <div className="inv-cat-card" key={cat}>
                    {renamingCategory === cat ? (
                      /* Rename Mode */
                      <div
                        className="add-cat-form"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <input
                          autoFocus
                          value={renameValue}
                          onChange={(e) => setRenameValue(e.target.value)}
                          onKeyDown={(e) =>
                            e.key === "Enter" && handleRename(cat)
                          }
                          placeholder="New category name"
                        />
                        <div className="add-cat-btns">
                          <button
                            className="add-cat-save"
                            onClick={() => handleRename(cat)}
                          >
                            Save
                          </button>
                          <button
                            className="add-cat-cancel"
                            onClick={() => {
                              setRenamingCategory(null);
                              setRenameValue("");
                            }}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Normal Mode */
                      <>
                        <div
                          className="cat-icon-wrap"
                          onClick={() => handleCategoryClick(cat)}
                        >
                          {getCategoryIcon(cat)}
                        </div>
                        <h3 onClick={() => handleCategoryClick(cat)}>{cat}</h3>
                        <p onClick={() => handleCategoryClick(cat)}>
                          Manage products
                        </p>
                        <button
                          className="inv-rename-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            setRenamingCategory(cat);
                            setRenameValue(cat);
                          }}
                        >
                          ✏️ Rename
                        </button>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          /* ── PRODUCT VIEW ── */
          <>
            <div className="inv-product-header">
              <div className="inv-product-header-left">
                <button
                  className="inv-back-btn"
                  onClick={() => {
                    setActiveCategory(null);
                    setShowForm(false);
                  }}
                >
                  ← Back
                </button>
                <h1>{activeCategory}</h1>
              </div>
              <button
                className="inv-add-btn"
                onClick={() => {
                  setShowForm(true);
                  setEditingProduct(null);
                  setForm({ ...defaultForm, category: activeCategory });
                  setImagePreview(null);
                }}
              >
                + Add Product
              </button>
            </div>

            {/* Add/Edit Form */}
            {showForm && (
              <div className="inv-form-card">
                <h2>{editingProduct ? "Edit Product" : "Add New Product"}</h2>

                <div className="inv-form-grid">
                  <div className="inv-form-group">
                    <label>Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleFormChange}
                      placeholder="Product name"
                    />
                  </div>
                  <div className="inv-form-group">
                    <label>Category</label>
                    <input value={form.category} disabled />
                  </div>
                  <div className="inv-form-group">
                    <label>Price *</label>
                    <input
                      name="price"
                      type="number"
                      value={form.price}
                      onChange={handleFormChange}
                      placeholder="0.00"
                    />
                  </div>
                  <div className="inv-form-group">
                    <label>Original Price</label>
                    <input
                      name="original_price"
                      type="number"
                      value={form.original_price}
                      onChange={handleFormChange}
                      placeholder="0.00"
                    />
                  </div>
                  <div className="inv-form-group">
                    <label>Stock</label>
                    <input
                      name="stock"
                      type="number"
                      value={form.stock}
                      onChange={handleFormChange}
                      placeholder="0"
                    />
                  </div>
                  <div className="inv-form-group">
                    <label>Tag</label>
                    <select
                      name="tag"
                      value={form.tag}
                      onChange={handleFormChange}
                    >
                      <option value="">None</option>
                      <option value="New">New</option>
                      <option value="Hot">Hot</option>
                      <option value="Bestseller">Bestseller</option>
                      <option value="Trending">Trending</option>
                      <option value="Top Rated">Top Rated</option>
                    </select>
                  </div>
                  <div className="inv-form-group full-width">
                    <label>Description</label>
                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleFormChange}
                      placeholder="Product description"
                      rows="3"
                    />
                  </div>

                  {/* Image Upload */}
                  <div className="inv-form-group full-width">
                    <label>Product Image</label>
                    <div
                      className="inv-drop-zone"
                      onDrop={handleDrop}
                      onDragOver={(e) => e.preventDefault()}
                      onClick={() => fileRef.current.click()}
                    >
                      {imagePreview ? (
                        <img
                          src={imagePreview}
                          alt="preview"
                          className="inv-img-preview"
                        />
                      ) : (
                        <div className="inv-drop-placeholder">
                          <span>Drag & drop or click to upload</span>
                          <span className="inv-drop-sub">
                            PNG, JPG, WEBP supported
                          </span>
                        </div>
                      )}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      ref={fileRef}
                      style={{ display: "none" }}
                      onChange={handleImageChange}
                    />
                  </div>

                  {/* Checkboxes */}
                  <div className="inv-form-group inv-checkboxes">
                    <label className="inv-checkbox-label">
                      <input
                        type="checkbox"
                        name="is_featured"
                        checked={form.is_featured}
                        onChange={handleFormChange}
                      />
                      <span>Featured</span>
                    </label>
                    <label className="inv-checkbox-label">
                      <input
                        type="checkbox"
                        name="is_trending"
                        checked={form.is_trending}
                        onChange={handleFormChange}
                      />
                      <span>Trending</span>
                    </label>
                  </div>
                </div>

                <div className="inv-form-actions">
                  <button
                    className="inv-save-btn"
                    onClick={handleSave}
                    disabled={formLoading}
                  >
                    {formLoading
                      ? "Saving..."
                      : editingProduct
                        ? "Update Product"
                        : "Save Product"}
                  </button>
                  <button className="inv-cancel-btn" onClick={resetForm}>
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Search */}
            <div className="inv-search-bar">
              <input
                placeholder={`Search in ${activeCategory}...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <span className="inv-search-count">
                {filteredProducts.length} products
              </span>
            </div>

            {/* Product Table */}
            {productLoading ? (
              <div className="inv-loading">
                <div className="inv-spinner"></div>
                <p>Loading products...</p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="inv-empty">
                <p>No products found</p>
                <button
                  onClick={() => {
                    setShowForm(true);
                    setEditingProduct(null);
                  }}
                >
                  + Add First Product
                </button>
              </div>
            ) : (
              <div className="inv-table-wrap">
                <table className="inv-table">
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Name</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Tag</th>
                      <th>Featured</th>
                      <th>Trending</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product) => (
                      <tr key={product.id}>
                        <td>
                          <img
                            src={`/products/${product.image}`}
                            alt={product.name}
                            className="inv-table-img"
                          />
                        </td>
                        <td className="inv-product-name">{product.name}</td>
                        <td>
                          <span className="inv-price">₹{product.price}</span>
                          {product.original_price && (
                            <span className="inv-original">
                              ₹{product.original_price}
                            </span>
                          )}
                        </td>
                        <td>
                          <span
                            className={`inv-stock ${product.stock < 10 ? "low" : ""}`}
                          >
                            {product.stock}
                          </span>
                        </td>
                        <td>
                          {product.tag && (
                            <span className="inv-tag">{product.tag}</span>
                          )}
                        </td>
                        <td>
                          <button
                            className={`inv-toggle ${product.is_featured ? "on" : "off"}`}
                            onClick={() => handleToggle(product, "is_featured")}
                          >
                            {product.is_featured ? "Yes" : "No"}
                          </button>
                        </td>
                        <td>
                          <button
                            className={`inv-toggle ${product.is_trending ? "on" : "off"}`}
                            onClick={() => handleToggle(product, "is_trending")}
                          >
                            {product.is_trending ? "Yes" : "No"}
                          </button>
                        </td>
                        <td>
                          <div className="inv-actions">
                            <button
                              className="inv-edit-btn"
                              onClick={() => handleEdit(product)}
                            >
                              Edit
                            </button>
                            <button
                              className="inv-delete-btn"
                              onClick={() => handleDelete(product.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Inventory;
