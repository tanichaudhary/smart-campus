const express = require('express');

const app = express();

app.get('/', (req,res)=>{
    res.send('Student Portal Running');
});

app.listen(3001,()=>{
    console.log('Student Portal Started');
});