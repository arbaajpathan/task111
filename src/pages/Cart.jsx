import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart } = useContext(CartContext);

  return (
    <main className="container">
      <h1 className="section-title">Your Cart</h1>
      {cart.length === 0 ? (
        <div
          style={{
            background: "#fff3e0",
            color: "#ff9900",
            padding: "24px",
            borderRadius: "12px",
            textAlign: "center",
            marginBottom: "2rem",
            fontWeight: "600",
            fontSize: "18px",
          }}
        >
          Your cart is currently empty.
        </div>
      ) : (
        <div
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "12px",
            padding: "24px",
            marginBottom: "2rem",
          }}
        >
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cart.map((item, idx) => (
              <li
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom: "1px solid #eee",
                }}
              >
                <span style={{ fontWeight: 600 }}>{item.title}</span>
                <span style={{ color: "#ff9900", fontWeight: 700 }}>
                  ${item.price.toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <Link to="/" className="link">
        Continue shopping
      </Link>
    </main>
  );
}

export default Cart;
