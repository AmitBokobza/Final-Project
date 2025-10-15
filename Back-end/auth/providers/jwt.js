const jwt = require("jsonwebtoken");
const SECRET_KEY = "secret";

const generateToken = (user) => {
    const payload = {
        _id: user._id,
        isCook: user.isCook,
        isAdmin: user.isAdmin
    };

    const token = jwt.sign(payload, SECRET_KEY);
    return token;
}

const verifyToken = (token) => {
    try {
        const payload = jwt.verify(token, SECRET_KEY);
        return payload;
    } catch (error) {
        return null;
    }
}

module.exports = {generateToken,verifyToken};