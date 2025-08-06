const Demo = require('../models/demoModel')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken')
require('dotenv').config()


exports.register = async (req, res) => {
    try {

        const { email, password } = req.body;

        const existingUser = await Demo.findOne({ email })

        if (existingUser) {
            return res.status(409).json({ message: "email already in use" })
        }

        //
        const hashedPassword = await bcrypt.hash(password, 8)

        const final = {
            email,
            password: hashedPassword
        }

        await Demo.create(final)

        return res.status(201).json({ message: "register successfully" })

    } catch (error) {
        return res.status(500).json({ message: "reg error", error: error.message })

    }
}


exports.login = async (req, res) => {
    try {

        const { email, password } = req.body;

        const existingUser = await Demo.findOne({ email })

        if (!existingUser) {
            return res.status(409).json({ message: "user not found" })
        }

        const match = await bcrypt.compare(password, existingUser.password)

        if (!match) {
            return res.status(400).json({ message: "password not match" })
        }

        const token = jwt.sign(
            {
                id: existingUser._id,
                email: existingUser.email
            },
            process.env.SECRET_KEY,
            {expiresIn : process.env.EXPRIRE_IN }
        )

        return res.status(201).json({ message: "login successfully", token })

    } catch (error) {
        return res.status(500).json({ message: "log error", error: error.message })

    }
}