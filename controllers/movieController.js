// Importing the axios instance configured for OMDB API requests
const omdbApiClient = require("../services/api-client");

/**
 * searchMovies function
 * Handles GET requests to search movies by title using the OMDB API.
 * - Extracts 'title' from the query parameters.
 * - Validates if 'title' is provided.
 * - Sends a request to OMDB API with the title and API key.
 * - Returns the data from OMDB to the client.
 * - Handles errors gracefully (API errors or network issues).
 */
async function searchMovies(req, res) {
   // Destructure 'title' from the query parameters of the request
   const { title } = req.query;

   // If title is missing in query, respond with 400 Bad Request
   if (!title) {
      return res.status(400).json({
         error: "Title query parameter is required",
      });
   }
   try {
      // Make a GET request to the OMDB API using axios instance
      // Sends title as 's' and uses API key from environment variables
      const response = await omdbApiClient.get("/", {
         params: {
            s: title, // 's' parameter is for searching movies by title
            apikey: process.env.OMDB_API_KEY, // API key for OMDB
         },
      });

      // const response = await omdbApiClient.get(
      //    `/?apikey=${process.env.OMDB_API_KEY}&s=${title}`
      // ); //had this just for testing

      // Send the JSON response data from OMDB API to the client
      res.json(response.data);
   } catch (error) {
      // If OMDB API responds with an error (like 404, 401, etc.)
      if (error.response) {
         console.error(
            "API Error:",
            error.response.status,
            error.response.data
         );
         res.status(error.response.status).json({
            message: "An API error has occurred.",
         });
      } else {
         // If network error occurs (like no internet, timeout, etc.)
         console.error("Network Error:", error.message);
         res.status(502).json({ message: "A Network error has occurred." });
      }
   }
}

/**
 * getMovieDetails function
 * Handles GET requests to fetch movie details by movie ID (imdbID) using the OMDB API.
 * - Extracts 'id' from route parameters.
 * - Sends a request to OMDB API with the movie ID and API key.
 * - Returns the movie details from OMDB to the client.
 * - Handles errors gracefully (API errors or network issues).
 */
async function getMovieDetails(req, res) {
   // Destructure 'id' from the route parameters of the request
   const { id } = req.params;

   try {
      // Make a GET request to OMDB API to get movie details by ID
      const response = await omdbApiClient.get("/", {
         params: {
            i: id, // 'i' parameter is for getting details by IMDB ID
            apikey: process.env.OMDB_API_KEY,
         },
      });
      // Send the JSON response data from OMDB API to the client
      res.json(response.data);
   } catch (error) {
      // If OMDB API responds with an error (like 404, 401, etc.)
      if (error.response) {
         console.error(
            "API Error:",
            error.response.status,
            error.response.data
         );
         res.status(error.response.status).json({
            message: "An API error has occurred.",
         });
      } else {
         // If network error occurs (like no internet, timeout, etc.)
         console.error("Network Error:", error.message);
         res.status(502).json({ message: "A Network error has occurred." });
      }
   }
}

// Export both functions so they can be used in routes
module.exports = {
   searchMovies,
   getMovieDetails,
};
