require("dotenv").config();

const express = require("express");

const userRoutes = require("./task/routes/userRoutes");
const eventRoutes = require("./task/routes/eventRoutes");
const ticketRoutes = require("./task/routes/ticketRoutes");
const reviewRoutes = require("./task/routes/reviewRoutes");
const categoryRoutes = require("./task/routes/categoryRoutes");
const productRoutes = require("./task/routes/productRoutes");

const app = express();

app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Event Ticketing API is working"
    });
});

// Global error-handling middleware
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        error: err.message || "Internal Server Error"
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});