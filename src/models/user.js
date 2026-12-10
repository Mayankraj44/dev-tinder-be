const mongoose = require('mongoose');
const { Schema } = mongoose;
const validator = require('validator')
const {GENDER_VALUES} = require('../constants/gender')

const UserSchema = new Schema({ 
    firstName: {
        type: String,
        required: [ true, 'First name is required']
    },
    lastName : {
        type: String,
        required: [ true, 'Last name is required']
    },
    emailId : {
        type: String,
        required: [ true, 'Email is required' ],
        unique: [ true, 'Email already exists' ],
        validate:{
            validator:(value)=>{
                return validator.isEmail(value)
            },
            message: props => `${props.value} is not a valid email !`
        }
    },
    password: {
        type: String,
        required: [ true, 'Password is required' ],
        minlength: [ 6, 'Password must be at least 6 characters long' ],
        validate:{
            validator:(value)=>{
                return validator.isStrongPassword(value)
            },
            message: props => `${props.value} is not a strong password !`
        }
    },
    age: {
        type: Number,
        required: [ true, 'Age is required' ],
        min: [ 18, 'Age must be at least 18' ],
    },
    gender: {
        type: String,
        enum: {
            values:GENDER_VALUES,
            message: '{VALUE} is not supported'
        },
        required: [true, 'Gender should be present' ]
    },
    
},
{ 
    timestamps: true 
  })
// lastName: String is equivalent to lastName: { type: String }

const UserModel = mongoose.model('User', UserSchema);

module.exports = UserModel;

