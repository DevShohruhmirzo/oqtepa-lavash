const express = require("express")
const {connect} = require("mongoose")
const {config} = require("dotenv")
const cors = require("cors")
const app = express()

config()

app.use(express.json())
app.use(cors())

connect(process.env.MONGODB_URL, { dbName: process.env.DB_NAME || "oqtepa_lavash" })
    .then(()=> console.log("MongoDB is connected"))
    .catch(()=> console.log("MongoDB is not connected"))

app.get("/", async(req, res)=> {
    res.json("app is running")
})


const Users = require("./router/user")
const Products = require("./router/products")

app.use("/users", Users)
app.use("/products", Products)

const PORT = process.env.PORT || 8000

app.listen(PORT, ()=> console.log(`${PORT} is listening`))