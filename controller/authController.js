const User = require('../models/userModel')

exports.createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "provide a valid data" })
        }

        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        const existingUser = await User.findOne({ email })

        if (existingUser) {
            return res.status(409).json({ message: "email already in use" })
        }

        const updateUser = {
            name,
            email,
            password,
            profile: `/uploads/${req.file.filename}`,
        }

        await User.create(updateUser)

        return res.status(201).json({ message: "register successfully" })

    } catch (error) {
        return res.status(500).json({ message: "reg error", error: error.message })
    }
}


exports.getAllUsers = async (req, res) => {
    try {

        const userData = await User.find()

        if (userData.length === 0) {
            return res.status(404).json({ message: "data not found" })
        }

        return res.status(200).json({ message: "user fetched successfully", data: userData })

    } catch (error) {
        return res.status(500).json({ message: "fetching error", error: error.message })
    }
}

exports.getUser = async (req, res) => {
    try {

        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ message: "id not found" })
        }

        const userData = await User.findById(id)

        if (!userData) {
            return res.status(404).json({ message: "data not found" })
        }

        return res.status(200).json({ message: "user fetched successfully", data: userData })

    } catch (error) {
        return res.status(500).json({ message: "fetching error", error: error.message })
    }
}

exports.updateUser = async (req, res) => {
    try {

        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ message: "provide id" })
        }

        const user = await User.findByIdAndUpdate(id, req.body, { new: true })

        if (!user) {
            return res.status(404).json({ message: "user not found" })
        }

        res.status(200).json({ message: "user updated successfully" })


    } catch (error) {
        return res.status(500).json({ message: "updating user error", error: error.message })
    }
}











// exports.updateUser = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const user = await User.findByIdAndUpdate(id, req.body, { new: true })

//         if(!user){
//             return res.status(404).json({ message: "Users not found" })
//         }
//     } catch (error) {
//     }
// }

// const Company = require('../models/userModel')


// exports.createCompany = async () => {
//     try {

//         const { name, email } = req.body;

//         if (!name || !email) {
//             return res.status(400).json({ message: "Valid" })
//         }

//         const existingCompany = await Company.findOne({ email })

//         if (existingCompany) {
//             return res.status(409).json({ message: "email already in use" })
//         }

//         const updatedCompny = {
//             name,
//             email
//         }

//         await Company.create(updatedCompny)

//         return res.status(201).json({ message: "register successfull" })


//     } catch (error) {
//         return res.status(500).json({ message: "register unsuccessfull" , error : error.message })
//     }
// }