import { useState } from "react";
import "./App.css";
import ProductCard from "./components/ProductCard";
import { useEffect } from "react";

export default function App() {
  const [originalProducts, setOriginalProducts] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [discount, setDiscount] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((json) => {
        setProducts(json.products);
        setOriginalProducts(json.products);
        setLoading(false);
        console.log(json);
      })
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    let filtered = originalProducts.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase()),
    );
    setProducts(filtered);
  }, [search]);

  let handleSubmit = (e) => {
    e.preventDefault();
    let newProduct = {
      title,
      thumbnail: image,
      price,
      description,
      category,
      discount,
    };

    let newProducts = [newProduct, ...products];
    setProducts(newProducts);
    setOriginalProducts(newProducts);
  };

  let handleRemove = (id) => {
    let filtered = originalProducts.filter((product) => product.id != id);
    setProducts(filtered);
    setOriginalProducts(filtered);
  };

  let handleUpdate = (id, newPrice) => {
    const updatedProduct = originalProducts.map((p) => {
      return p.id == id ? { ...p, price: newPrice } : p;
    });

    setProducts(updatedProduct);
    setOriginalProducts(updatedProduct);
  };

  return (
    <div className="app">
      <header className="title">
        <h1>Products</h1>
      </header>

      <form onSubmit={handleSubmit} className="form">
        <div className="input-box">
          <label for="title">Title</label>
          <input
            type="text"
            name="title"
            placeholder="Enter title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="input-box">
          <label for="category">Category</label>
          <input
            type="text"
            name="category"
            placeholder="Enter category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>
        <div className="input-box">
          <label for="price">Price</label>
          <input
            type="number"
            name="price"
            placeholder="Enter price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>
        <div className="input-box">
          <label for="discount">Discount</label>
          <input
            type="number"
            name="discount"
            placeholder="Enter discount"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
          />
        </div>
        <div className="input-box">
          <label for="image">Image</label>
          <input
            type="text"
            name="image"
            placeholder="Enter image"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
        </div>
        <div className="input-box">
          <label for="description">Description</label>
          <input
            type="text"
            name="description"
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button type="submit">Add Product</button>
      </form>

      <div className="search">
        <label for="category">Search</label>
        <input
          type="text"
          name="category"
          placeholder="Enter Category"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="product-list">
        {loading
          ? "Loading..."
          : products.map((product) => {
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  remove={handleRemove}
                  update={handleUpdate}
                />
              );
            })}
      </div>
    </div>
  );
}
