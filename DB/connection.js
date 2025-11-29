const mongoose=require('mongoose')

const connectionString=process.env.connection_string

mongoose.connect(connectionString).then(()=>{
    console.log("Mongodb atlas connected successfully to server");
    
}).catch((err)=>{
    console.log("Mongodb connection failed",err);
    
})