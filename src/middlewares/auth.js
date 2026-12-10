const JWT = require('jsonwebtoken');
const UserModel = require('../models/user');

const isAdminAuthenticated = (req, res, next) => {
    console.log('Admin middleware');
    const isAdmin = false; // Replace with your actual admin check logic
    if (!isAdmin) {
        next({ code: 401, message: 'Unauthorized admin' });
        console.log('After first next()');
    }
    else{
        next();
    }
}

const userAuth = async (req, res, next) => {
    try{
        const jwtCookie = req.cookies.jwt;
        if(!jwtCookie){
            throw new Error('Unauthorized access');
        }
        const decoded = JWT.verify(jwtCookie, process.env.JWT_SECRET);
        console.log(decoded);
        if(!decoded || !decoded.userId){
            throw new Error('Unauthorized access');
        }
        const user = await UserModel.findById(decoded.userId);
        if(!user){
            throw new Error('User not found');
        }
        req.user = user;
        next()
    }
    catch(err){
        console.error("Error in user authentication:",err);
        res.status(401).send({message: err.message});
    }
}

module.exports = {
    userAuth,
    isAdminAuthenticated
}