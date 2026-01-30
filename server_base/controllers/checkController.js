//@desc get user token
//@route GET /api/user_token
//access private
const Bitrix = require("@2bad/bitrix");
const asyncHandler = require("express-async-handler");
const axios = require("axios");
const Check = require("../models/check");
const JWT_tokens = require("../models/jwt_tokens");
const getChecks = asyncHandler(async (req, res) => {
    try {
        let authHeader = req.headers.Authorization || req.headers.authorization;
        const JWT_Token = await JWT_tokens.findOne({jwt_token: authHeader.split(" ")[1]});
        const tg_id = JWT_Token.user_tg_id;
        const tasks = await Check.find({user_tg_id: tg_id});
        res.json(tasks);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
})

const getCheckStatus = asyncHandler(async (req, res)=>{
    const { bx_deal_id } = req.query
    const bitrix_init = Bitrix.Bitrix(process.env.BITRIX_SECRET_HOOK)
    bitrix_init.deals.get(bx_deal_id).then((result)=>{
        switch (result.result.STAGE_ID){
            case 'C62:LOSE':
                res.json({status: 'canceled'})
                return
            case 'C62:WON':
                res.json({status: 'confirmed'})
                return
            case 'C62:NEW':
                res.json({status: 'consideration'})
                return
            default:
                res.json({status: 'consideration'})
                return
        }
    }).catch((err)=>{
        res.status(500).json(err)
    })
})

const createCheck = asyncHandler(async (req, res) => {
    const bitrix_init = Bitrix.Bitrix(process.env.BITRIX_SECRET_HOOK)
    date = new Date(req.body.date_reg)
    day = date.getDate();
    month = date.getMonth() + 1;
    year = date.getFullYear();
    if (day < 10) day = '0' + day;
    if (month < 10) month = '0' + month;
    await bitrix_init.deals.create({
        TITLE: `Чек ${req.body.fio} ${day + "." + month + "." + year}`,
        CATEGORY_ID: process.env.DEAL_FILTER,
        STAGE_ID: 'C78:NEW',
    }).then(({result})=>{
        if(result.name === "HTTPError"){
            res.status(500).json({result});
            return;
        }
        axios.post(process.env.BITRIX_SECRET_HOOK + "crm.deal.update", {
            id: result,
            fields:{
                UF_CRM_1724862791202: {fileData: ['123456.png', req.body.check_file]}
            }
        });
    })
    await bitrix_init.deals.create({
        TITLE: `Чек ${req.body.fio} ${day + "." + month + "." + year}`,
        CATEGORY_ID: process.env.DEAL_FILTER,
        STAGE_ID: 'C62:NEW',
    }).then(({result}) => {
        if(result.name === "HTTPError"){
            res.status(500).json({result});
            return;
        }
        axios.post(process.env.BITRIX_SECRET_HOOK + "crm.deal.update", {
            id: result,
            fields:{
                UF_CRM_1724862791202: {fileData: ['123456.png', req.body.check_file]}
            }
        })
        Check.insertMany({
            title: `Чек ${req.body.fio} ${day + "." + month + "." + year}`,
            check_fn: req.body.check_fn,
            bitrix_deal_id: result,
            check_summ: req.body.check_summ,
            date_register: req.body.date_reg,
            check_fd: req.body.check_fd,
            check_fp: req.body.check_fp,
            user_tg_id: req.body.user_tg_id,
            status: "consideration"
        })
        res.json({result})
    }).catch(err => {
        res.status(500).json(err)
    })
});
module.exports = {getChecks, createCheck, getCheckStatus}
