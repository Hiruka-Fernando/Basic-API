//port config
const port=3001;

const name="Hiruka";
const batch = 25.1;
//express config
const express = require('express'); 

//config the sever application
const app = express();

app.get('/api', (req,res) =>{
    res.jzon({message: "HELLO"})
});

app.listen(port,() => {
    console.log(`Server started at port: ${port}`); 
    console.log(`Name : ${name}`);
    console.log(`Batch : ${batch}`);
});

//new
// app.listen(port);