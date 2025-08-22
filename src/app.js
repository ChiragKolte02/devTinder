const express= require("express")

const app=express()

app.use("/text",(req,res)=>{
    res.send("hello from /text enjoy")
})
app.use("/hello",(req,res)=>{
    res.send("hello from /helloooooooo enjoy")

})
app.use("/",(req,res)=>{
    res.send("do not throw error")
    
})

app.listen(3000,()=>{
    console.log("Server succefully run on 3000 port")
})