import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import { ShoppingCartOutlined } from "@ant-design/icons";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useContext(CartContext);
  const [showMsg, setShowMsg] = useState(false);

  if (!product) {
    return (
      <main className="container">
        <p>Product not found.</p>
        <Link to="/" className="link">
          Back to home
        </Link>
      </main>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    setShowMsg(true);
    setTimeout(() => setShowMsg(false), 2000); // Hide after 2 seconds
  };

  return (
    <main className="container">
      {showMsg && (
        <div
          style={{
            background: "#ff9900",
            color: "#111",
            padding: "10px 20px",
            borderRadius: "8px",
            position: "fixed",
            top: "80px",
            right: "30px",
            zIndex: 1000,
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          }}
        >
          Product was added to cart successfully: <b>{product.title}</b>
        </div>
      )}
      <div className="product-detail">
        <div className="product-detail__media">
          <img
            src={product.image}
            alt={product.title}
            referrerPolicy="no-referrer"
            onError={(e) => {
              const svg = encodeURIComponent(
                `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>` +
                  `<rect width='100%' height='100%' fill='#111'/>` +
                  `<text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#888' font-size='24' font-family='Arial, sans-serif'>Image Unavailable</text>` +
                  `</svg>`
              );
              e.currentTarget.src = `data:image/svg+xml,${svg}`;
            }}
          />
        </div>
        <div className="product-detail__info">
          <h1 className="product-detail__title">{product.title}</h1>
          <p className="product-detail__category">
            Category: {product.category}
          </p>
          <p className="product-detail__rating">Rating: {product.rating}★</p>
          <p className="product-detail__price">${product.price.toFixed(2)}</p>
          <p className="product-detail__desc">{product.description}</p>
          <div className="product-detail__actions">
            <button onClick={handleAddToCart}>
              Add to Cart&nbsp;
              <ShoppingCartOutlined />
            </button>
            <Link to="/" className="link">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetail;
