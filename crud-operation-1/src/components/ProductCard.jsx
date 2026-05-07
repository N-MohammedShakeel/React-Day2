import { useState } from "react";
import "../App.css";

const ProductCard = ({
  id,
  imageUrl,
  name,
  category,
  price,
  rating,
  quantity,
  remove,
  update,
}) => {
  const [newPrice, setNewPrice] = useState(price);

  return (
    <div className="product-card">
      <div className="image-container">
        <img src={imageUrl} alt={name} className="product-image" />
        <span className="category">{category}</span>
        <button className="delete-btn" onClick={() => remove(id)}>
          delete
        </button>
      </div>

      <div className="product-info">
        <div className="product-header">
          <h1 className="product-name">{name}</h1>
          <span className="product-price">{price}</span>
        </div>

        <div className="product-details">
          <span className="rating">rating: {rating}</span>
          <span className="quantity">Stock: {quantity}</span>
        </div>
      </div>

      <div className="input-box">
        <label htmlFor="price">Price</label>
        <input
          type="number"
          name="price"
          placeholder="Enter price"
          value={newPrice}
          onChange={(e) => setNewPrice(e.target.value)}
        />
      </div>
      <button onClick={() => update(id, newPrice)}>Update Product</button>
    </div>
  );
};

export default ProductCard;
