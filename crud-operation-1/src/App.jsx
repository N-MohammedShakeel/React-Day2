import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";

const App = () => {
  const [originalProducts, setOriginalProducts] = useState([]);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("men's clothing");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((json) => {
        setOriginalProducts(json);
        setProducts(json);
        console.log(json);
      })
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    let filtered = originalProducts.filter((product) =>
      product.category.toLowerCase().includes(search.toLowerCase()),
    );
    setProducts(filtered);
  }, [search]);

  let handleSubmit = (e) => {
    e.preventDefault();

    let id = products.length + 1;

    let newProduct = {
      id: id,
      title: title,
      category: category,
      price: price,
      description: description,
      image: image,
      rating: {
        rate: 0,
        count: 0,
      },
    };
    let newProducts = [newProduct, ...originalProducts];
    setProducts(newProducts);
    setOriginalProducts(newProducts);

    setTitle("");
    setCategory("");
    setPrice("");
    setDescription("");
    setImage("");
    console.log(newProducts);
  };

  let handleRemove = (id) => {
    let filtered = originalProducts.filter((product) => product.id !== id);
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
    <div>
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

          <select name="category" onChange={(e) => setCategory(e.target.value)}>
            <option value="men's clothing">men's clothing</option>
            <option value="jewelery">jewelery</option>
            <option value="electronics">electronics</option>
            <option value="women's clothing">women's clothing</option>
          </select>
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
          <label for="image">image</label>
          <input
            type="text"
            name="image"
            placeholder="Enter image"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
        </div>
        <div className="input-box">
          <label for="description">description</label>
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
        <label for="category">Search by Category</label>
        <input
          type="text"
          name="category"
          placeholder="Enter Category"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="product-list">
        {products.length == 0
          ? "Loading..."
          : products.map((item) => {
              return (
                <ProductCard
                  key={item.id}
                  id={item.id}
                  imageUrl={item.image}
                  name={item.title}
                  category={item.category}
                  price={item.price}
                  rating={item.rating.rate}
                  quantity={item.rating.count}
                  remove={handleRemove}
                  update={handleUpdate}
                />
              );
            })}
      </div>
    </div>
  );
};

export default App;
