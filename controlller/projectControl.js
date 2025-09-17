const projects = require('../models/projectModels');
const project=require('../models/projectModels')


exports.addprojectcontrol = async(req,res)=>{
    console.log("inside projectcontoller");
    const userId=req.userId
    console.log(userId);
    const {title,languages,overview,github,wesbsite}=req.body
    const image=req.file.filename

    console.log(title,languages,overview,github,wesbsite,image);
    try{
        const exsistingprojects= await project.findOne({github})
        if(exsistingprojects){
            res.status(406).json("project allready uplodedd plese try again")
        }else{
            const newProject= new project({
                title,languages,overview,github,wesbsite,image,userId
            })
            await newProject.save()
            res.status(200).json(newProject)
        }

    }catch(err){
        res.status(401).json(err)

    }
    
  
    
    
    // res.status(200).json("add project")
    
}

// get home page projects no need autarzaion

exports.homepageProjectCon= async(req,res)=>{
    console.log("inside home page project acontrol");
    try{
        const allHomeproj =await projects.find().limit(3)
        res.status(200).json(allHomeproj)

    }catch(err){
        res.status(401).json(err)
    }
    
}

// get all project page projects  need autarzaion

exports.allProjectCon= async(req,res)=>{
    console.log("inside allproject page project acontrol");
    const serachKey=req.query.search
    console.log(serachKey);
    const query={
        languages:{
            $regex :serachKey,$options:"i"
        }
    }
    


    try{
        const allproj =await projects.find(query)
        res.status(200).json(allproj)

    }catch(err){
        res.status(401).json(err)
    }
    
}

// get user project  need authrization

exports.allProjectCon= async(req,res)=>{
    console.log("inside userproject page project acontrol");
    userId=req.userId
    console.log(userId);
    
    


    try{
        const allproj =await projects.find({userId})
        res.status(200).json(allproj)

    }catch(err){
        res.status(401).json(err)
    }
    
}

// edit user project  need authrization
exports.editProjectCon= async(req,res)=>{
    console.log("inside userproject page project acontrol");

    const id=req.params.id
    userId=req.userId
    const {title,languages,overview,wesbsite,github,image}=req.body
    const uplodeProjectImage=req.file?req.file.filename:image

    
    


    try{
        const updateProject =await projects.findByIdAndUpdate({_id:id},{
        title,languages,overview,wesbsite,github,image:uplodeProjectImage,userId
    },{new:true})
      await updateProject.save()

        res.status(200).json(updateProject)

    }catch(err){
        res.status(401).json(err)
    }
    
}


// remove project controller need authrazation

exports.removeprojectCont= async(req,res)=>{
    console.log("inside removeproject");
    const {id}=req.params
    try{
        const delteproject=await projects.findByIdAndDelete({_id:id})
        res.status(200).json(delteproject)

    }catch(err){
        res.status(401).json(err)
    }
    
}


