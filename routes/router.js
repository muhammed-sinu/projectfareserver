const express =require('express')
const userControler=require('../controlller/userControler')
const projectControl=require('../controlller/projectControl')
const jwtmidleware = require('../middleware/jwtMidleware')
const multerMiddleware = require('../middleware/multerMiddlewre')

const router =new express.Router()



// register:http://localhost:3000/register

router.post('/register',userControler.registerController)

// login:http://localhost:3000/login

router.post('/login',userControler.logiController)

// add-project:http://localhost:3000/add-project

router.post('/add-project',jwtmidleware,multerMiddleware.single('image'),projectControl.addprojectcontrol)


// get-project:http://localhost:3000/home-project
router.get('/home-project',projectControl.homepageProjectCon)

// get- allproject:http://localhost:3000/all-project
router.get('/all-project',jwtmidleware,projectControl.allProjectCon)

// get- userproject:http://localhost:3000/user-project
router.get('/user-project',jwtmidleware,projectControl.allProjectCon)

// edit-project:http://localhost:3000/project/:id/edit

router.put('/project/:id/edit',jwtmidleware,multerMiddleware.single('image'),projectControl.editProjectCon)


// delete project:http://localhost:3000/project/:id/remove
router.delete('/project/:id/remove',jwtmidleware,projectControl.removeprojectCont)


router.put('/edit-users',jwtmidleware,multerMiddleware.single('profailPic'),userControler.updateuserCon)






module.exports=router