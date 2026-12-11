const express = require("express");

const userRoutes = require("./event-ticketing-task/routes/userRoutes");
const eventRoutes = require("./event-ticketing-task/routes/eventRoutes");
const ticketRoutes = require("./event-ticketing-task/routes/ticketRoutes");

const app = express();

app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/tickets", ticketRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Event Ticketing API is working"
    });
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});