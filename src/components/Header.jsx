import { Link, useNavigate } from "react-router-dom";
import {
  SearchOutlined,
  ShoppingCartOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useState, useRef, useEffect } from "react";

function Header() {
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    setShowDropdown(false);
    navigate("/login");
  };

  const handleSettings = () => {
    setShowDropdown(false);
    navigate("/settings");
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  return (
    <header className="header">
      <div className="header__content">
        <Link to="/" className="header__logo">
          <span className="logo__smile">a</span>mazon
        </Link>
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
          }}
        >
          <input
            style={{
              height: "40px",
              width: "300px",
              borderRadius: "20px",
              border: "1px solid #ccc",
              padding: "0 40px 0 20px",
            }}
            type="text"
            placeholder="Search Product"
          />
          <SearchOutlined
            style={{
              position: "absolute",
              right: "15px",
              fontSize: "20px",
              color: "#888",
              pointerEvents: "none",
            }}
          />
        </div>
        <nav className="header__nav">
          <Link to="/" className="nav__link">
            Home
          </Link>
          <a
            className="nav__link"
            href="https://amazon.com"
            target="_blank"
            rel="noreferrer"
          >
            Visit Amazon
          </a>
          <Link
            to="/cart"
            className="nav__link"
            style={{ display: "flex", alignItems: "center" }}
          >
            <ShoppingCartOutlined style={{ fontSize: "22px" }} />
          </Link>
          <div style={{ position: "relative" }} ref={dropdownRef}>
            <button
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "0 10px",
                display: "flex",
                alignItems: "center",
              }}
              onClick={() => setShowDropdown((prev) => !prev)}
            >
              <UserOutlined style={{ fontSize: "22px", color: "#fff" }} />
            </button>
            {showDropdown && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: "110%",
                  background: "#000000ff",
                  color: "#ffffffff",
                  borderRadius: "8px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                  minWidth: "120px",
                  zIndex: 100,
                }}
              >
                <button
                  style={{
                    width: "100%",
                    padding: "10px 16px",
                    background: "none",
                    border: "none",
                    textAlign: "left",
                    cursor: "pointer",
                    fontWeight: "600",
                  }}
                  onClick={handleSettings}
                >
                  Settings
                </button>
                <button
                  style={{
                    width: "100%",
                    padding: "10px 16px",
                    background: "none",
                    border: "none",
                    textAlign: "left",
                    cursor: "pointer",
                    fontWeight: "600",
                  }}
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
