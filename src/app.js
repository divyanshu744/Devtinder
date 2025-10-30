const express = require("express")
const app = express()


app.use((req,res) => {
console.log("hello from server")
res.send("hello from server")
})


app.listen(3000,()=>{
console.log("server is running on port 3000")
})