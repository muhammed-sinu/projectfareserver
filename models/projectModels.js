const mongoos =require('mongoose')

const projectSchema= new mongoos.Schema({
    title:{
        type:String,
        required:true
    },
    languages:{
        type:String,
        required:true
        
    },
    overview:{
        type:String,
        required:true
    },
    github:{
        type:String,
        required:true,
        unique:true

        
    },
    wesbsite:{
        type:String,
        required:true
        
    },
    image:{
        type:String,
        required:true
        
    },
    userId:{
        type:String,
        required:true
        
    }
}) 

const projects =mongoos.model("projects",projectSchema)
module.exports=projects