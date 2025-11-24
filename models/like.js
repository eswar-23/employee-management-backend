const mongoose=require('mongoose');
const likeSchema=new mongoose.Schema({
    likerid:{
         type:mongoose.Schema.Types.ObjectId,
         required:true,
         ref:'employees'
    },
    likedid:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'employees'
    }

})


module.exports=new mongoose.model('likes',likeSchema)