
// mongoose import
const mongoose=require('mongoose')

// conection string enable

const connectionString=process.env.DBCONNECTION


mongoose.connect(connectionString).then(res=>{
    console.log("mongdb atlass connected");
    
}).catch(err=>{
    console.log("mongo db failed");
    console.log(err);
    
    
})