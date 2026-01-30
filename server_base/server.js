var path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const express = require('express');
const mongoose = require('mongoose');
var https = require('https');
var fs = require('fs');
const bodyParser = require('body-parser');
//CORS
const cors = require('cors');
const corsOptions = {
    origin: '*',
    methods: ['POST', 'GET', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    exposedHeaders: 'Content-Range,X-Content- Range'
}
const options = {
    cert: fs.readFileSync(path.resolve(__dirname,'sslcert/cert.crt')),
    key: fs.readFileSync(path.resolve(__dirname,'sslcert/privkey.key'))
};
//register app
const app = express();
const PORT = process.env.PORT;

//middleware functions
const validateToken = require("./middleware/validateTokenHandler.js")
const validateInputHandler = require("./middleware/validateInputForm.js")
//Controllers register
const { userRegister,getCurrentUser, getUserToken, setUserInfo, createQuestion, Bitrix24CreateRegistration } = require("../server/controllers/usersController")
const {contestList} = require('./controllers/contestController.js')
const {participationList, createPayment, getPaymentStatus} = require('./controllers/participationController')
const {getChecks, createCheck, createImage, getCheckStatus} = require("./controllers/checkController");
const {contestWinnerList} = require("./controllers/contestController");
const {getQrCode, createQrCode, checkStatusQrCode} = require("./controllers/QrCodeController");



app.use(bodyParser.json({limit: '50mb'}));
app.use(bodyParser.urlencoded({limit: '50mb', extended: true}));
app.use(cors(corsOptions));
app.use(express.json());


// Routes
app.post('/api/registration/', userRegister);
app.get('/api/get_token/', getUserToken)
app.get('/api/contests/', contestList)
app.get('/api/contest/winners', contestWinnerList)
app.get('/api/participation/list', validateToken, participationList)
app.get('/api/checks/', validateToken, getChecks);
app.get('/api/get_check_status/', getCheckStatus);
app.get('/api/get_payment_status/', getPaymentStatus);
app.get('/api/current_user/', validateToken, getCurrentUser);
app.get('/api/get_qr_code/', validateToken, getQrCode);
app.get('/api/check_status_qr_code/', validateToken, checkStatusQrCode)
// Implement other CRUD routes (POST, PUT, DELETE) similarly
app.post('/api/bitrix_create_user/', Bitrix24CreateRegistration);
app.post('/api/create_qr_code/', createQrCode);
app.post('/api/create_payments/', validateToken, validateInputHandler(["name", "lastname", "telephone", "name_shop", "bank", "bonus_count"]), createPayment)
app.post('/api/create_question/', validateToken, validateInputHandler(["title_question", "feedback_message", "telephone"]), createQuestion)
app.post('/api/form_create_check/', validateToken, validateInputHandler(["check_summ", "check_file"]), createCheck);
app.post('/api/set_user_info/', validateToken, validateInputHandler(["name", "lastname", "surname", "telephone", "name_shop", "INN_shop"]), setUserInfo);


// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/VueConnect', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('C');
}).catch(err => {
    console.error('MongoDB connection error:', err);
});

// Start server
//app.listen(PORT, () => {
    //console.log(`Server running on port ${PORT}`);
//});
https.createServer(options, app).listen(8080);
