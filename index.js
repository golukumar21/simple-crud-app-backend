const express = require("express");
const mongoose = require("mongoose");
const dns = require("dns");
dns.setServers(["1.1.1.1", "1.0.0.1"]);
const Product = require("./models/poduct.model.js");
const productRoute = require("./routes/product.route.js");
const app = express();

// Middleware configuration
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use("/api/products", productRoute);

app.get("/", (req, res) => {
  res.send("Hello from Node API Server Updated");
});

mongoose
  .connect(
    "mongodb+srv://golukumar21_db_user:RFnHMkHICyxcQ9fy@backenddb.i2pgl8j.mongodb.net/Node-API?appName=BackendDB",
  )
  .then(() => {
    app.listen(3000, () => {
      console.log("Connected to database!");
      console.log("Server is running on port 3000");
    });
  })
  .catch((err) => console.log("Connection Failed!", err));
