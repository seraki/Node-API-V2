require("dotenv").config();
const express = require("express");
//const cors = require("cors");
const mongoose = require("mongoose");
const productRoute = require("./routes/productRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");
var cors = require("cors");
const ProductModel = require("./models/productModel");
const app = express();

//view of data formats used,json and form types(postman)
//test your APIs in postman
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(cors());

var corsOptions = {
  origin: process.env.FRONTEND,
  optionsSuccessStatus: 200, // some legacy browsers (IE11, various SmartTVs) choke on 204
};

//routes
app.use("/api/products", productRoute);

app.use(errorMiddleware);

app.listen(3000, () => {
  console.log("Node API app is running on port 3000");
});

mongoose.set("strictQuery", false);
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("connected to MongoDB");
  })
  .catch((error) => {
    console.log(error);
  });
