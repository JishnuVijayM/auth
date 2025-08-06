1. npm init -y
2. npm i express
3. create server.js

const express = require("express")

const app = express()
const PORT = 5000

app.use(express.json())

app.get("/", (req, res) => {
res.send("Hello")
})

app.post("/login", (req, res) => {
const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).send("provide data")
    }

    if(password.length < 4){
        return res.status(400).send("weak password")
    }

    return res.status(200).send("login success")

})

app.listen(PORT, () => {
console.log("listen :", PORT);
})

---

npm install mongoose

mongoose.connect('mongodb://localhost:27017/myDatabaseName')
.then(() => console.log('MongoDB Connected'))
.catch((err) => console.error('MongoDB connection error:', err));

---

const mongoose = require('mongoose');

// Define the schema
const userSchema = new mongoose.Schema({
name: {
type: String,
required: true,
trim: true
},
email: {
type: String,
required: true,
unique: true
},
age: {
type: Number,
default: 18
},
});

// Create the model
const User = mongoose.model('User', userSchema);

// Export the model
module.exports = User;

---

const newUser = new User({ name, email, password });
const savedUser = await newUser.save();

            await User.create({
            userName,
            email,
            password: hashedPassword,
            role,
            country,
            gender,
            dateOfBirth,
            phone
        });
