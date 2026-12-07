const mongoose = require('mongoose');
const { Schema } = mongoose;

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
        unique: [ true, 'Email already exists' ]
    },
    password: {
        type: String,
        required: [ true, 'Password is required' ],
        minlength: [ 6, 'Password must be at least 6 characters long' ]
    },
    age: {
        type: Number,
        required: [ true, 'Age is required' ],
        min: [ 18, 'Age must be at least 18' ],
    },
    gender: {
        type: String,
        required: [ true, 'Gender is required' ]
    }
})
// lastName: String is equivalent to lastName: { type: String }

const UserModel = mongoose.model('User', UserSchema);

module.exports = UserModel;

