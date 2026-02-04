const { read_file, write_file } = require("../api/file-system")
const { v4 } = require("uuid")

const getAllProducts = (req, res) => {
    try {
        const fileData = read_file("products.json")
        res.status(200).json(fileData)
    } catch {
        res.status(500).json({
            message: error.message
        })
    }
}

const getOneProduct = (req, res) => {
    try {
        const fileData = read_file("products.json")
        const { id } = req.params

        foundedProduct = fileData.forEach((item) => item.id === id)

        if (!foundedProduct) {
            res.status(500).json({
                message: "Mahsulot topilmadi ❌"
            })
        }

        res.status(200).json(foundedProduct)
    } catch {
        res.status(500).json({
            message: error.message
        })
    }
}

const addProduct = (req, res) => {
    try {
        const fileData = read_file("products.json")
        const { name, desc } = req.body

        console.log(req.user);
        

        fileData.push({
            id: v4(),
            name,
            desc
        })

        write_file("products.json", fileData)
        res.status(200).json({
            message: "Qo'shildi ✅"
        })
    } catch {
        res.status(500).json({
            message: error.message
        })
    }
}

const updateProduct = (req, res) => {
    try {
        const fileData = read_file("products.json")
        const { name, desc } = req.body
        const { id } = req.params

        const foundedProduct = fileData.find((item) => item.id === id)

        if (!foundedProduct) {
            return res.status(404).json({
                message: "Bunday mahsulot yo'q"
            })
        }

        fileData.forEach((item) => {
            if (item.id === id) {
                item.name = name ? name : item.name
                item.desc = desc ? desc : item.desc
            }
        })

        write_file("products.json", fileData)
        res.status(200).json({
            message: "Yangilandi ✅"
        })  
        
    }catch{
        res.status(500).json({
            message: error.message
        })
    }
}

const deleteProduct = (req, res) => {
    try {
        const fileData = read_file("products.json")
        const { id } = req.params

        const foundedProduct = fileData.find((item) => item.id === id)

        if (!foundedProduct) {
            return res.status(404).json({
                message: "Bunday mahsulot yo'q"
            })
        }

        fileData.forEach((item, index) => {
            if (item.id === id) {
                fileData.splice(index, 1)
            }
        })

        write_file("products.json", fileData)
        res.status(200).json({
            message: "O'chirildi ✅"
        })
        
    }catch{
        res.status(500).json({
            message: error.message
        })
    }
}

module.exports = {
    getAllProducts,
    getOneProduct,
    addProduct,
    updateProduct,
    deleteProduct
}