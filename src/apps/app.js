const express = require("express")
const app = express()
const config = require("config")
const cookieParser = require("cookie-parser")
const redisClient = require("../common/init.redis")
app.use(cookieParser())
app.use(express.json())

app.use(config.get("app.prefixApiVersion"), require("../routers/web"))
module.exports = app