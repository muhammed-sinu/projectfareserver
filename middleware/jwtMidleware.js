const jwt = require('jsonwebtoken')

const jwtmidleware = (req, res, next) => {
    console.log("inside jwtmiddleware");
    const token = req.headers['authorization'].split(" ")[1]
    console.log(token);

    if (token) {

        try {

            const jwtResponse = jwt.verify(token, process.env.JWTPASSWORD)
            console.log(jwtResponse);
            req.userId= jwtResponse.userid
            next()


        } catch (err) {
            res.status(401).json("autharization faild")

        }


    }
    else {
        res.status(404).json("autharization faild... token missing....")
    }






}
module.exports = jwtmidleware