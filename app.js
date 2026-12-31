const express = require('express')
const mysql = require('mysql2')
const app = express();

const connection = mysql.createConnection ({
    
        host: '127.0.0.1',
    user: 'root',
    
    password:'dolphin@321',
    database:'testdb',
    port:'3307',
    allowPublicKeyRetrieval: true
})

connection.connect((err) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log("Connection has been created");

    const creationQuery = `CREATE TABLE users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(20),
        email VARCHAR(20)
    )`;

    connection.execute(creationQuery, (err) => {
        if (err) {
            console.log(err);
            return;
        }

        console.log("Table is created");
    });
});





app.get('/',(req,res)=>{
    res.send('hello world');
})
app.listen(3000,(err)=>{
    console.log("server is running");
})