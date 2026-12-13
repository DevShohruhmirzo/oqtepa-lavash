const express = require("express")
const router = express.Router()
const { Users, validateUser } = require("../models/userSchema")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const {config} = require("dotenv")
config()

router.get("/", async(req, res)=>{
    try{
        const users = await Users.find().sort({_id: -1}).select({password:0})
        
        res.status(200).json({ state: true, msg:"all users were found", innerData: users })
    }
    catch{
        res.status(500).json({ state: false, msg: "server error", innerData: [] })
    }
})

// router.get("/", async(req, res)=>{
//     try {
//         const {category} = req.query
//         const products = await Products.find(category ? {category} : null).sort({_id: -1})
//         res.status(200).json({
//             variant: "success",
//             msg: "All products were founded",
//             innerData: products
//         })
//     }
//     catch {
//         res.status(500).json({
//             variant: "error",
//             msg: "products were not founded",
//             innerData: []
//         })
//     }
// })

router.post("/", async(req, res)=>{
    try {
        const { error } = validateUser(req.body)
        if (error) {
            return res.status(400).json({
                variant: "warning",
                msg: error.details[0].message,
                innerData: null
            })
        }
        const newUsers = await Users.create(req.body)
        res.status(201).json({
            variant: "success",
            msg: "users was created",
            innerData: newUsers
        })
    }
    catch {
        res.status(500).json({
            variant: "error",
            msg: "server error",
            innerData: null
        })
    }
})

router.delete("/:id", async(req, res)=>{
    try{
        const { id } = req.params
        await Users.findByIdAndRemove(id)
        res.json("deleted")
    }
    catch{
        res.json("something went wrong")
    }
})


router.put("/:id", async(req, res)=>{
    try{
        
        const {id} = req.params
        await Users.findByIdAndUpdate( id, req.body )
        res.status(200).json("updated")
    }
    catch{
        res.status(500).json("something went wrong")
    }
})


module.exports = router