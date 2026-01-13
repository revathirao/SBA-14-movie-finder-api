require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3001;
const usersRouter = require("./routes/users-router");

app.use(express.json());
app.use(express.urlencoded());

app.use("/api/users", usersRouter);

app.get("/", (req, res) => {
   res.send("<h1>Welcome to my API!</h1>");
});

app.listen(PORT, () => {
   console.log(`Server is running on http://localhost:${PORT}`);
});
