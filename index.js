require('dotenv').config()
const express=require('express')
const cors=require('cors')
require('./DB/connection')
const router=require('./Routes/route')

const app=express()
app.use(cors())

const PORT=3000

app.listen(PORT,()=>{
    console.log(`Node server started running successfully at PORT ${PORT} and waiting for client request`);
    
})

app.get('/',(req,res)=>{
    res.send("<h1>Server running successfully</h1>")
})