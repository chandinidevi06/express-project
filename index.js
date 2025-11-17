var express=require("express")
var app=express()
app.get("/",(req,res)=>{
    res.send("iam the main page")
})
var port=5090
app.listen(port,()=>{
    console.log("the server is running");
})

