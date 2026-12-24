const express = require('express')
const app = express()

app.use((req, res, next) => {
    console.log("MW1: pre-processing...")
    next()
    console.log("MW1: post-processing...")
})


app.use((req, res, next) => {
    console.log("MW2: pre-processing...")
    next()
    console.log("MW2: post-processing...")
})

app.use((req, res, next) => {
    console.log("MW3: pre-processing...")
    next()
    console.log("MW3: post-processing...")
})

// exception handling middleware
app.use((err, req, res, next) => {
    try {
        next(err)
        console.log("ERROR:", err)
    } catch(err) {
        res.json({status: "error", "message": err.message})
    }
})

app.get("/", (req, res) => {
    res.send("Hello, Express!")
})

app.listen(5000, (err) => {
    console.log("server started at port 5000.")
})
