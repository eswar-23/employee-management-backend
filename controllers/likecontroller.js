const like=require('../models/like')
const likeSave=async(req,res)=>{
    try{
        const likerid=req.body.likerid;
        const likedid=req.body.likedid;

        const existinglike=await like.findOne({
            likerid:likerid,
            likedid:likedid
        })

        if(existinglike)
            return res.status(400).json({error:"you have already liked"})
        const data=new like({
            likerid:req.body.likerid,
            likedid:req.body.likedid

        })
        await data.save()
        res.json({message:"correct"})
    }catch(err){
        console.log("error");
        
    }
}

const likeFind=async(req,res)=>{
    try{
        const data=await like.find({likerid:req.params.id}).populate("likerid likedid")
        res.json({message:"correct",data})
    }catch(err){
        console.log("error");
        
    }
}

const unLike=async(req,res)=>{
    try{
        const data=await like.findByIdAndDelete({_id:req.params.id})
        res.json({message:"correct",data})
    }catch(err){
        console.log("error");
        
    }
}

module.exports={likeSave,likeFind,unLike}