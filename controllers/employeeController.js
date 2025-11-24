const schema=require('../models/employee');
const multer=require('multer');
const storage=multer.diskStorage({
    destination:function(req,res,cb){
        cb(null,"./upload");
    },
    filename:function(req,file,cb){
        cb(null,file.originalname);
    },
});
const upload = multer({storage:storage}).single("image")
const empSave=async(req,res)=>{
    try{
        const data=new schema({
            name:req.body.name,
            jobrole:req.body.jobrole,
            gender:req.body.gender,
            salary:req.body.salary,
            age:req.body.age,
            email:req.body.email,
            password:req.body.password,
            image:req.file,
            isActive:false

        })
        await data.save()
        res.json({message:"correct"})
    }catch(err){
        console.log(err);
        
    }
}


const activate=async(req,res)=>{
    try{
        const data=await schema.findByIdAndUpdate({_id:req.params.id},{isActive:true})
        res.json({d:data})
    
    }catch(err){
        console.log(err);
        
    }
}

const deactivate=async(req,res)=>{
    try{
        const data=await schema.findByIdAndUpdate({_id:req.params.id},{isActive:false})
        res.json({d:data})
    
    }catch(err){
        console.log(err);
        
    }
}

const empFind=async(req,res)=>{
    try{
         const data=await schema.find()
         res.json({data,message:"ok"})
    }
    catch(err){
        console.log("error");
        
    }
}

const empFindById=async(req,res)=>{
    try{
         const data=await schema.findById(req.params.id)
         res.json({data,message:"ok"})
    }
    catch(err){
        console.log("error");
        
    }
}



const empUpdateById=async(req,res)=>{

      const{name,jobRole,gender,salary,age,email,password}=req.body;
      const image=req.file
    try{
       const data=await schema.findByIdAndUpdate({_id:req.params.id},{name:name,jobRole:jobRole,gender:gender,salary:salary,age:age,email:email,password:password,image:image},{new:true})
        res.json({data,message:"ok"})

    }
    catch(err){
        console.log("error");
        
    }
}

const empDeleteById=async(req,res)=>{
    try{
         const data=await schema.findByIdAndDelete(req.params.id)
         res.json({data,message:"ok"})
    }
    catch(err){
        console.log("error");
        
    }
}
const login =async(req,res)=>{
const empdetails=await schema.findOne({email:req.body.email});
console.log(empdetails);

if(empdetails){
    const password=req.body.password;
    const password1=empdetails.password;
    if(password===password1){
        return res.status(200).json({message:"successfully logged"})
    }else{
        
        return res.status(400).json({message:"error logging in"})
    }
}else{
    return res.status(400).json({message:"user not found"})
}
}



module.exports={empSave,activate,deactivate,empFind,empFindById,empUpdateById,empDeleteById,login,upload}
