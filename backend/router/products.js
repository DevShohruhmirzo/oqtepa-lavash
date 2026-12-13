const express = require("express")
const router = express.Router()
const {Products,validateProduct} = require("../models/productSchema")

router.get("/", async(req, res)=>{
    try {
        const {category} = req.query
        const products = await Products.find(category ? {category} : null).sort({_id: -1})
        res.status(200).json({
            variant: "success",
            msg: "All products were founded",
            innerData: products
        })
    }
    catch {
        res.status(500).json({
            variant: "error",
            msg: "products were not founded",
            innerData: []
        })
    }
})

router.post("/", async(req, res)=>{
    try {
        const { error } = validateProduct(req.body)
        if (error) {
            return res.status(400).json({
                variant: "warning",
                msg: error.details[0].message,
                innerData: null
            })
        }
        const newProducts = await Products.create(req.body)
        res.status(201).json({
            variant: "success",
            msg: "product was created",
            innerData: newProducts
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
        await Products.findByIdAndRemove(id)
        res.json("deleted")
    }
    catch{
        res.json("something went wrong")
    }
})


router.put("/:id", async(req, res)=>{
    try{
        
        const {id} = req.params
        await Products.findByIdAndUpdate( id, req.body )
        res.status(200).json("updated")
    }
    catch{
        res.status(500).json("something went wrong")
    }
})


module.exports = router