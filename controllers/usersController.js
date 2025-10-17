const users = require('../models/userModel')
const jwt = require('jsonwebtoken')


exports.registerController = async(req,res)=>{
    console.log("inside registerController");
    const {username,email,password}=req.body
    console.log( {username,email,password});
    try{
        const exisitingUser = await users.findOne({email})
        if(exisitingUser){
            res.status(406).json("user Alredy exist")
        }else{
            const newUser = new users({
                username,email,password
            })
            await newUser.save()
            res.status(200).json(newUser)
        }

    }catch(err){
        res.status(401).json(err)
    }
    
    
}




exports.loginControler = async(req,res)=>{
     console.log("inside login contrioller");
    const {email,password}=req.body
    console.log(email,password);
    try{
       const exisitingUser = await users.findOne({email,password})
       if(exisitingUser){
        const token = jwt.sign({userId:exisitingUser._id},process.env.JWTPASSWORD)
        res.status(200).json({
            user:exisitingUser,
            token
        })
       } else{
        res.status(404).json("invalid email or password")
       }

    }catch(err){
        res.status(401).json(err)
        
    }
}