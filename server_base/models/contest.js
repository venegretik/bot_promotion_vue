const mongoose = require('mongoose');

const contestSchema = new mongoose.Schema({
    title: { type: String, required: true },
    date_register: { type: Date, required: true },
    count_winner: { type: Number, required: true, default: 5 },
    prize: { type: String, required: true},
});

const Contest = mongoose.model('Contest', contestSchema);

module.exports = Contest;
