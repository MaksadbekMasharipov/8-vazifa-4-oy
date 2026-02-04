const express = require("express")
const  cors = require("cors")
const authRouter = require("./router/auth.routes")
const productRouter = require("./router/product.routes")
require("dotenv").config()

const app = express()
const PORT = process.env.PORT || 3000
app.use(express.json())
app.use(cors())


// router
app.use(authRouter)
app.use(productRouter)

app.listen(PORT, () => {
    console.log(PORT);
    
})