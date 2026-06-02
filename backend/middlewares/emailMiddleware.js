const jwt = require("jsonwebtoken")

const dotEnv = require("dotenv")

dotEnv.config()

exports.emailMiddleware = (req, res, next)=>{
    const token = req.headers.authorization?.split(" ")[1];

    if(!token){
        return res.status(401).json({msg:"token required"})
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET )
        req.user={
            _id: decoded._id,
            email:decoded.email
        };
        next()
    } catch (error){
        return res.status(403).json({msg:"invalid token"})

    }

}