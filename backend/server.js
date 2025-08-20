const express = require("express");
const cors = require("cors");
const { Firestore } = require("@google-cloud/firestore");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Firebase configuration from environment variables
const firebaseCredentials = {
  type: process.env.FIREBASE_TYPE,
  project_id: process.env.FIREBASE_PROJECT_ID,
  private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID,
  private_key: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
  client_email: process.env.FIREBASE_CLIENT_EMAIL,
  client_id: process.env.FIREBASE_CLIENT_ID,
  auth_uri: process.env.FIREBASE_AUTH_URI,
  token_uri: process.env.FIREBASE_TOKEN_URI,
  auth_provider_x509_cert_url: process.env.FIREBASE_AUTH_PROVIDER_X509_CERT_URL,
  client_x509_cert_url: process.env.FIREBASE_CLIENT_X509_CERT_URL,
};

// Initialize Firestore
const db = new Firestore({
  projectId: process.env.FIREBASE_PROJECT_ID,
  credentials: firebaseCredentials,
});

// Routes

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

// Submit quote request
app.post("/api/quotes", async (req, res) => {
  try {
    const quoteData = {
      ...req.body,
      timestamp: new Date(),
    };

    const docRef = await db.collection("quotes").add(quoteData);

    res.status(201).json({
      success: true,
      message: "Quote request submitted successfully",
      id: docRef.id,
    });
  } catch (error) {
    console.error("Error submitting quote:", error);
    res.status(500).json({
      success: false,
      message: "Failed to submit quote request",
      error: error.message,
    });
  }
});

// Get all quote requests
app.get("/api/quotes", async (req, res) => {
  try {
    const snapshot = await db
      .collection("quotes")
      .orderBy("timestamp", "desc")
      .get();
    const quotes = [];

    snapshot.forEach((doc) => {
      quotes.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    res.json({
      success: true,
      data: quotes,
    });
  } catch (error) {
    console.error("Error fetching quotes:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch quote requests",
      error: error.message,
    });
  }
});

// Delete quote request
app.delete("/api/quotes/:id", async (req, res) => {
  try {
    await db.collection("quotes").doc(req.params.id).delete();

    res.json({
      success: true,
      message: "Quote request deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting quote:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete quote request",
      error: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
