const express=require('express')
const app=express();
const router=require('./route');
const db=require('./db')
const bodyparser=require('body-parser');
app.use(bodyparser.json());
app.use('/',router);
app.use(express.static(`${__dirname}/upload`));



app.listen(3500,()=>{
    console.log("server connected");
    
});