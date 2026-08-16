const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    firstName : {
        type: String,
        required : true,
    },
    lastName: {
        type: String,
                required : true

    } ,
    emailId: {
        type: String,
        required : true,
        unique: true,
        lowercase: true,
    },

    password : {
        type: String,
        required : true,
    },
    age:{
        type: Number,
        min: 18,
        
    },
    gender: {
        type: String,
        validate(value){
            if(!["male", "female", "others"].includes(value) ){
                throw new Error("Gender is not valid")
            }
        }
    },
    photoUrl : {
        type: String,
    },
    about: {
        type : String,
        default: "This is about the user",
    },
    skills: {
        type:[String],
    }
});
  

const User = mongoose.model("User", userSchema);


module.exports = User;
