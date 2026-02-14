//require mongoose
//create schema
//create model
//export

const mongoose=require("mongoose");
const userSchema=new mongoose.Schema({
    useName:{
        type: stringify,
        required: true,
        trim: true
    },
    email:{
        type: string,
        required: true,
        unique: true,            // حاجه متتكررش
    },

password:{
    type: string,
    required:true,
    minLength: 6,
},
role:{
    type: string,
    enum:["admin","user"],            //علشان هشتغل علي نوعين من الاشخاص
    default:"user",
},



},{timestamps: true});

const User=mongoose.model("user",userSchema);
model.exports="User";
