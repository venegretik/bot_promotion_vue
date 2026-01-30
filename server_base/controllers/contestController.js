const asyncHandler = require("express-async-handler");
const Contest = require("../models/contest");
const ContestWinner = require("../models/contest_winner");
const contestList = asyncHandler(async (req,res)=>{
    try {
        const contest= await Contest.find();
        res.status(500).json(contest);
    }
    catch (err){
        res.status(500).json({message: "Ошибка при выводе конкурсов, повторите попытку позже"})
    }
});

const contestWinnerList = asyncHandler(async (req, res)=>{
    try {
        const { id_contest } = req.query;
        const contest_winner = await ContestWinner.find({id_contest: id_contest})
        res.json(contest_winner)
    }
    catch (err){
        console.log(err)
        res.status(500).json({message: "Ошибка при выводе списка победителей, попробуйте позже"})
    }
});
module.exports = {contestList, contestWinnerList}
