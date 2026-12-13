const { Schema, model } = require("mongoose")
const Joi = require("joi")

const productSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    url: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },

})

const Products = model("products", productSchema)

const validateProduct = (body) => {
    const schema = Joi.object({
        title: Joi.string().required(),
        price: Joi.number().required(),
        url: Joi.string().required(),
        category: Joi.string().required(),
    })
    return schema.validate(body)
}

module.exports = { Products, validateProduct }