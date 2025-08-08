const express = require('express')


const app = express()


app.get("/",(req , res)=>{
    res.send('mohit jadhav quick brown fox jumps over the lay dog')
})


module.exports = app