const express = require('express')
const multer = require('multer')
const FirstController = require("../Controller/firstController")
const route = express.Router();

const upload = multer({ dest: 'uploads/' });

route.post("/add-data",FirstController.AddData)
route.get('/get-data',FirstController.GetData)
route.patch("/update-data/:id",FirstController.UpdateData)
route.delete("/delete-data/:id",FirstController.DeleteData)

route.post("/upload-file",FirstController.upload.single('file'),(req,res)=>{
    res.status(200).json("File uploaded successfully")
})


module.exports = route;
