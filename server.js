require("dotenv").config(); // Load environment variables from a .env file into process.env
const express = require("express"); // Import the Express library
const app = express(); // Create an instance of an Express application

// Set the port for the server to listen on
// If process.env.PORT is defined , use it; otherwise default to 3001
const PORT = process.env.PORT || 3001;

// Import the movie routes defined in routes/movieRoutes.js
const movieRoutes = require("./routes/movieRoutes");

// Middleware to parse incoming JSON request bodies
// This allows us to access req.body for POST/PUT requests
app.use(express.json());

// Middleware to parse URL-encoded request bodies (like form submissions)
app.use(express.urlencoded());

// Mount the movie routes under the "/api" path
// Example: /api/search or /api/movies/:id
app.use("/api", movieRoutes);

// Define a simple GET route for the root URL "/"
// Sends a welcome message to indicate the API is workin
app.get("/", (req, res) => {
   res.send("<h1>Welcome to my API!</h1>");
});

// Start the server and listen on the specified PORT
// Logs a message to the console once the server is running
app.listen(PORT, () => {
   console.log(`Server is running on http://localhost:${PORT}`);
});
