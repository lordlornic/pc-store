import { Link } from "react-router-dom";

function ProductCard({
  id,
  name,
  price,
  category,
  image,
  rating,
  reviews,
  stock,
  onAddToCart,
  onAddFavorite,
}) {

  const product = {
    id,
    name,
    price,
    category,
    image,
    rating,
    reviews,
    stock,
  };

  return (
    <div className="product-card">

      <button
        className="fav-btn"
        onClick={() => onAddFavorite(product)}
      >
        ❤️
      </button>

      <Link to={`/product/${id}`}>

        <img
          src={image}
          alt={name}
        />

      </Link>

      <div className="product-info">

        <span className="category-badge">
          {category}
        </span>

        <h2 className="product-title">
          {name}
        </h2>

        <p className="rating">
          ⭐ {rating} ({reviews})
        </p>

        {stock > 10 ? (
          <p className="stock in-stock">
            🟢 متوفر
          </p>
        ) : stock > 0 ? (
          <p className="stock low-stock">
            🟡 كمية محدودة
          </p>
        ) : (
          <p className="stock out-stock">
            🔴 نفد المخزون
          </p>
        )}

        <div className="product-price">
          {price} ر.س
        </div>

        <button
          className="buy-btn"
          disabled={stock === 0}
          onClick={() => onAddToCart(product)}
        >
          {stock === 0 ? "نفد المخزون" : "أضف للسلة 🛒"}
        </button>

      </div>

    </div>
  );
}

export default ProductCard;