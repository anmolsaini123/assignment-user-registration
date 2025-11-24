
const mongoose = require('mongoose')
require('dotenv').config()
const mongoDB = async() =>{
    try{
        await mongoose.connect(process.env.MONGO_DB_URI)
    console.log("mongoDB connected")
    }catch(err){
        console.error("mongo disconnected")
        process.exit(1)
    }
}

module.exports = mongoDB;