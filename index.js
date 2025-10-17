require ('dotenv').config()
const express = require('express')
const cors = require('cors')
require('./config/Conection')
const router = require('./Roots/routerr')

const Pserver = express()
Pserver.use(cors())
Pserver.use(express.json())
Pserver.use(router)



const PORT = 3000 || process.env.PORT
Pserver.listen(PORT,()=>{
    console.log(`project server startedt at ${PORT} and waiting for cliend request`);
    
})
Pserver.get('/',(req,res)=>{
      res.status(200).send(` <h1 style ="color:red">ProjectServer started and waiting for client request </h1>`)

})
Pserver.post('/',(req,res)=>{
res.status(200).send("request recieved")

})
