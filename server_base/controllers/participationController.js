const asyncHandler = require("express-async-handler");
const Participation = require("../models/participation")
const JWT_tokens = require("../models/jwt_tokens");
const User = require('../models/user');
const Bitrix = require("@2bad/bitrix");


const participationList = asyncHandler(async (req,res)=>{
    try {
        let authHeader = req.headers.Authorization || req.headers.authorization;
        const JWT_Token = await JWT_tokens.findOne({jwt_token: authHeader.split(" ")[1]});
        const tg_id = JWT_Token.user_tg_id;
        const participation= await Participation.find({user_tg_id: tg_id});
        res.json(participation);
    }
    catch (err){
        res.status(500).json({message: "Ошибка при выводе конкурсов, повторите попытку позже"})
    }
});


const getPaymentStatus = asyncHandler(async (req, res)=>{
    const { bx_deal_id } = req.query
    const bitrix_init = Bitrix.Bitrix(process.env.BITRIX_SECRET_HOOK)
    bitrix_init.deals.get(bx_deal_id).then((result)=>{
        switch (result.result.STAGE_ID){
            case 'C66:LOSE':
                res.json({status: 'canceled'})
                return
            case 'C66:WON':
                res.json({status: 'confirmed'})
                return
            default:
                res.json({status: 'consideration'})
                return
        }
    }).catch((err)=>{
        res.status(500).json(err)
    })
})


const createPayment = asyncHandler(async (req,res)=>{
    const bitrix_init = Bitrix.Bitrix(process.env.BITRIX_SECRET_HOOK)
    date = new Date(Date.now());
    day = date.getDate();
    month = date.getMonth() + 1;
    year = date.getFullYear();
    if (day < 10) day = '0' + day;
    if (month < 10) month = '0' + month;
    if(req.body.bonus_count >= 1000){
        await bitrix_init.deals.create({
            TITLE: `Выплата ${req.body.name} ${req.body.lastname} ${day + "." + month + "." + year}`,
            CATEGORY_ID: process.env.DEAL_PAYMENTS,
            STAGE_ID: 'C66:NEW',
            UF_CRM_1740055214199: req.body.name_shop,
            UF_CRM_1740055228855: req.body.bank,
            UF_CRM_1740055251481: req.body.bonus_count,
            UF_CRM_1740055272245: req.body.telephone,
        }).then(async (result)=>{
            const user = await User.updateOne({user_tg_id: req.body.user_tg_id},{$set: {bonus_count: 0}})
            Participation.insertMany({
                prize: `Пользователь вывел ${req.body.bonus_count} руб.`,
                type: 'payment',
                bitrix_deal_id: result.result,
                date_register: Date.now(),
                status: 'consideration',
                participation_name: `Выплата ${day}.${month}.${year}`,
                user_tg_id: req.body.user_tg_id,
            });
            res.json({message:"Форма успешно отправлена, с вами вскоре свяжутся"})
        }).catch((err)=>{
            res.status(500).json({message:"Что-то пошло не так, повторите попытку позже"})
        })
    }
    else{
        res.status(500).json({message:"У вас недостаточно бонусов для оформления выплаты"})
    }
})

module.exports = {participationList, createPayment, getPaymentStatus}
