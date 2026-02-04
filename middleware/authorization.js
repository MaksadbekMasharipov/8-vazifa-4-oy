const jwt = require("jsonwebtoken")


module.exports = async function (req, res, next) {
    try {
        const authorization = req.headers.authorization

        if (!authorization) {
            return res.status(400).json({
                message: "Token not found"
            })
        }

        const changeToken = authorization.split(" ")
        const bearer = authorization[0]
        const token = changeToken[1]

        if (!token) {
            return res.status(400).json({
                message: "Bearer token is required"
            })
        }

        const decode = jwt.verify(token, process.env.SEKRET_KEY)
        req.user = decode

        if (!["admin", "superadmin"].includes(req.user.role)) {
            return res.status(403).json({
                message: "Sizda bunday huquq yo'q"
            })
        }
        
        next()


    }catch(error) {
    return res.status(401).json({message: "Token yaroqsiz yoki xato!"})
}

}