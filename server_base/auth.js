const jwt = require('jsonwebtoken');

function generateToken(user) {
    return jwt.sign({ userId: user.id }, 'secret_key', { expiresIn: '1h' });
}

function verifyToken(token) {
    return jwt.verify(token, 'secret_key');
}

module.exports = { generateToken, verifyToken };
