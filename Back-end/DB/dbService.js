const connectAtlas = require("./mongoDB/connectAtlas");
const connectLocal = require("./mongoDB/connectLocal");

const ENVIRONMENT = "development";
const DB = "MONGODB";

const connectToDB = async () => {
    if (DB === "MONGODB"){
        if (ENVIRONMENT === "development"){
            await connectLocal();
        }

        if (ENVIRONMENT === "production"){
            await connectAtlas();
        }
    }
}

module.exports = connectToDB;