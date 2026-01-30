const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");
const {decode} = require("jsonwebtoken");

const validateToken = asyncHandler(async (req,res,next)=>{
    let token;
    let authHeader = req.headers.Authorization || req.headers.authorization
    if (authHeader && authHeader.startsWith("Bearer")){
        token = authHeader.split(" ")[1];
        jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decode)=>{
            if(err){
                res.status(401).json({ message: "Вы не авторизованы, пожалуйста, перезайдите в приложение"});
            }
            req.user = decode.user;
            next();
        })
        if (!token){
            res.status(401).json({ message: "Перезайдите в приложение, ваша сессия недействительна"});
        }
    }
    else{
        res.status(401).json({ message: "Вы не авторизованы, пожалуйста, перезайдите в приложение"});
    }
})

module.exports = validateToken;
