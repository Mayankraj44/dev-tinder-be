const express = require('express');
const bcrypt = require('bcrypt');
const { isAdminAuthenticated, userAuth } = require('./middlewares/auth');
const {validationSignUpData} = require('./utils/validation');
const connectDB = require('./config/database');
const UserModel = require('./models/user');
const cookieParser = require('cookie-parser');
const JWT = require('jsonwebtoken');
const { ONE_DAY,ONE_HOUR } = require('./constants/time');
require('dotenv').config();
const app = express();
app.use(express.json());
app.use(cookieParser());

const PORT = process.env.PORT || 3000;

app.post('/signup', async (req, res) => {
    // Handle signup logic here
    try{
        validationSignUpData(req);
        const {firstName,lastName,emailId,password,age,gender} = req.body;

        const hashPassword = await bcrypt.hash(password, 10); // Hash the password before saving

        const user = new UserModel({
            firstName,
            lastName,
            emailId,
            password:hashPassword,
            age,
            gender
        })
        await user.save();
        res.send({message: "Signup successful"})
    }
    catch(err){
        console.error("Error during signup:", err);
        res.status(400).send({message: err.message});
    }
});

app.post('/login', async (req, res) => {
    // Handle login logic here
    
    try{
        console.log(new Date(), "Login request received:");
        const {password, emailId} = req.body;
        // Check if email id exist or not 

        //if not throw an generic error saying invalid credentials instead of saying email id not found to avoid user enumeration attacks
        const user = await UserModel.findOne({emailId});
        if(!user){
            throw new Error('Invalid credentials');
        }
        // check if password is correct or not 
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if(!isPasswordCorrect){
            throw new Error('Invalid credentials');
        }
        const token = JWT.sign({userId:user._id}, process.env.JWT_SECRET, {expiresIn:ONE_DAY});
        res.cookie('jwt', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production',maxAge: ONE_DAY });
        res.send({message: "Login successful"})

    }
    catch(err){
        console.error("Error during login:", err);
        res.status(400).send({message: err.message});
    }
});

app.get('/profile', userAuth, async (req, res) => {

    try{
        const user = req.user;
        res.send(user);
    }
    catch(err){
        console.error("Error fetching profile:", err);
        res.status(401).send({message: err.message});
    }
})



app.use('/',(err, req, res, next) => {
    console.error("2 error handler:", err.stack|| err.message);
    res.status(err.code || 500).send(err.message || 'Something broke!');
})
// if path is not provided path in error middleware defaults to '/'

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port http://localhost:${PORT}`);
    })
}).catch((error) => {
    console.error("Failed to connect to the database:", error);
});