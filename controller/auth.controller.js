const { read_file, write_file } = require("../api/file-system")
const {v4} = require("uuid")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const register = async (req, res) => {
    try {
        const {username, email, password} = req.body

        if (!username || !email || !password) {
            return res.status(400).json({
                message: "Hammasini to'liq kiriting"
            })
        }

        const fileData = read_file("auth.json")


        const foundedEmail = fileData.find((item) => item.email === email)

        if (foundedEmail) {
            return res.status(400).json({
                message: "Bu email oldin ro'yxatdan o'tgan"
            })
        }

        const hash = await bcrypt.hash(password, 12)

        fileData.push({
            id : v4(),
            username,
            email,
            password: hash,
            role: "user"
        })

        write_file("auth.json", fileData)
        res.status(200).json({
            message: "Muvaffaqiyatli yaratildi"
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

const login = async (req, res) => {
    try {
        const {email, password} = req.body

        if ( !email || !password) {
            return res.status(400).json({
                message: "Hammasini to'liq kiriting"
            })
        }

        const fileData = read_file("auth.json")

        const foundedEmail = fileData.find((item) => item.email === email)

        if (!foundedEmail) {
            return res.status(400).json({
                message: "Bunday email topilmadi"
            })
        }

        const check = await bcrypt.compare(password, foundedEmail.password)

        if (check) {
            const payload = {id: foundedEmail.id, email: foundedEmail.email, role: foundedEmail.role}
            const token = jwt.sign(payload, process.env.SEKRET_KEY, {expiresIn: "1h"})

            res.status(200).json({
                message: "Muvvafaqiyatli login",
                token
            })
        }else{
            res.status(401).json({
                message: "Parol xato!"
            })
        } 
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


const changeUserRole = (req, res) => {
    try {
        const { id } = req.params; // kimni o'zgartiramiz
        const { role } = req.body; // admin yoki user

        // faqat admin yoki user bo'lishi mumkin
        if (!["admin", "user"].includes(role)) {
            return res.status(400).json({
                message: "Role faqat admin yoki user bo'lishi mumkin"
            });
        }

        const fileData = read_file("auth.json");
        const targetUser = fileData.find(item => item.id === id);

        if (!targetUser) {
            return res.status(404).json({
                message: "User topilmadi"
            });
        }

        // ❗ superadminni o'zgartirish mumkin emas
        if (targetUser.role === "superadmin") {
            return res.status(403).json({
                message: "Superadminni o'zgartirib bo'lmaydi"
            });
        }

        // ❗ superadmin o'zini o'zi o'zgartira olmaydi
        if (req.user.id === id) {
            return res.status(403).json({
                message: "O'zingni o'zgartira olmaysan"
            });
        }

        targetUser.role = role;
        write_file("auth.json", fileData);

        res.status(200).json({
            message: "Role muvaffaqiyatli o'zgartirildi",
            userId: id,
            newRole: role
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
``

module.exports = { 
    register,
    login,
    changeUserRole
}