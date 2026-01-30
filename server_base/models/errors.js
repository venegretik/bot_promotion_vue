const mongoose = require('mongoose');
const errorSchema = new mongoose.Schema({
    message: { type: String, required: true },
    endpoint: { type: String, required: true },
    time: {type: Date }
});

const Error = mongoose.model('Error', errorSchema);

module.exports = Error;
