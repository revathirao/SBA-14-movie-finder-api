const { param } = require("../routes/movieRoutes");
const omdbApiClient = require("../services/api-client");

async function searchMovies(req, res) {
   const { title } = req.query;
   if (!title) {
      return res.status(400).json({
         error: "Title query parameter is required",
      });
   }
   try {
      const response = await omdbApiClient.get("/", {
         params: {
            s: title,
            apikey: process.env.OMDB_API_KEY,
         },
      });
      res.json(response.data);
   } catch (error) {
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
         console.error("Network Error:", error.message);
         res.status(502).json({ message: "A Network error has occurred." });
      }
   }
}

async function getMovieDetails(req, res) {
   const { id } = req.params;

   try {
      const response = await omdbApiClient.get("/", {
         params: {
            i: id,
            apikey: process.env.OMDB_API_KEY,
         },
      });
      res.json(response.data);
   } catch (error) {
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
         console.error("Network Error:", error.message);
         res.status(502).json({ message: "A Network error has occurred." });
      }
   }
}

module.exports = {
   searchMovies,
   getMovieDetails,
};
