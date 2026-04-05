const express = require('express');
const connectDB= require('./connection');
const cors =require('cors');
const dotenv = require('dotenv');
dotenv.config();
const usermodel = require('./model/usermodel');
const levelrouter = require('./router/levelrouter');
const airouter= require('./router/Airouter');



const app= express();
connectDB();
const Port= 5000;
app.use(express.json());
 app.use(cors());


//register router

app.use("/api/users",require("./router/userrouter"));
app.use("/api/levels", levelrouter);
app.use("/api/ai", airouter);

 

 app.listen(Port,()=>{
       console.log("server started",Port);
       
 })




