const express = require('express')
const { createUser, getAllUsers, updateUser, getUser } = require('../controller/authController')
const upload = require('../confiq/multer')

const router = express.Router()

// router.post("/login", login)
// router.post("/register", register)
// router.get("/getUsers", getAllUsers)


router.post("/create-user", upload.single("profile"), createUser)

router.get('/get-all-user', getAllUsers)
router.put('/update-user/:id', updateUser)
router.get('/get-user/:id', getUser)

module.exports = router