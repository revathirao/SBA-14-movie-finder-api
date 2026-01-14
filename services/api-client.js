// Import the axios library for making HTTP requests
const axios = require("axios");

// Create a new axios instance with default settings
// This instance will be used for all requests to the OMDB API
const omdbApiClient = axios.create({
   baseURL: "http://www.omdbapi.com/", ///Set the base URL for all requests
   // so only need to provide the endpoint ("/") and params later
});

// Export the configured axios instance so it can be reused in controllers
module.exports = omdbApiClient;
