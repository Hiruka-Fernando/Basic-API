// //port config
// const port=3001;

// const name="Hiruka";
// const batch = 25.1;
// //express config
// const express = require('express'); 

// //config the sever application
// const app = express();

// app.use(express.static("public"));
// // app.get('/api', (req,res) =>{
// //     res.jzon({message: "HELLO"})
// // });
// app.get("/welcome", (req, res) => {
//     const name = req.query.username;
//     res.send(`<h1>Welcome ${name}</h1>`);
// });


// app.listen(port,() => {
//     console.log(`Server started at port: ${port}`); 
//     console.log(`Name : ${name}`);
//     console.log(`Batch : ${batch}`);
// });

// //new
// // app.listen(port);

const express = require("express");
const app = express();

app.use(express.static("public"));

app.get("/welcome", (req, res) => {

const username = req.query.username;

res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Welcome</title>

<style>

body{
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #000000, #1f1f1f, #C0C0C0, #D4AF37);
    height:100vh;
    display:flex;
    justify-content:center;
    align-items:center;
    margin:0;
}

.card{
    background: rgba(255,255,255,0.15);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    padding:40px;
    border-radius:12px;
    border:1px solid rgba(255,255,255,0.2);
    box-shadow:0 10px 25px rgba(0,0,0,0.3);
    text-align:center;
    width:320px;
}

h2{
    margin-bottom:20px;
}

button{
    margin-top:20px;
    padding:12px;
    width:100%;
    border:none;
    background-color:#000000;
    color:white;
    border-radius:6px;
    cursor:pointer;
    font-size:16px;
}

button:hover{
    background-color:#1f1f1f;
}

</style>
</head>

<body>

<div class="card">
<h2>Welcome ${username}</h2>

<button onclick="window.location.href='/'">
Go Back
</button>

</div>

</body>
</html>
`);
});

app.listen(3001, () => {
console.log("Server running on http://localhost:3001");
});