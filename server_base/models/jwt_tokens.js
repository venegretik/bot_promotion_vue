const mongoose = require('mongoose');

const JWTSchema = new mongoose.Schema({
    jwt_token: { type: String, required: true },
    user_tg_id: { type: Number },
    available_until: { type: Date, required: true }
});

const JWT_Token = mongoose.model('JWT_Token', JWTSchema);

module.exports = JWT_Token;
