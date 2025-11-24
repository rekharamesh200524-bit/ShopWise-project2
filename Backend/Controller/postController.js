import postModel from "../Model/postModel.js"

export const postController=async(req,res)=>{

try {

    const {name,location,offer}=req.body
    const fetchC=await postModel.create({name,location,offer})
    res.status(200).json({msg:"Data added successfully",data:fetchC})
    
} catch (error) {
    res.status(400).json({msg:"Error while adding data"})
}

}