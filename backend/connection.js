const mongoose = require('mongoose');

const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MongoDb_URL);
        console.log(" Database connection sucessfully");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
       
    }
}   
module.exports = connectDB;