const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const booksRouter = require("./routes/bookRoutes");
const usersRouter = require("./routes/userRoutes");

const app = express();
app.use(express.json());

app.use("/books", booksRouter);
app.use("/users", usersRouter);

app.listen(process.env.PORT, "0.0.0.0", (err) => {
  console.log(`Server started at port ${process.env.PORT}`);
});

//! http://172.18.3.153:4444/users
