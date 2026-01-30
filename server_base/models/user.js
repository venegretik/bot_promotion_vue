const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    lastname: { type: String },
    surname: { type: String },
    telephone: { type: String, required: true },
    email: { type: String, required: true },
    city: {type: String, required: true},
    name_shop: { type: String },
    INN_shop: { type: String },
    INN_individual: { type: String },
    legal_entity: { type: String},
    user_tg_id: { type: Number, required: true},
    bonus_count: { type: Number },
    bank:{ type: String},
});

const User = mongoose.model('User', userSchema);

module.exports = User;
