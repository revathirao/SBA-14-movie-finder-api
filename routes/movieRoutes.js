const express = require("express"); // // Import the Express library

// Create a new router object from Express
// This allows us to define routes separately from the main app
const router = express.Router();

// Import the movieController which contains the handler functions
// searchMovies and getMovieDetails
const movieController = require("../controllers/movieController");

// Define a GET route for searching movies by title
// URL example: /search?title=batman
// When a GET request is made to /search, the searchMovies function is called
router.get("/search", movieController.searchMovies);

// Define a GET route for getting movie details by ID (IMDB ID)
// URL example: /movies/tt0372784
// When a GET request is made to /movies/:id, the getMovieDetails function is called
router.get("/movies/:id", movieController.getMovieDetails);

// Export the router so it can be used in the main Express app
module.exports = router;
