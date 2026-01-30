const asyncHandler = require('express-async-handler');
const Check = require('../models/check.js');
const User = require('../models/user.js');
const Error = require('../models/errors.js');
const JWT_tokens = require('../models/jwt_tokens.js');
const jwt = require('jsonwebtoken');
const Bitrix = require("@2bad/bitrix");

//@desc registration user
//@route GET /api/registration
//access public

const userRegister = asyncHandler(async (req,res)=>{
    try {
        const user = {
            ...req.body
        }

        const result = await User.insertMany(user);

    }catch(err) {
        try {
            time = Date.now()
            Error.insertMany({
                message: err.message,
                endpoint: "/api/registration",
                time: time
            })
            res.status(500).json({ message: err.message });
        }
        catch (err){
            res.status(500).json({ message: err.message });
        }
    }
})


//@desc get current user
//@route GET /api/current_user
//access public
const getCurrentUser = asyncHandler(async (req, res) => {
    try{
        let authHeader = req.headers.Authorization || req.headers.authorization;
        const JWT_Token = await JWT_tokens.findOne({jwt_token: authHeader.split(" ")[1]});
        const tg_id = JWT_Token.user_tg_id;
        const user = await User.findOne({user_tg_id: tg_id})
        res.json(user);
    }
    catch (err){
        try {
            time = Date.now()
            Error.insertMany({
                message: err.message,
                endpoint: "/api/current_user",
                time: time
            })
        }
        catch (err){}
        res.status(500).json({ message: err.message });
    }
})

//@desc get user token
//@route GET /api/current_user
//access public
const getUserToken = asyncHandler(async (req, res) => {
    try{
        const { tg_id } = req.query
        const user = await User.findOne({user_tg_id: tg_id});
        if(user){
            const JWT = await JWT_tokens.findOne({user_tg_id: tg_id});
            if (JWT && JWT.available_until > Date.now()){
                res.json({jwt_token: JWT.jwt_token})
            }
            else{
                await JWT_tokens.deleteOne({user_tg_id: tg_id});
                accessToken = await jwt.sign({
                        user:{
                            email: user.email,
                            telephone: user.telephone,
                            user_tg_id: user.user_tg_id
                        }
                    }, process.env.ACCESS_TOKEN_SECRET,
                    {expiresIn: "1d"}
                )
                var date = new Date();
                date.setDate(date.getDate() + 1);
                JWT_tokens.insertMany({
                    jwt_token: accessToken,
                    user_tg_id: tg_id,
                    available_until: date
                })
                res.json({jwt_token: accessToken});
            }
        }
        else{
            res.status(401).json({ message: "Такого пользователя нет" });
        }
    }
    catch(err){
        res.status(401).json({message: "dsadwada"})
    }
});

const setUserInfo = asyncHandler(async (req, res) => {
    try {
        let authHeader = req.headers.Authorization || req.headers.authorization;
        const JWT_Token = await JWT_tokens.findOne({jwt_token: authHeader.split(" ")[1]});
        const tg_id = JWT_Token.user_tg_id;
        delete req.body["__v"];
        delete req.body["_id"];
        console.log(req.body);
        const user = await User.updateOne({user_tg_id: tg_id}, {$set: {...req.body}})
        res.json({message: "Данные успешно измененны"});
    }
    catch (err){
        res.status(500).json({message: "Что-то пошло не так "});
    }
});

const createQuestion = asyncHandler(async (req, res) =>{
    date = new Date(req.body.date_reg)
    day = date.getDate();
    month = date.getMonth() + 1;
    year = date.getFullYear();
    const bitrix_init = Bitrix.Bitrix(process.env.BITRIX_SECRET_HOOK)
    await bitrix_init.deals.create({
        TITLE: `Чек ${req.body.name} ${day + "." + month + "." + year}`,
        CATEGORY_ID: process.env.DEAL_QUESTION,
        STAGE_ID: 'C64:NEW',
        UF_CRM_1740055494637: req.body.title_question,
        UF_CRM_1740055509812: req.body.email,
        UF_CRM_1740055521685: req.body.feedback_message,
        UF_CRM_1740055532127: req.body.telephone,
    }).then(()=>{

        res.json({message:"Форма успешно отправлена, с вами вскоре свяжутся"})
    }).catch((err)=>{
        res.status(500).json({message:"Что-то пошло не так, повторите попытку позже"})
    })
})

const Bitrix24CreateRegistration = asyncHandler(async (req, res)=> {

    console.log(req.body);
    let category_id = "74"
    switch (req.body.category){
        case "PL":
            category_id = "70"
            break;
        case "SK":
            category_id = "72"
            break;
        case "VAPE":
            category_id = "74"
            break;
        default:
            category_id = "74"
            break;
    }
    const bitrix_init = Bitrix.Bitrix(process.env.BITRIX_SECRET_HOOK)
    await bitrix_init.deals.create({
        TITLE: `Регистрация ${req.body.name}`,
        CATEGORY_ID: category_id,
        STAGE_ID: 'C70:NEW',
        UF_CRM_1741956309452: req.body.telephone
    }).then(()=>{
        res.json({message:"Форма успешно отправлена, с вами вскоре свяжутся"})
    }).catch((err)=>{
        res.status(500).json({message:"Что-то пошло не так, повторите попытку позже"})
    })
})

module.exports = { getCurrentUser, userRegister, getUserToken, setUserInfo, createQuestion, Bitrix24CreateRegistration }
