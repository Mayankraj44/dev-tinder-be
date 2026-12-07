const express = require('express');
const { isAdminAuthenticated, isUserAuthenticated } = require('./middlewares/auth');
const connectDB = require('./config/database');
const UserModel = require('./models/user');
require('dotenv').config();
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.post('/signup', async (req, res) => {
    console.log(req.body)
    // Handle signup logic here
    try{
        const user = new UserModel(req.body)
        await user.save();
        res.send({message: "Signup successful"})
    }
    catch(err){
        console.error("Error during signup:", err);
        res.status(500).send({message: err.message || 'Internal Server Error'});
    }
});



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