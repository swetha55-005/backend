const express = require("express")
const app = express()
const port = 4000

let i

app.listen(port,()=>{
    console.log("backend running")

    for(i = 0; i <= 10; i++){
        console.log(i)
    }
})

app.get('/',(req,res)=>{
    res.send("Value is " + i)
})