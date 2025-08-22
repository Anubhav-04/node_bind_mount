const express = require('express')
const dotenv = require('dotenv')
const app = express();
dotenv.config();
app.get('/home', (req, res) => 
    res.json({ message: 'OK' })
)

app.get('/info', (req,res) =>
    res.send("Hello from node js")
)

app.get('/Testing', (req, res) => 
    res.send("Testing")
)

app.listen(process.env.PORT,() =>
    console.log('✅ Server started ')
)
