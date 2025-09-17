// steps to define sever

require("dotenv").config()
const express =require('express')
const cors =require('cors')
const router=require('./routes/router')
require('./database/dbConnection')

const pfServer= express()

pfServer.use(cors())

pfServer.use(express.json())
pfServer.use(router)
pfServer.use("/uplodes",express.static('./uplodes'))

const PORT = 3000 || process.env.PORT

pfServer.listen(PORT,()=>{
    console.log(`pfserver started in port ${PORT} and waiting reqest client~`);
    
})
pfServer.get("/",(req,res)=>{
    res.status(200).send(`<h1 style="color:red">pfserver started in port ${PORT} and waiting reqest client!!!<h1/>`)
})
// pfServer.post("/",(req,res)=>{
//     res.status(200).send("post request")
// })
