const mongoose=require('mongoose');
const taskschema=new mongoose.Schema({
    employeeid:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'employees'
    },
    date:{
        type:Date,
        required:true,
    },
    task:{
        type:String,
        required:true
    },
    loginTime:{
        type:String,
        required:true
    },
    logoutTime:{
        type:String,
        required:true
    }
})

module.exports=mongoose.model('tasks',taskschema);