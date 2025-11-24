const Task=require('../models/task')
const taskSave=async(req,res)=>{
    try{
        const data=new Task({
            employeeid:req.body.employeeid,
            date:req.body.date,
            task:req.body.task,
            loginTime:req.body.loginTime,
            logoutTime:req.body.logoutTime
        })
        await data.save();
        await data.populate('employeeid','name jobrole')
        res.json({d:data,message:"correct"})

    }catch(err){
        console.log(err);
        
    }
}

const taskUpdate= async(req,res)=>{

    const{date,task,loginTime,logoutTime}=req.body;

    try{
          const data=await Task.findByIdAndUpdate({_id:req.params.id},{date:date,task:task,loginTime:loginTime,logoutTime:logoutTime},{new:true}) 
            res.json({d:data,message:"ok"})    
        }
    catch(err){
        console.log(err);
        
    }
}

const taskFind=async(req,res)=>{
    try{
         const data=await Task.find().populate("employeeid","name jobrole");
         res.json({data,message:"ok"})
    }catch(err){
        console.log(err);
        
    }
}

const taskFindOne=async(req,res)=>{
    try{
         const data=await Task.findById(req.params.id).populate("employeeid","name jobrole");
         res.json({data,message:"ok"})
    }catch(err){
        console.log(err);
        
    }
}




const taskDelete=async(req,res)=>{

    try{
          const data=await Task.findByIdAndDelete({_id:req.params.id}) 
            res.json({d:data,message:"ok"})    
        }
    catch(err){
        console.log(err);
        
    }
}

module.exports={taskSave,taskUpdate,taskDelete,taskFind,taskFindOne};