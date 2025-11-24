import newMod from "../Model/authModel.js"
import bcrypt from "bcrypt"
export const authController=async(req,res)=>{
try {
    const {username,email,password}=req.body
const existingUser=await newMod.findOne({email})
if(existingUser){
    return res.status(400).json({
        success:false,
        msg:"Email Already Exists",
    })
}

const hashPassword=await bcrypt.hash(password,10)

    const signUpC=await newMod.create({username,email,password:hashPassword})
    res.status(201).json({msg:"SignIn succcessfully",data:signUpC})
} catch (error) {
    res.status(500).json({msg:"Error Occured while SignIn!"})
}
}