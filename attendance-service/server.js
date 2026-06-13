const express = require('express');

const app = express();

app.get('/', (req,res)=>{
    res.send('Attendance Service Running');
});

app.listen(3002,()=>{
    console.log('Attendance Started');
});