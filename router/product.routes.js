const {Router} = require("express")
const {getAllProducts, getOneProduct, addProduct, updateProduct, deleteProduct } = require("../controller/product.controller")
const authorization = require("../middleware/authorization")
const productRouter = Router()

productRouter.get("/get_all_products", getAllProducts)
productRouter.get("/get_one_product/:id", getOneProduct)
productRouter.post("/add_product", authorization, addProduct)
productRouter.put("/update_product/:id", authorization, updateProduct)
productRouter.delete("/delete_product/:id", authorization, deleteProduct)


module.exports = productRouter