import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div
      style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}
    >
      {/* Login form */}
      <main
        className="container"
        style={{
          maxWidth: 400,
          margin: "0 auto",
          marginTop: "80px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <h1 className="section-title">Login</h1>
        <form
          onSubmit={handleLogin}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            background: "#fff3e0",
            padding: "2rem",
            borderRadius: "12px",
            width: "100%",
            boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
          }}
        >
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "16px",
            }}
          />
          <button
            type="submit"
            style={{
              background: "#ff9900",
              color: "#111",
              padding: "10px",
              borderRadius: "8px",
              fontWeight: "700",
              fontSize: "16px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </form>
      </main>
    </div>
  );
}

export default Login;
