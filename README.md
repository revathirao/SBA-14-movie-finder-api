# Movie API

A simple Node.js and Express API to search movies and get movie details using the [OMDB API](http://www.omdbapi.com/).

## Features

-  Search movies by title (`/api/search?title=<movie-title>`)
-  Get detailed information about a movie by IMDB ID (`/api/movies/:id`)
-  Clean and structured JSON responses
-  Handles API and network errors gracefully

## Technologies Used

Node.js – Server-side JavaScript runtime used to build the backend API.
Express.js – Web framework for handling routes, requests, and responses.
Axios – HTTP client for making requests to the OMDB API.
dotenv – For managing environment variables like the OMDB API key and PORT.
EST API Principles – Used GET routes with query parameters (/search) and route parameters (/movies/:id).
Error Handling – Differentiated between API errors (from OMDB) and network errors.
Modular Code Structure – Organized code into controllers, routes, and services for maintainability.
Middleware – Used express.json() and express.urlencoded() to parse incoming requests.
Environment Configuration – Allowed flexibility for deployment by using process.env.PORT.
JSON Responses – Ensured clean, structured, minimal responses for easy consumption by clients.

## Project Structure

movie-api/
│
├── controllers/
│ └── movieController.js # Handles all logic for movie search and details
│
├── routes/
│ └── movieRoutes.js # Defines API routes and maps them to controller functions
│
├── services/
│ └── api-client.js # Configured Axios instance for OMDB API
│
├── .env # Environment variables (API key, PORT)
├── package.json # Project dependencies and scripts
├── package-lock.json # Automatically generated for npm dependency management
├── server.js # Main server file that initializes Express and mounts routes
└── README.md

## How to Run the Project

1. Clone the repository:

git clone <your-repo-url>
cd <your-repo-folder>

## Install Dependencies

npm init -y
npm install express
npm install dotenv
npm install --save-dev nodemon -locally then add this "dev": "nodemon server.js"
in package.jason under script
npm i axios

Create a .env file:
OMDB_API_KEY=your_api_key_here
PORT=3001

# Start the server:

npm run dev 0
The server will run at http://localhost:3001

 ## References
 https://github.com/axios/axios#request-config - for params
 https://axios-http.com/docs/req_config-- for get 