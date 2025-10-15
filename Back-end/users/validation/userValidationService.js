const loginValidation = require("./Joi/loginValidation");
const registerValidation = require("./Joi/registerValidation")

const VALIDATOR = "JOI"

const validateRegistration = (user) => {
    if (VALIDATOR === "JOI"){
        const {error} = registerValidation(user);
        if (error) return error.details.map(detail => detail.message);

        return "";
    }
}

const validateLogin = (user) => {
    if (VALIDATOR === "JOI"){
        const {error} = loginValidation(user)
        if (error) return error.details.map(detail => detail.message)
        
        return "";
    }
}

module.exports = {validateRegistration, validateLogin}