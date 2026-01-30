const mongoose = require('mongoose');

const checkSchema = new mongoose.Schema({
    title: { type: String, required: true },
    date_register:{ type: Date, required: true },
    check_summ: { type: Number },
    check_fn: { type: Number },
    check_fd: { type: Number },
    check_fp: { type: Number },
    bitrix_deal_id: { type: Number },
    user_tg_id: { type: Number, required: true },
    status: { type: String, default: 'consideration' }
});

const Check = mongoose.model('Check', checkSchema);

module.exports = Check;
