const { Router } = require("express")
const { register, login, changeUserRole } = require("../controller/auth.controller")

const authorization = require("../middleware/authorization")

const authRouter = Router()

authRouter.post("/register", register)
authRouter.post("/login", login)

// 🔐 faqat superadmin
authRouter.put(
  "/change-role/:id",
  authorization,
  changeUserRole
)

module.exports = authRouter
