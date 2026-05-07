import { useState } from "react";

const ProductCard = ({ product, remove, update }) => {
  const [newPrice, setNewPrice] = useState(product.price);
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img
          src={product.images}
          alt={product.title}
          className="product-image"
        />

        <span className="category-badge">{product.category}</span>
        <div className="button-container">
          <button className="delete-btn" onClick={() => remove(product.id)}>
            delete
          </button>
          <div className="input-box">
            <label className="new-price-label" for="price">
              Price
            </label>
            <input
              className="new-price-input"
              type="number"
              name="price"
              placeholder="Enter price"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
            />
          </div>
          <button
            className="update-btn"
            onClick={() => update(product.id, newPrice)}
          >
            Update Product
          </button>
        </div>
      </div>

      <div className="product-content">
        <div className="product-details">
          <h2>{product.title}</h2>

          <p className="description">{product.description}</p>
        </div>

        <div className="price-section">
          <h3>${product.price}</h3>

          <span className="discount">{product.discountPercentage}% OFF</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
