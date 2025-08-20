import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

// Static admin credentials
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "password123";

function AdminComponent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (isLoggedIn) {
      fetchQuotes();
    }
  }, [isLoggedIn]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      loginData.username === ADMIN_USERNAME &&
      loginData.password === ADMIN_PASSWORD
    ) {
      setIsLoggedIn(true);
      setMessage("");
    } else {
      setMessage("Invalid username or password");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginData({ username: "", password: "" });
  };

  const fetchQuotes = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/quotes`);
      setQuotes(response.data.data);
    } catch (error) {
      setMessage("Failed to fetch quotes");
    }
    setLoading(false);
  };

  const deleteQuote = async (id) => {
    if (window.confirm("Are you sure you want to delete this quote?")) {
      try {
        await axios.delete(`${API_URL}/quotes/${id}`);
        setMessage("Quote deleted successfully!");
        fetchQuotes();
        setTimeout(() => setMessage(""), 3000);
      } catch (error) {
        setMessage("Failed to delete quote");
      }
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return "N/A";
    const date = new Date(
      timestamp.seconds ? timestamp.seconds * 1000 : timestamp
    );
    return date.toLocaleDateString() + " " + date.toLocaleTimeString();
  };

  if (!isLoggedIn) {
    return (
      <div className="form-container">
        <h2>Admin Login</h2>

        {message && <div className="error">{message}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={loginData.username}
              onChange={(e) =>
                setLoginData({ ...loginData, username: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Login
          </button>
        </form>

        <div
          style={{
            marginTop: "20px",
            padding: "10px",
            backgroundColor: "#f0f0f0",
            borderRadius: "5px",
          }}
        >
          <p>
            <strong>Demo Credentials:</strong>
          </p>
          <p>Username: admin</p>
          <p>Password: password123</p>
        </div>
      </div>
    );
  }

  return (
    <div className="quotes-list">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2>Quote Requests</h2>
        <button onClick={handleLogout} className="action-btn delete-btn">
          Logout
        </button>
      </div>

      {message && (
        <div className={message.includes("successfully") ? "success" : "error"}>
          {message}
        </div>
      )}

      {loading && <div className="loading">Loading quotes...</div>}

      {!loading && quotes.length === 0 && <p>No quote requests found.</p>}

      {!loading &&
        quotes.length > 0 &&
        quotes.map((quote) => (
          <div key={quote.id} className="quote-item">
            <div className="quote-header">
              <div className="quote-name">{quote.name}</div>
              <div className="quote-detail">
                <strong>Submitted:</strong> {formatDate(quote.timestamp)}
              </div>
            </div>

            <div className="quote-details">
              <div className="quote-detail">
                <strong>Email:</strong> {quote.email}
              </div>
              <div className="quote-detail">
                <strong>Phone:</strong> {quote.phone || "N/A"}
              </div>
              <div className="quote-detail">
                <strong>Company:</strong> {quote.company || "N/A"}
              </div>
            </div>

            <div className="quote-detail">
              <strong>Project Description:</strong>
              <p>{quote.message}</p>
            </div>

            <div className="quote-actions">
              <button
                className="action-btn delete-btn"
                onClick={() => deleteQuote(quote.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
    </div>
  );
}

export default AdminComponent;
