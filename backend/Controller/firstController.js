const express = require('express')
const UserInfo = require('../Models/UserInfo')
const bcrypt=require('bcrypt')
const multer=require('multer')
const path=require('path')
const AddData = async(req,res) =>{
    try{
        console.log(req.body)
        const {name , mobile , age, email} = req.body
        // validations
        if( !email || !mobile || !age || !name){
            return res.status(400).json("All fields are required")
        }

        const result = await UserInfo.create(req.body)
        return res.status(201).json("Records Inserted")
    }
    catch(err){
        console.log(err)
        return res.status(500).json(err)
    }
}

const GetData = async(req,res) =>{
    try{
        const result = await UserInfo.find()
        return res.status(200).json(result);
    }
    catch(err){
        return res.status(500).json(err)
    }
}

const UpdateData = async(req,res) =>{
    try{
        // validations
        const result = await  UserInfo.findByIdAndUpdate(req.params.id,req.body)
        return res.status(200).json("record updated")
    }
    catch(err){
        console.log(err)
        return res.status(500).json(err)
    }
}
const DeleteData = async(req,res)=>{
    try{
        if(!req.params.id){
            return res.status(400).json("Id Required")
        }
        const Result= await UserInfo.findByIdAndDelete(req.params.id)
        return res.status(200).json("Record deleted")
    }
    catch(err){
        return res.status(500).json(err)
    }
}

const Storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,'upload');
    },
    filename:function(req,file,cb){
        cb(null,file.originalname);
    }
})
const FileFilter=function(req,file,cb){
    const ext=path.extname(file.originalname);
    if(ext!=='.jpg','.jpeg','.png'){
        return cb(null,true);
    }
    else {
        return cb(new Error('No'),false);
    }
}
const upload=multer({
    stoarage:Storage,
    fileFilter:FileFilter,
    limits:{
    filseSize:1024*1024*5}
})

const Encryption = async(req,res)=>{
    try{
        const encode = bcrypt.hash.password(req.body.passwrord,10);
        return res.status(200).json(req.body.password);
    }
    catch(err){
        console.log(err)
        return res.status(500).json(err);
    }
} 

exports.upload=upload
exports.Encryption = Encryption
exports.AddData = AddData
exports.GetData = GetData
exports.UpdateData = UpdateData
exports.DeleteData = DeleteData