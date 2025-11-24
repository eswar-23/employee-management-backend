const mongoose=require('mongoose');
const employeeSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true
    },
    jobrole:{
        type:String,
        required:true
    },
    gender:{
        type:String,
        required:true
    },
    salary:{
        type:Number,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        unique:true
    },
    image:{
       type:Object,
       
    },
    isActive:{
        type:Boolean,
         default:true
    }

});

module.exports=new mongoose.model('employees',employeeSchema)
