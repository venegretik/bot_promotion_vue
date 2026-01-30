const mongoose = require('mongoose');

const participationSchema = new mongoose.Schema({
    participation_name: { type: String, required: true },
    type: { type: String,  default: "payment"},
    prize: { type: String },
    bitrix_deal_id: { type: Number },
    status: { type: String },
    date_register:{ type:Date },
    user_tg_id: { type: Number, required: true },
});

const Participation = mongoose.model('Participation', participationSchema);

module.exports = Participation;
