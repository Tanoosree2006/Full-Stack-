const express = require("express")
const app = express()
const cors = require('cors')
const mongoose = require("mongoose");
const path = require('path');

const FirstRoute = require("./Routes/firstRoute")
app.use(cors())
app.use(express.json());
app.use(express.static(path.join(__dirname,"upload")))

mongoose.connect("mongodb+srv://tanoosreekrosuru_db_user:tanoo123@cluster0.kdz3oue.mongodb.net/")
.then(res =>{
    console.log("DB is Connected")
})
.catch(err =>{
    console.log("error in connecting DB",err)
})

app.use("/",FirstRoute);

app.listen(9000,()=>{
    console.log("Server Started at 9000")
})