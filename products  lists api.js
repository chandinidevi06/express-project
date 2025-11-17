var express=require("express")
var app=express()
var users=[
    {
        id:1,
        name:"vivo"
    },
    {
        id:2,
        name:"apple"
    },
    {
        id:3,
        name:"poco"
    },
    {
        id:4,
        name:"samsung"
    }
]
app.get("/",(req,res)=>{
    res.send("iam the main url")
})
app.get("/users",(req,res)=>{
    res.json(users)
})

app.get("/users/:id",(req,res)=>{
    var myUser=parseInt(req.params.id)
    var userDetails=users.find(item=>item.id== myUser)
    if(userDetails){
        res.json(userDetails)
    }else{
        res.status(404).json({message:"no products find"})
    }
})
var port=8010
app.listen(port,()=>{
    console.log("the server is running");
})



