const express=require('express');
const data=require('./data');
const cors=require('cors');

const app=express();
app.use(cors('*'))

app.get('/resume',(request,response)=>{
    response.json(data)
})

app.listen(4000,()=>{
    console.log("Server is running on port 4000");
})