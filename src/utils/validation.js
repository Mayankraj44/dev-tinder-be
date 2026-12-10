const validator = require('validator');
const validationSignUpData=(req)=>{
    const {firstName,lastName,emailId,password,age,gender} = req.body;
    if(!firstName || !lastName || !emailId || !password || !age || !gender){
        throw new Error('All fields are required')
    } 
    if(!validator.isEmail(emailId)){
        throw new Error('Invalid email')
    }
    if(!validator.isStrongPassword(password)){
        throw new Error('Not a strong password')
    }   
    if(Number(age)<18){
        throw new Error("Age should be greater than 18")
    }
}

module.exports = {validationSignUpData}