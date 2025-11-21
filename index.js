const express = require('express')
const cors = require('cors')
const router = require('./Router/Router')
require('dotenv').config()
require('./Database/dbConnection')

const EkartServer = express()

EkartServer.use(cors())

EkartServer.use(express.json())

EkartServer.use(router)

const PORT = process.env.PORT || 3000

EkartServer.listen(PORT,()=>{
    console.log(`Ekart server running at PORT ${PORT}`);
    
})

EkartServer.get('/',(req,res)=>{
    res.status(200).send('<h1>Server running and waiting for Client request</h1>')
})