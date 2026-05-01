import React, { useCallback, useState } from "react";
import { useHistory } from "react-router-dom";
import { Api } from "../../utils/Api";
import "./adminAddProduct.css";

function AdminAddProduct() {
  const { push } = useHistory();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    countInStock: "",
    imageUrl: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      if (
        !formData.name ||
        !formData.description ||
        !formData.price ||
        !formData.countInStock ||
        !formData.imageUrl
      ) {
        alert("All fields are required");
        return;
      }

      setLoading(true);
      const { statusCode, data } = await Api.postRequest("/api/products", {
        ...formData,
        price: parseFloat(formData.price),
        countInStock: parseInt(formData.countInStock),
      });

      if (statusCode === 400 || statusCode === 500 || statusCode === 403) {
        setLoading(false);
        alert(typeof data === "string" ? data : JSON.stringify(data));
        return;
      }

      alert("Product added successfully!");
      setFormData({
        name: "",
        description: "",
        price: "",
        countInStock: "",
        imageUrl: "",
      });
      setLoading(false);
    },
    [formData],
  );

  if (loading) return <h1>Loading...</h1>;

  return (
    <div className="admin-add-product-container">
      <div className="admin-form-wrapper">
        <div className="admin-header">
          <button onClick={() => push("/")} className="back-btn">
            <i className="fas fa-arrow-circle-left fa-3x"></i>
          </button>
          <h1>Add Product</h1>
        </div>

        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-group">
            <label htmlFor="name">Product Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter product name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Enter product description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              required
            ></textarea>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="price">Price</label>
              <input
                type="number"
                id="price"
                name="price"
                placeholder="Enter price"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="countInStock">Stock Count</label>
              <input
                type="number"
                id="countInStock"
                name="countInStock"
                placeholder="Enter stock count"
                value={formData.countInStock}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="imageUrl">Image URL</label>
            <input
              type="text"
              id="imageUrl"
              name="imageUrl"
              placeholder="Enter image URL"
              value={formData.imageUrl}
              onChange={handleChange}
              required
            />
          </div>

          {formData.imageUrl && (
            <div className="image-preview">
              <img src={formData.imageUrl} alt="Preview" />
            </div>
          )}

          <button type="submit" className="submit-btn">
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminAddProduct;
