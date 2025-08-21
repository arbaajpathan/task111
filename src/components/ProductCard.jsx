import { Link } from "react-router-dom";
import GradientButton from "./GradientButton";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-card__image-wrap">
        <img
          src={product.image}
          alt={product.title}
          className="product-card__image"
        />
      </div>
      <div className="product-card__body">
        <h2 className="product-card__title">{product.title}</h2>
        <div className="product-card__meta">
          <span className="product-card__price">
            ${product.price.toFixed(2)}
          </span>
          <span className="product-card__rating">{product.rating}★</span>
        </div>

        <div style={{ marginTop: "auto" }}>
          <Link to={`/product/${product.id}`}>
            <GradientButton style={{ width: "100%" }}>
              View Details
            </GradientButton>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
