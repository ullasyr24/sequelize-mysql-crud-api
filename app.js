const express = require('express')
const db = require('./utils/db-connection');
const studentRoutes=require('./routes/studentRoutes');
const app = express();

app.use(express.json())
app.get('/',(req,res)=>{
    res.send('hello world');
})

app.use("/students",studentRoutes);

app.listen(3000,(err)=>{
    console.log("server is running");
})