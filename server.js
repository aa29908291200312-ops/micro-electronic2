require("dotenv").config();

//express
const express=require("express");
const app=express();
const PORT=process.env.PORT || 3000;
const bcrypt=require("bcrypt");
 
//dbconnection

const mongoose=require("mongoose");

//create database connection

 async function dbconnection(){

    try{
        await mongoose .connect(process.env.MONGO_URL);
        console.log("connected to database")
    }catch(error){
        console.log("error");
        console.log("database connection failed")
  }
  }

dbconnection();

//require models

const User=require("./models/User");
app.post("/register",async(req,res)=>{
    try{
        //get data 
        const(userName,email,password,role)=req.body;
        //validate data
        if(!userName || !email|| !password) return res.status(400).json({msg:"missing data"});
        const existUser = await User.findOne({email});
        if(esistUser) return res.status(400).json({msg:"account already exist"});
        //create user
        const hasshPassword= await bcrypt.hash(password,10);
    }
})
 
//listen to server
 
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
});


