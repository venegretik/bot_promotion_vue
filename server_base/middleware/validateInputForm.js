const asyncHandler = require("express-async-handler");

message = {
    check_summ: "Сумма чека",
    check_fn: "ФН",
    check_fd: "ФД",
    check_fp: "ФП",
    check_file: "Фото чека",
    name: "Имя",
    lastname: "Фамилия",
    surname: "Отчество",
    telephone: "Телефон",
    name_shop: "Имя магазина",
    INN_shop: "ИНН магазина",
    title_question: "Тема вопроса",
    feedback_message: "Сообщение вопроса",
    bank: "Банк",
    bonus_count: "Сумма выплаты"
}
const validateFormData = (checkFields) => {
    return asyncHandler((req, res,next)=>{
        errArray = [];
        let data = req.body;
        checkFields.forEach(item =>{
            if(!data[item]){
                errArray.push(message[item])
            }
        });
        if(errArray.length > 0){
            res.status(500).send({formError: `Параметры ${errArray.join(", ")} должны быть заполнены`});
            return;
        }
        next();
    })
}

module.exports = validateFormData
