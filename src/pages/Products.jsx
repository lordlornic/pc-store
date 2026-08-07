import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import SearchFilter from "../components/SearchFilter";
import defaultProducts from "../data/products";
import { useCart } from "../context/CartContext";
import "../styles/products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  // استدعاء دوال السلة والمفضلة من الـ Context مباشرة
  const { addToCart, addFavorite } = useCart();

  useEffect(() => {
    const savedProducts = localStorage.getItem("products");
    const adminProducts = savedProducts ? JSON.parse(savedProducts) : [];

    setProducts([...defaultProducts, ...adminProducts]);
  }, []);

  const filteredProducts = products.filter((product) => {
    const nameMatch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch =
      category === "" || product.category === category;

    return nameMatch && categoryMatch;
  });

  return (
    <section className="products-page">
      <h1>🖥️ متجر القطع</h1>

      <SearchFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />

      <div className="products">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
            onAddToCart={addToCart}
            onAddFavorite={addFavorite}
          />
        ))}
      </div>
    </section>
  );
}

export default Products;