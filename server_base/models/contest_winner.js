const mongoose = require('mongoose');

const contestWinnerSchema = new mongoose.Schema({
    winner_fio: { type: String, required: true },
    id_contest: { type: String, required: true },
    date_win: { type: Date, required: true },
    telephone: { type: String, required: true}
});

const ContestWinner = mongoose.model('ContestWinner', contestWinnerSchema);

module.exports = ContestWinner;
