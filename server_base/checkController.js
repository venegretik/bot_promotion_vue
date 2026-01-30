//@desc get user token
//@route GET /api/user_token
//access private
const Bitrix = require("@2bad/bitrix");
const asyncHandler = require("express-async-handler");
const Check = require("../models/check");
const JWT_tokens = require("../models/jwt_tokens");
const axios = require("axios");
const QrCode = require("../models/qr_code");

findIdCrater = (code_organisation) =>{
    switch (code_organisation){
        default:
            return 74
    }
}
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
    const { bx_deal_id, code_store } = req.query
    idCrater = findIdCrater(code_store);
    axios.post(process.env.BITRIX_SECRET_HOOK + "crm.deal.get", {'id': bx_deal_id}).then((result)=>{
        switch (result.data.result.STAGE_ID){
            case `C${idCrater}:LOSE`:
                res.json({status: 'canceled'})
                return
            case `C${idCrater}:WON`:
                res.json({status: 'confirmed'})
                return
            case `C${idCrater}:PREPARATION`:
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
    idCrater = findIdCrater(req.body.code_store);
    if (day < 10) day = '0' + day;
    if (month < 10) month = '0' + month;
    await bitrix_init.deals.create({
        TITLE: `Чек ${req.body.name_shop} ${day + "." + month + "." + year}`,
        CATEGORY_ID: idCrater,
        STAGE_ID: 'C'+ idCrater +':PREPARATION',
        CONTACT_IDS: [req.body.lead_id_bitrix],
    }).then(async ({result}) => {
        array = await axios.post(process.env.BITRIX_SECRET_HOOK + "crm.deal.update", {
            id: result,
            fields:{
                UF_CRM_1742896605: {fileData: ['123456.png', req.body.check_file]},
                UF_CRM_1742893941: req.body.qr_code,
                UF_CRM_1742896935: req.body.check_summ,
                UF_CRM_1742892231: req.body.name_shop,
                UF_CRM_1743073687: req.body.store_address,
                UF_CRM_1743073780: req.body.INN_shop
            }
        })
        console.log(idCrater, req.body.code_store)
        console.log(array.data)
        const qr_code = await QrCode.findOne({qr_number: req.body.qr_number});
        if (!qr_code){
            try {
                let qrCode = QrCode.insertMany({
                    user_tg_id: req.body.user_tg_id,
                    qr_number: req.body.qr_code,
                    activate_qr_code: true
                })
            }
            catch (err){
                console.log(req.body)
                console.log(err)
            }
        }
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
        if(result.name === "HTTPError"){
            res.status(500).json({result})
        }
        else{
            res.json({result})
        }
    })
});
module.exports = {getChecks, createCheck, getCheckStatus}
