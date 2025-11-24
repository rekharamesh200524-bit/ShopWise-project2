import mongoose from "mongoose";
const mod=new mongoose.Schema({
    username:{type:String,required:true,trim:true},
    email:{type:String,required:true,trim:true,lowercase:true,unique:true},
    password:{type:String,required:true}
},{timestamps:true})

const newMod=mongoose.model('SignUp',mod)
export default newMod