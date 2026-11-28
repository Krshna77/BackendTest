const express = require('express')
const cookieParser = require("cookie-parser");
const errorMiddleware = require("./middlewares/error.middleware")
const signUpRouter = require("./routes/auth.routes")
const productRoutes = require("./routes/product.routes")


const app = express()



app.use(cookieParser());
app.use(express.json())
app.use('/api/auth', signUpRouter)
app.use("/api/product", productRoutes);

app.use(errorMiddleware);
module.exports = app