const mongoose = require('mongoose')

const connection_string = process.env.CONNECTIONSTRING
mongoose.connect(connection_string).then((res)=>{
    console.log("Mongo db atlas cooncted sucess fully with p server");
    
}).catch(err=>{
    console.log("MOGNO DB CONNECTION FAILED");
    console.log(err);
    
    
})