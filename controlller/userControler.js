const users = require('../models/userModel');
const jwt =require('jsonwebtoken')

 // register

exports.registerController=async(req,res)=>{
    console.log("inside register controller");
    console.log(req.body);
    const {username,email,password}=req.body
    try{
        const existingUser=await users.findOne({email})
        if(existingUser){
            res.status(406).json("already exisst user.. plese login")
        }else{
            const newUser=new users({
                username,email,password,github:"",linkdin:"",profailPic:""
            })
            await newUser.save()
            res.status(200).json(newUser)
            
        }

    }catch(err){
        res.status(401).json(err)

       
    }
    
    
    
}

// login

exports.logiController= async(req,res)=>{
    console.log("inside login controller");
    const {email,password}=req.body
    console.log(email,password);
    try{
        const existingUser= await users.findOne({email})
        
        if(existingUser){
            // jwt tokken genarate

            const token= jwt.sign({userid:existingUser._id},process.env.JWTPASSWORD)
            res.status(200).json({user:existingUser,token})
        }else{
            res.status(404).json("incorrect email/password")
        }

    }catch (err){
        res.status(401).json(err)

    }
    
    
}

// profile updation

exports.updateuserCon=async(req,res)=>{
    console.log("inside updateuserControl");
    const {username,email,password,github,linkdin,profailPic}=req.body
    const uplodeProfail=req.file?req.file.filename:profailPic
    const userId= req.userId
    try{
        const updateUser=await users.findByIdAndUpdate({_id:userId},{
            username,email,password,github,linkdin,profailPic:uplodeProfail

        },{new:true})
        await updateUser.save()
        res.status(200).json(updateUser)
            
        

    }catch(err){
        req.status(401).json(err)
    }

    

}